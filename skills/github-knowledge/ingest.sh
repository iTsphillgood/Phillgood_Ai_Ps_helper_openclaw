#!/bin/bash
set -e

REPO_URL=$1

if [ -z "$REPO_URL" ]; then
  echo "Usage: ingest.sh <repo-url>"
  exit 1
fi

# Determine owner and repo from URL
if [[ "$REPO_URL" =~ ^https?:// ]]; then
  # Remove trailing .git
  REPO_URL=${REPO_URL%.git}
  # Extract owner/repo
  REPO_NAME=$(basename "$REPO_URL")
  REPO_OWNER=$(basename $(dirname "$REPO_URL"))
elif [[ "$REPO_URL" =~ ^git@ ]]; then
  # Handle SSH format git@github.com:owner/repo.git
  REPO_URL=${REPO_URL%.git}
  REPO_NAME=$(basename "$REPO_URL")
  REPO_OWNER=$(echo "$REPO_URL" | cut -d: -f2 | cut -d/ -f1)
else
  # Handle owner/repo format
  REPO_OWNER=$(echo "$REPO_URL" | cut -d/ -f1)
  REPO_NAME=$(echo "$REPO_URL" | cut -d/ -f2)
  REPO_URL="https://github.com/$REPO_OWNER/$REPO_NAME"
fi

TARGET_DIR="memory/repos/$REPO_OWNER/$REPO_NAME"
mkdir -p "$TARGET_DIR"

echo "Ingesting $REPO_URL into $TARGET_DIR..."

if [ -d "$TARGET_DIR/.git" ]; then
  cd "$TARGET_DIR"
  git pull
else
  git clone --depth 1 "$REPO_URL" "$TARGET_DIR"
  cd "$TARGET_DIR"
fi

OUTPUT_FILE="content.md"
echo "# Repository Content: $REPO_OWNER/$REPO_NAME" > "$OUTPUT_FILE"

find . -type f -not -path '*/.git/*' -not -path '*/node_modules/*' -not -name 'content.md' | while read -r FILE; do
  # Check if file is text using 'file' command, fallback to grep if file is missing
  IS_TEXT=false
  if command -v file >/dev/null 2>&1; then
    if file "$FILE" | grep -q "text"; then
      IS_TEXT=true
    fi
  else
    # Fallback: check if grep thinks it's binary
    if ! grep -Iq . "$FILE"; then
       IS_TEXT=false
    else
       IS_TEXT=true
    fi
  fi

  if [ "$IS_TEXT" = true ]; then
    echo "" >> "$OUTPUT_FILE"
    echo "## File: $FILE" >> "$OUTPUT_FILE"
    echo "~~~~" >> "$OUTPUT_FILE"
    cat "$FILE" >> "$OUTPUT_FILE"
    echo "" >> "$OUTPUT_FILE"
    echo "~~~~" >> "$OUTPUT_FILE"
  fi
done

echo "Done. Content saved to $TARGET_DIR/$OUTPUT_FILE"

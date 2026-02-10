#!/bin/bash
set -e

# Usage: ./ingest.sh <owner/repo> or <https://github.com/owner/repo>

REPO_ARG="$1"
if [ -z "$REPO_ARG" ]; then
  echo "Usage: ./ingest.sh <owner/repo> or <https://github.com/owner/repo>"
  exit 1
fi

# Extract owner and repo from URL or string
if [[ "$REPO_ARG" =~ ^https://github.com/([^/]+)/([^/]+)(\.git)?$ ]]; then
  OWNER="${BASH_REMATCH[1]}"
  REPO="${BASH_REMATCH[2]}"
elif [[ "$REPO_ARG" =~ ^git@github.com:([^/]+)/([^/]+)(\.git)?$ ]]; then
  OWNER="${BASH_REMATCH[1]}"
  REPO="${BASH_REMATCH[2]}"
elif [[ "$REPO_ARG" =~ ^([^/]+)/([^/]+)$ ]]; then
  OWNER="${BASH_REMATCH[1]}"
  REPO="${BASH_REMATCH[2]}"
else
  echo "Error: Invalid repository format. Use owner/repo or https://github.com/owner/repo."
  exit 1
fi

# Clean up trailing .git from repo name if present
REPO="${REPO%.git}"

REPO_URL="https://github.com/$OWNER/$REPO.git"
DEST_DIR="memory/repos/$OWNER/$REPO"
CONTENT_FILE="$DEST_DIR/content.md"

echo "Ingesting $REPO_URL into $DEST_DIR..."

mkdir -p "$DEST_DIR"

# Temporary clone directory
TEMP_CLONE=$(mktemp -d)
trap "rm -rf $TEMP_CLONE" EXIT

git clone --depth 1 "$REPO_URL" "$TEMP_CLONE"

echo "# Repository: $OWNER/$REPO" > "$CONTENT_FILE"
echo "" >> "$CONTENT_FILE"
echo "URL: $REPO_URL" >> "$CONTENT_FILE"
echo "" >> "$CONTENT_FILE"

# Find all files, exclude .git, exclude binaries, and append content
# Using 'file' command to detect text files might be slow but accurate.
# Alternatively, check extensions.
# Let's try skipping .git and using a simple check.

find "$TEMP_CLONE" -type f -not -path '*/.git/*' | while read -r file; do
  # Skip binary files
  if file "$file" | grep -q "text"; then
    REL_PATH="${file#$TEMP_CLONE/}"
    echo "## File: $REL_PATH" >> "$CONTENT_FILE"
    echo "" >> "$CONTENT_FILE"
    echo "\`\`\`" >> "$CONTENT_FILE"
    cat "$file" >> "$CONTENT_FILE"
    echo "" >> "$CONTENT_FILE"
    echo "\`\`\`" >> "$CONTENT_FILE"
    echo "" >> "$CONTENT_FILE"
  fi
done

echo "Ingestion complete. Content saved to $CONTENT_FILE"

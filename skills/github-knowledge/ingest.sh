#!/bin/bash
set -e

REPO_URL="$1"
if [ -z "$REPO_URL" ]; then
  echo "Usage: ./ingest.sh <repo_url>"
  exit 1
fi

# Extract owner/repo from URL
# strict regex validation as per memory hint
if [[ ! "$REPO_URL" =~ ^https://github.com/([a-zA-Z0-9._-]+)/([a-zA-Z0-9._-]+)(.git)?$ ]]; then
  echo "Error: Invalid GitHub URL. Must be https://github.com/owner/repo"
  exit 1
fi

OWNER="${BASH_REMATCH[1]}"
REPO="${BASH_REMATCH[2]}"
# Use absolute path relative to workspace root if possible, or assume running from skill dir
# Standard workspace is ~/.openclaw/workspace
# But usually skills run in CWD. If CWD is workspace root, then memory/repos is correct.
REPO_DIR="memory/repos/$OWNER/$REPO"

echo "Ingesting $OWNER/$REPO into $REPO_DIR..."

rm -rf "$REPO_DIR"
mkdir -p "$REPO_DIR"

# Clone depth 1 to save bandwidth
git clone --depth 1 "$REPO_URL" "$REPO_DIR/source"
rm -rf "$REPO_DIR/source/.git"

# Consolidate text files
OUTPUT_FILE="$REPO_DIR/content.md"
echo "# Repository: $OWNER/$REPO" > "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"

# Find files, skip .git (already removed), skip binary
find "$REPO_DIR/source" -type f -not -path '*/.*' -print0 | while IFS= read -r -d '' file; do
  # Check if file is text using grep -I (binary files are skipped)
  if grep -Iq . "$file"; then
     REL_PATH="${file#$REPO_DIR/source/}"
     echo "## File: $REL_PATH" >> "$OUTPUT_FILE"
     echo '```' >> "$OUTPUT_FILE"
     cat "$file" >> "$OUTPUT_FILE"
     echo '```' >> "$OUTPUT_FILE"
     echo "" >> "$OUTPUT_FILE"
  fi
done

echo "Ingestion complete. Knowledge stored at $OUTPUT_FILE"
rm -rf "$REPO_DIR/source"

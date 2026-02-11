#!/usr/bin/env bash
set -e

REPO_ARG="$1"

if [ -z "$REPO_ARG" ]; then
  echo "Usage: ingest.sh <owner/repo>"
  exit 1
fi

# Determine repo URL and target directory
if [[ "$REPO_ARG" == http* ]]; then
  REPO_URL="$REPO_ARG"
  # Extract owner/repo from URL logic (simple approximation)
  REPO_PATH=${REPO_ARG#*github.com/}
  REPO_PATH=${REPO_PATH%.git}
else
  # Assume user input is owner/repo directly
  REPO_URL="https://github.com/$REPO_ARG.git"
  REPO_PATH="$REPO_ARG"
fi

# Strict validation to prevent path traversal
# Allows: alphanumeric, underscore, dot, hyphen.
# Format must be exactly: owner/repo
if [[ ! "$REPO_PATH" =~ ^[a-zA-Z0-9_.-]+/[a-zA-Z0-9_.-]+$ ]]; then
  echo "Error: Invalid repository path format: '$REPO_PATH'. Must be 'owner/repo' containing only alphanumeric characters, ., _, or -."
  exit 1
fi

# Explicit check for path traversal attempts
if [[ "$REPO_PATH" == *".."* ]]; then
  echo "Error: Path traversal attempt detected."
  exit 1
fi

TARGET_DIR="memory/repos/$REPO_PATH"
# Ensure we don't accidentally wipe something outside memory/repos
if [[ "$TARGET_DIR" != memory/repos/* ]]; then
    echo "Error: Path traversal or invalid path detected."
    exit 1
fi

echo "Cloning $REPO_URL into $TARGET_DIR..."
# Clean up previous ingest if exists
rm -rf "$TARGET_DIR"
mkdir -p "$TARGET_DIR"

git clone --depth 1 "$REPO_URL" "$TARGET_DIR"

OUTPUT_FILE="$TARGET_DIR/content.md"
echo "# Repository Content: $REPO_PATH" > "$OUTPUT_FILE"

echo "Ingesting text files..."

# Find all files, verify they are text, and concatenate
# We use find, exclude .git, exclude the output file itself
find "$TARGET_DIR" -type f -not -path '*/.git/*' -not -name 'content.md' | while read -r FILE; do
  # Check mime type using 'file' command
  MIME_TYPE=$(file --mime-type -b "$FILE")
  if [[ "$MIME_TYPE" == text/* ]] || [[ "$MIME_TYPE" == application/json ]] || [[ "$MIME_TYPE" == application/xml ]]; then
    REL_PATH="${FILE#$TARGET_DIR/}"
    echo "Processing $REL_PATH..."
    echo "" >> "$OUTPUT_FILE"
    echo "## File: $REL_PATH" >> "$OUTPUT_FILE"
    echo "" >> "$OUTPUT_FILE"
    echo "\`\`\`" >> "$OUTPUT_FILE"
    cat "$FILE" >> "$OUTPUT_FILE"
    echo "" >> "$OUTPUT_FILE"
    echo "\`\`\`" >> "$OUTPUT_FILE"
  fi
done

echo "Ingestion complete. Content saved to $OUTPUT_FILE"

#!/bin/bash
set -e

REPO_URL=$1
if [ -z "$REPO_URL" ]; then
  echo "Usage: $0 <repo_url>"
  exit 1
fi

# Ensure git is available
if ! command -v git &> /dev/null; then
    echo "Error: git is not installed."
    exit 1
fi

REPO_NAME=$(basename "$REPO_URL" .git)
OWNER=$(basename $(dirname "$REPO_URL"))
# Default to ~/.openclaw/workspace/memory/repos
WORKSPACE_ROOT="${HOME}/.openclaw/workspace"
# Use environment variable if set
if [ -n "$OPENCLAW_WORKSPACE_ROOT" ]; then
    WORKSPACE_ROOT="$OPENCLAW_WORKSPACE_ROOT"
fi

DEST_DIR="${WORKSPACE_ROOT}/memory/repos/${OWNER}/${REPO_NAME}"
mkdir -p "$DEST_DIR"

TEMP_DIR=$(mktemp -d)
echo "Cloning $REPO_URL to temporary directory..."
git clone --depth 1 "$REPO_URL" "$TEMP_DIR"

OUTPUT_FILE="${DEST_DIR}/content.md"
echo "# $OWNER/$REPO_NAME" > "$OUTPUT_FILE"

echo "Consolidating files into $OUTPUT_FILE..."

# Find all files, excluding .git directory and hidden files/directories
find "$TEMP_DIR" -type f -not -path '*/.*' | sort | while read -r file; do
    # check if file is binary using grep -I
    # grep -I treats binary files as non-matching. . matches any character.
    # So if it matches, it's a text file with content.
    if grep -Iq . "$file"; then
        REL_PATH=${file#$TEMP_DIR/}
        echo "## $REL_PATH" >> "$OUTPUT_FILE"
        echo '```' >> "$OUTPUT_FILE"
        cat "$file" >> "$OUTPUT_FILE"
        echo -e '\n```\n' >> "$OUTPUT_FILE"
    elif [ ! -s "$file" ]; then
        # Empty file, treat as text
        REL_PATH=${file#$TEMP_DIR/}
        echo "## $REL_PATH" >> "$OUTPUT_FILE"
        echo "(Empty file)" >> "$OUTPUT_FILE"
        echo "" >> "$OUTPUT_FILE"
    fi
done

rm -rf "$TEMP_DIR"
echo "Repository ingested to $OUTPUT_FILE"

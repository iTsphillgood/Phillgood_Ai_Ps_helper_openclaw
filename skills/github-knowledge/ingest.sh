#!/bin/bash
set -e

if [ -z "$1" ]; then
  echo "Usage: $0 <repository-url>"
  exit 1
fi

REPO_URL=$1
REPO_NAME=$(basename "$REPO_URL" .git)
# Assuming run from workspace root or handled by agent path resolution.
# We'll use relative path to 'memory' assuming we are in workspace root.
MEMORY_DIR="memory/repos"
OUTPUT_FILE="$MEMORY_DIR/$REPO_NAME.md"
TEMP_DIR=".tmp_ingest_$(date +%s)"

echo "Ingesting $REPO_URL into $OUTPUT_FILE..."

mkdir -p "$MEMORY_DIR"
mkdir -p "$TEMP_DIR"

# Clone with depth 1 for speed and low cost
git clone --depth 1 "$REPO_URL" "$TEMP_DIR/$REPO_NAME"

echo "# Repository: $REPO_NAME" > "$OUTPUT_FILE"
echo "URL: $REPO_URL" >> "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"

# Find files, excluding .git directory
find "$TEMP_DIR/$REPO_NAME" -type f -not -path '*/.git/*' | sort | while read -r file; do
    # Check if file is likely binary using grep (grep -I treats binary files as non-matching)
    # If it matches '.', it has at least one character and is considered text.
    # Empty files will fail this check, but maybe that's fine.
    # Actually grep -I . returns 0 if match found (text with content), 1 if no match (empty or binary treated as non-match)
    # Use -q to be silent.
    if grep -qI . "$file"; then
        REL_PATH=${file#$TEMP_DIR/$REPO_NAME/}
        echo "## File: $REL_PATH" >> "$OUTPUT_FILE"
        echo "\`\`\`" >> "$OUTPUT_FILE"
        cat "$file" >> "$OUTPUT_FILE"
        echo "" >> "$OUTPUT_FILE"
        echo "\`\`\`" >> "$OUTPUT_FILE"
        echo "" >> "$OUTPUT_FILE"
    else
        # Could be empty or binary
        REL_PATH=${file#$TEMP_DIR/$REPO_NAME/}
        echo "Skipping binary or empty file: $REL_PATH"
    fi
done

rm -rf "$TEMP_DIR"

echo "Done. Knowledge saved to $OUTPUT_FILE"

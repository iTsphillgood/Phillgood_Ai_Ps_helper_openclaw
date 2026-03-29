#!/usr/bin/env bash
# github-knowledge ingest.sh

set -e

TARGET="$1"

if [ -z "$TARGET" ]; then
    echo "Error: target argument is required." >&2
    exit 1
fi

TEMP_DIR=""

if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
    TEMP_DIR=$(mktemp -d)
    # Ensure temporary directory is cleaned up
    trap 'rm -rf "$TEMP_DIR"' EXIT
    git clone --depth 1 "$TARGET" "$TEMP_DIR" >/dev/null 2>&1
    DIR="$TEMP_DIR"
elif [[ "$TARGET" =~ ^file:// ]]; then
    # Resolve absolute paths explicitly for file:// URLs
    DIR="${TARGET#file://}"
else
    DIR="$TARGET"
fi

if [ ! -d "$DIR" ]; then
    echo "Error: Directory not found or failed to clone: $DIR" >&2
    exit 1
fi

# Use find to traverse the directory safely excluding .git directories
find "$DIR" -type f -not -path "*/\.git/*" | while read -r file; do
    # Check if the file is binary. grep -qI "" "$file" 2>/dev/null returns 0 for text, 1 for binary.
    if grep -qI "" "$file" 2>/dev/null; then
        echo "~~~~"
        # Print relative file path for clearer context
        echo "File: ${file#$DIR/}"
        echo "~~~~"
        cat "$file"
        echo
    fi
done

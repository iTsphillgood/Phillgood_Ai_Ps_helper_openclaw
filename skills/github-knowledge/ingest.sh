#!/usr/bin/env bash

TARGET="$1"
if [ -z "$TARGET" ]; then
    echo "Usage: $0 <path-or-url>"
    exit 1
fi

TEMP_DIR=""

# If it looks like a remote URL, clone it temporarily
if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
    TEMP_DIR=$(mktemp -d)
    # Important: manage cleanup correctly to prevent data loss
    trap 'rm -rf "$TEMP_DIR"' EXIT
    echo "Cloning $TARGET into $TEMP_DIR..." >&2
    # -- to prevent injection
    git clone --depth 1 -- "$TARGET" "$TEMP_DIR" >&2
    if [ $? -ne 0 ]; then
        echo "Failed to clone repository."
        exit 1
    fi
    TARGET="$TEMP_DIR"
else
    # Explicitly resolve file URLs if necessary
    if [[ "$TARGET" =~ ^file:// ]]; then
        TARGET="${TARGET#file://}"
    fi
    # Use realpath to resolve absolute path for local files
    TARGET=$(realpath "$TARGET")
    if [ ! -d "$TARGET" ]; then
        echo "Error: Directory $TARGET does not exist."
        exit 1
    fi
fi

echo "Ingesting contents from $TARGET..." >&2

# Find and stream non-binary files
find "$TARGET" -type f | while read -r file; do
    # Skip .git directory
    if [[ "$file" == *".git/"* ]]; then
        continue
    fi
    # Check if binary
    if grep -qI "" "$file" 2>/dev/null; then
        echo "File: $file"
        echo "~~~~"
        cat "$file"
        echo "~~~~"
        echo ""
    fi
done

exit 0

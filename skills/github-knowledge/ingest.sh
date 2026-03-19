#!/bin/bash
set -e

TARGET="$1"
if [ -z "$TARGET" ]; then
    echo "Usage: $0 <target_url_or_path>"
    exit 1
fi

TEMP_DIR=$(mktemp -d)
trap 'rm -rf "$TEMP_DIR"' EXIT

if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
    # It's a remote URL
    git clone --depth 1 -- "$TARGET" "$TEMP_DIR/repo" >/dev/null 2>&1
    cd "$TEMP_DIR/repo"
else
    # Local path
    if [[ "$TARGET" =~ ^file:// ]]; then
      TARGET="${TARGET#file://}"
    fi
    # Make sure we have an absolute path if it exists
    if [ -d "$TARGET" ]; then
       cd "$TARGET"
    else
       echo "Error: Directory $TARGET does not exist."
       exit 1
    fi
fi

# Find non-binary files and stream content separated by ~~~~
find . -type f -not -path '*/\.git/*' | while read -r file; do
    if grep -qI "" "$file" 2>/dev/null; then
        echo "~~~~ FILE: $file ~~~~"
        cat "$file"
        echo "~~~~ END: $file ~~~~"
    fi
done

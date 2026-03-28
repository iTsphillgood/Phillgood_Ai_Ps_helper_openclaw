#!/bin/bash

TARGET="$1"
if [[ -z "$TARGET" ]]; then
    echo "Error: target parameter is required"
    exit 1
fi

if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
    DIR=$(mktemp -d)
    trap 'rm -rf "$DIR"' EXIT
    git clone "$TARGET" "$DIR" || exit 1
    cd "$DIR" || exit 1
else
    # Resolve absolute path for file:// URLs
    if [[ "$TARGET" =~ ^file:// ]]; then
        TARGET="${TARGET#file://}"
    fi

    if [[ ! -d "$TARGET" ]]; then
        echo "Error: Target directory '$TARGET' does not exist."
        exit 1
    fi
    cd "$TARGET" || exit 1
fi

find . -type f -not -path "*/\.git/*" | while read -r file; do
    # filter out binary files
    if ! grep -qI "" "$file" 2>/dev/null; then continue; fi
    echo "~~~~"
    echo "File: $file"
    echo "~~~~"
    cat "$file"
done

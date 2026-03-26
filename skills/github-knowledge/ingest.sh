#!/bin/bash

TARGET="$1"

if [ -z "$TARGET" ]; then
    echo "Usage: $0 <target>"
    exit 1
fi

if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
    DIR=$(mktemp -d)
    trap 'rm -rf "$DIR"' EXIT
    git clone --depth 1 "$TARGET" "$DIR" >/dev/null 2>&1 || exit 1
    cd "$DIR" || exit 1
else
    DIR="$TARGET"
    if [[ "$DIR" == file://* ]]; then
        DIR="${DIR#file://}"
    fi
    # Use realpath or just cd
    cd "$DIR" || exit 1
fi

find . -type f -not -path "*/\.git/*" | while IFS= read -r file; do
    if grep -qI "" "$file" 2>/dev/null; then
        echo "~~~~"
        echo "File: ${file#./}"
        echo "~~~~"
        cat "$file"
        echo
    fi
done

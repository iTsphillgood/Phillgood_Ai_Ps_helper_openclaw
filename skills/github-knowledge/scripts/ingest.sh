#!/bin/bash
set -e

REPO=$1
if [ -z "$REPO" ]; then
    echo "Usage: $0 <repository>"
    exit 1
fi

# Normalize repo to URL
if [[ "$REPO" != *"/"* ]]; then
    echo "Error: Repository must be in 'owner/repo' format or a URL." >&2
    exit 1
fi

if [[ "$REPO" != http* ]] && [[ "$REPO" != git@* ]] && [[ "$REPO" != file://* ]]; then
    if [ -d "$REPO" ]; then
        # Ensure absolute path for file:// URLs
        ABS_PATH=$(cd "$REPO" && pwd)
        URL="file://$ABS_PATH"
    else
        URL="https://github.com/$REPO.git"
    fi
else
    URL="$REPO"
fi

TEMP_DIR=$(mktemp -d)
trap 'rm -rf "$TEMP_DIR"' EXIT

git clone --depth 1 "$URL" "$TEMP_DIR" >&2

find "$TEMP_DIR" -type f -not -path "*/.git/*" -print0 | while IFS= read -r -d '' file; do
    # Skip binary files
    if ! grep -qI "" "$file"; then
        continue
    fi
    rel_path="${file#$TEMP_DIR/}"
    echo "~~~~ $rel_path"
    cat "$file"
    echo ""
done

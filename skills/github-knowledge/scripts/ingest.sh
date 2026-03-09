#!/usr/bin/env bash

set -euo pipefail

# Accept repo URL, local directory path, or owner/repo shorthand
TARGET="${1:-}"
if [[ -z "$TARGET" ]]; then
    echo "Usage: $0 <repo-url | owner/repo | local-dir>"
    exit 1
fi

TEMP_DIR=$(mktemp -d)
trap 'rm -rf "$TEMP_DIR"' EXIT

if [[ -d "$TARGET" ]]; then
    # Local directory
    REPO_DIR="$TARGET"
else
    # Normalize owner/repo shorthand to HTTPS URL
    if [[ "$TARGET" =~ ^[a-zA-Z0-9_.-]+/[a-zA-Z0-9_.-]+$ ]]; then
        TARGET="https://github.com/$TARGET.git"
    fi

    # Clone
    git clone --depth 1 "$TARGET" "$TEMP_DIR/repo" > /dev/null 2>&1
    REPO_DIR="$TEMP_DIR/repo"
fi

cd "$REPO_DIR"

# Find non-binary files
find . -type f \
    -not -path '*/\.git/*' \
    -not -path '*/node_modules/*' \
    -not -path '*/dist/*' \
    -not -path '*/build/*' \
    -not -name 'package-lock.json' \
    -not -name 'yarn.lock' \
    -not -name 'pnpm-lock.yaml' | while read -r FILE; do

    # Check if file is binary or empty
    if ! grep -qI . "$FILE" 2>/dev/null; then
        continue
    fi

    echo "~~~~"
    echo "$FILE"
    echo "~~~~"
    cat "$FILE"
    echo ""
done

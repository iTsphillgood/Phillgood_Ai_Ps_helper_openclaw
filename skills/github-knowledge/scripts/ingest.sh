#!/bin/bash
set -euo pipefail

# This script clones a GitHub repository and streams its text files to stdout using ~~~~ delimiter.

TARGET=$1

# Normalize shorthand `owner/repo` to full URL
if [[ "$TARGET" =~ ^[a-zA-Z0-9_-]+/[a-zA-Z0-9_-]+$ ]]; then
  TARGET="https://github.com/$TARGET.git"
elif [[ "$TARGET" =~ ^file://(.*)$ ]]; then
  TARGET="${BASH_REMATCH[1]}"
fi

TEMP_DIR=$(mktemp -d)
# Clean up temp dir on exit
trap 'rm -rf "$TEMP_DIR"' EXIT

if [ -d "$TARGET" ]; then
    # Local directory, use git clone if it's a git repo, otherwise just copy
    if [ -d "$TARGET/.git" ]; then
        git clone --depth 1 "file://$TARGET" "$TEMP_DIR" > /dev/null 2>&1
    else
        cp -r "$TARGET/"* "$TEMP_DIR/"
    fi
else
    git clone --depth 1 "$TARGET" "$TEMP_DIR" > /dev/null 2>&1
fi

cd "$TEMP_DIR"

# Find all files, excluding .git, node_modules, dist, etc.
find . -type f \
  -not -path '*/\.git/*' \
  -not -path '*/node_modules/*' \
  -not -path '*/dist/*' \
  -not -path '*/build/*' \
  -not -name 'package-lock.json' \
  -not -name 'yarn.lock' \
  -not -name 'pnpm-lock.yaml' | while read -r FILE; do

  # Check if file is text and non-empty
  if grep -qI . "$FILE"; then
    echo "~~~~ $FILE"
    cat "$FILE"
    echo ""
  fi
done

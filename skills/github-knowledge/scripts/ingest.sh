#!/bin/bash
set -e

REPO_URL="$1"
if [ -z "$REPO_URL" ]; then
  echo "Usage: $0 <owner/repo>"
  exit 1
fi

if [[ "$REPO_URL" != http* ]] && [[ "$REPO_URL" != git@* ]]; then
  REPO_URL="https://github.com/$REPO_URL"
fi

TEMP_DIR=$(mktemp -d)
trap 'rm -rf "$TEMP_DIR"' EXIT

git clone --depth 1 "$REPO_URL" "$TEMP_DIR/repo" > /dev/null 2>&1 || { echo "Failed to clone $REPO_URL"; exit 1; }

find "$TEMP_DIR/repo" -type f \
  -not -path '*/.*' \
  -not -path '*/node_modules/*' \
  -not -path '*/dist/*' \
  -not -path '*/build/*' \
  -not -name 'package-lock.json' \
  -not -name 'pnpm-lock.yaml' \
  -not -name 'yarn.lock' \
  | while read -r FILE; do
    if grep -qI . "$FILE"; then
      REL_PATH="${FILE#$TEMP_DIR/repo/}"
      echo "~~~~"
      echo "File: $REL_PATH"
      echo "~~~~"
      cat "$FILE"
      echo ""
    fi
  done

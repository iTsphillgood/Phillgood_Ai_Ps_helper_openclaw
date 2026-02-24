#!/bin/bash
set -e

REPO="$1"

if [ -z "$REPO" ]; then
  echo "Usage: ingest.sh <owner/repo or url>"
  exit 1
fi

# Normalize repo URL
if [[ "$REPO" != http* && "$REPO" != git@* ]]; then
   REPO="https://github.com/${REPO}.git"
fi

TEMP_DIR=$(mktemp -d)
trap 'rm -rf "$TEMP_DIR"' EXIT

echo "Cloning $REPO..." >&2
git clone --depth 1 "$REPO" "$TEMP_DIR" >&2

echo "Ingesting files..." >&2

find "$TEMP_DIR" -type f \
  -not -path '*/.git/*' \
  -not -path '*/node_modules/*' \
  -not -path '*/dist/*' \
  -not -path '*/build/*' \
  -not -path '*/.idea/*' \
  -not -path '*/.vscode/*' \
  -not -path '*/__pycache__/*' \
  -not -path '*/venv/*' \
  -not -name 'package-lock.json' \
  -not -name 'yarn.lock' \
  -not -name 'pnpm-lock.yaml' \
  -not -name '*.png' \
  -not -name '*.jpg' \
  -not -name '*.jpeg' \
  -not -name '*.gif' \
  -not -name '*.ico' \
  -not -name '*.svg' \
  -not -name '*.woff' \
  -not -name '*.woff2' \
  -not -name '*.ttf' \
  -not -name '*.eot' \
  -not -name '*.mp4' \
  -not -name '*.webm' \
  -not -name '*.zip' \
  -not -name '*.tar.gz' \
  -not -name '*.exe' \
  -not -name '*.dll' \
  -not -name '*.so' \
  -not -name '*.dylib' \
  -not -name '.DS_Store' \
  | sort | while read -r FILE; do
    REL_PATH="${FILE#$TEMP_DIR/}"
    # Check if binary (simple check: if grep finds a null byte it considers it binary)
    if grep -qI . "$FILE"; then
      echo "~~~~"
      echo "File: $REL_PATH"
      echo "~~~~"
      cat "$FILE"
      echo ""
    fi
done

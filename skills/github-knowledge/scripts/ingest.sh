#!/bin/bash
set -e

REPO=$1

if [ -z "$REPO" ]; then
  echo "Usage: ingest.sh <owner/repo or https://github.com/owner/repo>"
  exit 1
fi

# Normalize repo URL
if [[ "$REPO" != https://* && "$REPO" != git@* ]]; then
  REPO="https://github.com/$REPO.git"
fi

TEMP_DIR=$(mktemp -d)
trap "rm -rf $TEMP_DIR" EXIT

echo "Cloning $REPO..." >&2
git clone --depth 1 "$REPO" "$TEMP_DIR" >/dev/null

echo "# Repository: $REPO"
echo ""

find "$TEMP_DIR" -type f \
  -not -path '*/.git/*' \
  -not -path '*/node_modules/*' \
  -not -path '*/dist/*' \
  -not -path '*/build/*' \
  -not -path '*/coverage/*' \
  -not -path '*/.DS_Store' \
  -not -path '*/package-lock.json' \
  -not -path '*/pnpm-lock.yaml' \
  -not -path '*/yarn.lock' \
  -not -path '*/bun.lockb' \
  -not -name '*.png' \
  -not -name '*.jpg' \
  -not -name '*.jpeg' \
  -not -name '*.gif' \
  -not -name '*.svg' \
  -not -name '*.ico' \
  -not -name '*.zip' \
  -not -name '*.tar.gz' \
  -not -name '*.bin' \
  -not -name '*.exe' \
  -not -name '*.dll' \
  -not -name '*.so' \
  -not -name '*.dylib' \
  | sort | while read -r file; do

  # Get relative path
  REL_PATH=${file#$TEMP_DIR/}

  # Skip if file is empty
  if [ ! -s "$file" ]; then
    continue
  fi

  # Check if file is text using file command (basic check)
  if file "$file" | grep -q "text"; then
    echo "## File: $REL_PATH"
    echo '```'
    cat "$file"
    echo '```'
    echo ""
  else
     echo "## File: $REL_PATH (Binary or non-text, skipped)"
     echo ""
  fi
done

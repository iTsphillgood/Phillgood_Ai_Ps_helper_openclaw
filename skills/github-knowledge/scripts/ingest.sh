#!/usr/bin/env bash

# Ingest script to turn a GitHub repo into a consolidated text stream.
#
# Usage: ./ingest.sh <repo-url-or-shorthand>
#
# Examples:
#   ./ingest.sh owner/repo
#   ./ingest.sh https://github.com/owner/repo
#   ./ingest.sh /path/to/local/dir

set -euo pipefail

TARGET="$1"
TEMP_DIR=$(mktemp -d)

# cleanup trap
trap 'if [ -n "$TEMP_DIR" ]; then rm -rf "$TEMP_DIR"; fi' EXIT

if [[ -d "$TARGET" ]]; then
  # Local directory
  cp -a "$TARGET/." "$TEMP_DIR/"
else
  # Remote
  # If it looks like owner/repo, prepend https://github.com/
  if [[ "$TARGET" =~ ^[a-zA-Z0-9_.-]+/[a-zA-Z0-9_.-]+$ ]]; then
    URL="https://github.com/$TARGET.git"
  else
    URL="$TARGET"
  fi

  git clone --depth 1 "$URL" "$TEMP_DIR" > /dev/null 2>&1
fi

cd "$TEMP_DIR"

# Find files, exclude .git, node_modules, build artifacts, lockfiles
find . -type f \
  -not -path "*/\.git/*" \
  -not -path "*/node_modules/*" \
  -not -path "*/dist/*" \
  -not -path "*/build/*" \
  -not -path "*/\.next/*" \
  -not -name "package-lock.json" \
  -not -name "pnpm-lock.yaml" \
  -not -name "yarn.lock" | while read -r FILE; do

  # Strip leading ./
  CLEAN_FILE="${FILE#./}"

  # Check if it's text and not empty
  if grep -qI . "$FILE"; then
    echo "~~~~ $CLEAN_FILE ~~~~"
    cat "$FILE"
    echo ""
  fi
done

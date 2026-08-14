#!/bin/bash
set -e

# Usage: ingest.sh <repo-url-or-path>

REPO="$1"
if [ -z "$REPO" ]; then
  echo "Usage: $0 <repo-url-or-path>"
  exit 1
fi

TEMP_DIR=$(mktemp -d)
trap 'rm -rf "$TEMP_DIR"' EXIT

if [[ -d "$REPO" ]]; then
  # Local directory
  cp -r "$REPO/." "$TEMP_DIR"
else
  # Assume git repo
  git clone --depth 1 "$REPO" "$TEMP_DIR"
fi

cd "$TEMP_DIR"

# Find all files, excluding .git
find . -type f -not -path '*/.git/*' | while read -r FILE; do
  # Check if binary
  if grep -qI . "$FILE"; then
    # Check if lockfile
    BASENAME=$(basename "$FILE")
    case "$BASENAME" in
      package-lock.json|pnpm-lock.yaml|yarn.lock|Gemfile.lock|composer.lock)
        continue
        ;;
    esac

    echo "File: ${FILE#./}"
    echo "~~~~"
    cat "$FILE"
    echo "~~~~"
    echo ""
  fi
done

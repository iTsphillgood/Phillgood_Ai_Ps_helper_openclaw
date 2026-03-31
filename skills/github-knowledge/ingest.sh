#!/usr/bin/env bash

set -eo pipefail

TARGET="$1"
if [[ -z "$TARGET" ]]; then
  echo "Usage: $0 <target_directory_or_url>" >&2
  exit 1
fi

TEMP_DIR=""

if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
  # It's a remote URL
  TEMP_DIR=$(mktemp -d)
  trap 'rm -rf "$TEMP_DIR"' EXIT
  git clone --depth 1 "$TARGET" "$TEMP_DIR" >/dev/null 2>&1 || {
    echo "Failed to clone repository: $TARGET" >&2
    exit 1
  }
  DIR="$TEMP_DIR"
elif [[ "$TARGET" =~ ^file:// ]]; then
  DIR="${TARGET#file://}"
else
  DIR="$TARGET"
fi

if [[ ! -d "$DIR" ]]; then
  echo "Error: Directory not found: $DIR" >&2
  exit 1
fi

cd "$DIR" || exit 1

# Traverse files, excluding .git
find . -type f -not -path "*/\.git/*" | sort | while read -r file; do
  # Skip binary files
  if grep -qI "" "$file" 2>/dev/null; then
    echo "~~~~ $file"
    cat "$file"
    echo "~~~~"
  fi
done

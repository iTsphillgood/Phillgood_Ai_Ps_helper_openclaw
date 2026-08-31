#!/usr/bin/env bash

set -e

# The target can be a local path or a remote git URL
TARGET="$1"

if [[ -z "$TARGET" ]]; then
  echo "Usage: $0 <local-path-or-git-url>"
  exit 1
fi

TMP_DIR=""
if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
  TMP_DIR=$(mktemp -d)
  trap 'rm -rf "$TMP_DIR"' EXIT
  git clone --depth 1 "$TARGET" "$TMP_DIR" > /dev/null 2>&1
  cd "$TMP_DIR" || exit 1
else
  # Resolve to absolute path
  if [[ "$TARGET" =~ ^file:// ]]; then
      TARGET="${TARGET#file://}"
  fi
  cd "$TARGET" || exit 1
fi

find . -type f -not -path "*/\.git/*" | while read -r file; do
  # Skip binary files
  if grep -qI "" "$file" 2>/dev/null; then
    echo "~~~~ $file ~~~~"
    cat "$file"
    echo "~~~~"
  fi
done

#!/usr/bin/env bash
set -e

TARGET="$1"
if [ -z "$TARGET" ]; then
  echo "Usage: $0 <target>"
  exit 1
fi

if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
  TARGET_DIR=$(mktemp -d)
  # Ensure the cleanup variable is not reassigned
  trap 'rm -rf "$TARGET_DIR"' EXIT

  # Prevent command argument injection vulnerabilities
  git clone -- "$TARGET" "$TARGET_DIR" >/dev/null 2>&1
  cd "$TARGET_DIR"
else
  # Explicitly resolve absolute paths for file:// URLs
  if [[ "$TARGET" == file://* ]]; then
    TARGET="${TARGET#file://}"
  fi

  if [ ! -d "$TARGET" ]; then
    echo "Directory not found: $TARGET"
    exit 1
  fi
  cd "$TARGET"
fi

find . -type f | while read -r file; do
  # Skip git dir
  if [[ "$file" == ./.git/* ]]; then
    continue
  fi

  # Filter out binary files
  if grep -qI "" "$file" 2>/dev/null; then
    echo "~~~~"
    echo "File: ${file#./}"
    cat "$file"
    echo "~~~~"
  fi
done

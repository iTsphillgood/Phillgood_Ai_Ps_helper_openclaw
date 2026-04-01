#!/usr/bin/env bash

set -euo pipefail

if [ "$#" -ne 1 ]; then
  echo "Usage: $0 <target>"
  echo "target: Git URL (https://... or git@...) or local directory path"
  exit 1
fi

TARGET="$1"
TEMP_DIR=""

cleanup() {
  if [ -n "$TEMP_DIR" ] && [ -d "$TEMP_DIR" ]; then
    rm -rf "$TEMP_DIR"
  fi
}
trap cleanup EXIT

if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
  echo "Fetching remote repository: $TARGET..." >&2
  TEMP_DIR=$(mktemp -d)
  git clone --depth 1 "$TARGET" "$TEMP_DIR" >/dev/null 2>&1
  if [ $? -ne 0 ]; then
    echo "Error: Failed to clone repository $TARGET" >&2
    exit 1
  fi
  TARGET_DIR="$TEMP_DIR"
else
  if [[ "$TARGET" == file://* ]]; then
    TARGET_DIR="${TARGET#file://}"
  else
    TARGET_DIR="$TARGET"
  fi
  if [ ! -d "$TARGET_DIR" ]; then
    echo "Error: Local directory '$TARGET_DIR' does not exist." >&2
    exit 1
  fi
fi

# Resolve absolute path
TARGET_DIR=$(cd "$TARGET_DIR" && pwd)

echo "Ingesting repository contents from: $TARGET_DIR..." >&2

# Find all non-git, non-node_modules files
find "$TARGET_DIR" -type f \
  -not -path "*/\.git/*" \
  -not -path "*/node_modules/*" \
  -not -path "*/dist/*" \
  -not -path "*/build/*" \
  -not -name "*.pyc" \
  -not -name "*.png" \
  -not -name "*.jpg" \
  -not -name "*.jpeg" \
  -not -name "*.gif" \
  -not -name "*.ico" \
  -not -name "*.pdf" \
  -not -name "*.zip" \
  -not -name "*.tar.gz" \
  -not -name "*.sqlite" \
  | while read -r file; do

  # Check if file is text/non-binary
  if grep -qI "" "$file" 2>/dev/null; then
    # Print file contents with separator
    echo "==== FILE: ${file#$TARGET_DIR/} ===="
    cat "$file"
    echo "~~~~"
  fi
done

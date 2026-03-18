#!/bin/bash

TARGET="$1"

if [ -z "$TARGET" ]; then
  echo "Error: target required." >&2
  exit 1
fi

IS_REMOTE=false
if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
  IS_REMOTE=true
fi

if [[ "$TARGET" =~ ^file:// ]]; then
  TARGET="${TARGET#file://}"
  TARGET=$(readlink -f "$TARGET")
fi

CLONE_DIR=""
if [ "$IS_REMOTE" = true ]; then
  CLONE_DIR=$(mktemp -d)
  trap 'rm -rf "$CLONE_DIR"' EXIT

  echo "Cloning repository..." >&2
  git clone -- "$TARGET" "$CLONE_DIR" >&2 || { echo "Clone failed" >&2; exit 1; }
  TARGET_DIR="$CLONE_DIR"
else
  TARGET_DIR="$TARGET"
  if [ ! -d "$TARGET_DIR" ]; then
    echo "Error: Directory $TARGET_DIR does not exist." >&2
    exit 1
  fi
fi

echo "Ingesting files from $TARGET_DIR..." >&2

while IFS= read -r -d '' file; do
  if ! grep -qI "" "$file"; then
    continue
  fi
  rel_path="${file#$TARGET_DIR/}"
  echo "~~~~"
  echo "File: $rel_path"
  echo "~~~~"
  cat "$file"
  echo ""
done < <(find "$TARGET_DIR" -type f ! -path "*/.git/*" -print0)

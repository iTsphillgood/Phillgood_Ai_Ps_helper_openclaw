#!/bin/bash
set -e

TARGET="$1"

if [ -z "$TARGET" ]; then
  echo "Usage: $0 <target>" >&2
  exit 1
fi

TEMP_DIR=""

cleanup() {
  if [ -n "$TEMP_DIR" ] && [ -d "$TEMP_DIR" ]; then
    rm -rf "$TEMP_DIR"
  fi
}
trap cleanup EXIT

if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
  TEMP_DIR=$(mktemp -d)
  if ! git clone -- "$TARGET" "$TEMP_DIR" >/dev/null 2>&1; then
    echo "Error: Failed to clone repository $TARGET" >&2
    exit 1
  fi
  REPO_PATH="$TEMP_DIR"
else
  if [[ "$TARGET" == file://* ]]; then
    TARGET="${TARGET#file://}"
  fi

  if [[ "$TARGET" = /* ]]; then
    REPO_PATH="$TARGET"
  else
    REPO_PATH="$(pwd)/$TARGET"
  fi

  if [ ! -d "$REPO_PATH" ]; then
    echo "Error: Directory not found at $REPO_PATH" >&2
    exit 1
  fi
fi

while IFS= read -r -d '' file; do
  if grep -qI "" "$file" 2>/dev/null; then
    rel_path="${file#"$REPO_PATH"/}"
    echo "~~~~"
    echo "$rel_path"
    echo "~~~~"
    cat "$file"
    echo
  fi
done < <(find "$REPO_PATH" -type f -not -path "*/.git/*" -print0)

exit 0

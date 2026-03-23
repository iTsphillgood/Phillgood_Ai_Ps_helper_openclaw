#!/bin/bash

TARGET=$1

if [[ -z "$TARGET" ]]; then
  echo "Usage: ingest.sh <url-or-path>"
  exit 1
fi

if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
  DIR=$(mktemp -d)
  trap 'rm -rf "$DIR"' EXIT
  git clone -- "$TARGET" "$DIR"
  cd "$DIR" || exit 1
elif [[ "$TARGET" =~ ^file:// ]]; then
  DIR=${TARGET#file://}
  # resolve absolute path
  cd "$(readlink -f "$DIR")" || exit 1
else
  cd "$TARGET" || exit 1
fi

find . -type f -not -path "*/\.git/*" | while read -r file; do
  if grep -qI "" "$file" 2>/dev/null; then
    echo "~~~~ $file"
    cat "$file"
  fi
done

#!/usr/bin/env bash
set -e

INPUT="$1"
if [ -z "$INPUT" ]; then
  echo "Usage: $0 <repository>"
  exit 1
fi

URL="$INPUT"
if [[ "$INPUT" =~ ^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$ ]]; then
  URL="https://github.com/$INPUT.git"
elif [[ -d "$INPUT" ]]; then
  # Local directory path
  URL="file://$(realpath "$INPUT")"
fi

TARGET_DIR=$(mktemp -d)
# Ensure TARGET_DIR is set and safe before cleanup
trap 'if [[ -n "$TARGET_DIR" && -d "$TARGET_DIR" ]]; then rm -rf "$TARGET_DIR"; fi' EXIT

git clone --depth 1 -- "$URL" "$TARGET_DIR" > /dev/null 2>&1

cd "$TARGET_DIR"

find . -type f \
  -not -path "*/\.git/*" \
  -not -path "*/node_modules/*" \
  -not -path "*/dist/*" \
  -not -path "*/build/*" \
  -not -path "*/\.next/*" \
  -not -path "*/\.vscode/*" \
  -not -path "*/\.idea/*" \
  -not -name "package-lock.json" \
  -not -name "yarn.lock" \
  -not -name "pnpm-lock.yaml" \
  -not -name "Cargo.lock" \
  -not -name "Gemfile.lock" \
  -not -name "poetry.lock" | while read -r FILE; do

  if grep -qI . "$FILE"; then
    echo "~~~~ ${FILE#./}"
    cat "$FILE"
    echo "~~~~"
    echo ""
  fi
done

#!/usr/bin/env bash

set -e

if [ -z "$1" ]; then
  echo "Usage: $0 <repository>"
  echo "  <repository> can be owner/repo, HTTPS URL, SSH URL, file:// URL, or a local directory path."
  exit 1
fi

INPUT="$1"
REPO_URL="$INPUT"

# Normalize URL
if [[ "$INPUT" =~ ^[a-zA-Z0-9_.-]+/[a-zA-Z0-9_.-]+$ ]]; then
  REPO_URL="https://github.com/${INPUT}.git"
elif [[ -d "$INPUT" ]]; then
  if [[ "$INPUT" != file://* ]]; then
    ABS_PATH=$(cd "$INPUT" && pwd)
    REPO_URL="file://${ABS_PATH}"
  fi
fi

TARGET_DIR=$(mktemp -d -t github-knowledge-XXXXXX)

trap 'rm -rf "$TARGET_DIR"' EXIT

git clone --depth 1 "$REPO_URL" "$TARGET_DIR" > /dev/null 2>&1

find "$TARGET_DIR" -type f \
  -not -path "*/\.git/*" \
  -not -path "*/node_modules/*" \
  -not -path "*/dist/*" \
  -not -path "*/build/*" \
  -not -name "package-lock.json" \
  -not -name "yarn.lock" \
  -not -name "pnpm-lock.yaml" \
  -print0 | while IFS= read -r -d '' FILE; do

  if grep -qI . "$FILE"; then
    echo "~~~~"
    REL_PATH="${FILE#$TARGET_DIR/}"
    echo "File: $REL_PATH"
    echo "~~~~"
    cat "$FILE"
    echo
  fi
done

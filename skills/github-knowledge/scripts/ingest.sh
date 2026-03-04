#!/usr/bin/env bash

set -euo pipefail

INPUT="${1:-}"

if [[ -z "$INPUT" ]]; then
  echo "Usage: $0 <url-or-path-or-owner/repo>"
  exit 1
fi

if [[ -d "$INPUT" ]]; then
  URL="file://$(cd "$INPUT" && pwd)"
elif [[ "$INPUT" == file://* ]] || [[ "$INPUT" == https://* ]] || [[ "$INPUT" == http://* ]] || [[ "$INPUT" == git@* ]]; then
  URL="$INPUT"
else
  URL="https://github.com/$INPUT.git"
fi

TARGET_DIR="$(mktemp -d)"

cleanup() {
  if [[ -n "${TARGET_DIR:-}" ]] && [[ -d "$TARGET_DIR" ]]; then
    rm -rf "$TARGET_DIR"
  fi
}
trap cleanup EXIT

git clone --depth 1 -- "$URL" "$TARGET_DIR" > /dev/null 2>&1

cd "$TARGET_DIR"

find . -type f \
  -not -path "*/.git/*" \
  -not -path "*/node_modules/*" \
  -not -path "*/dist/*" \
  -not -path "*/build/*" \
  -not -path "*/coverage/*" \
  -not -path "*/.venv/*" \
  -not -name "*.lock" \
  -not -name "package-lock.json" \
  -not -name "pnpm-lock.yaml" \
  -not -name "yarn.lock" \
  -not -name "Cargo.lock" \
  -not -name "Gemfile.lock" \
  | sort | while read -r FILE; do

  if grep -qI . "$FILE"; then
    FILE_NAME="${FILE#./}"
    echo "~~~~"
    echo "$FILE_NAME"
    cat "$FILE"
    echo "~~~~"
  fi
done

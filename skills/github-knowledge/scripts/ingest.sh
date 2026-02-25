#!/bin/bash
set -e

REPO_ARG="$1"

if [ -z "$REPO_ARG" ]; then
  echo "Usage: ingest.sh <owner/repo or url>"
  exit 1
fi

# Normalize repo URL
if [[ "$REPO_ARG" =~ ^https?:// ]] || [[ "$REPO_ARG" =~ ^git@ ]] || [[ "$REPO_ARG" =~ ^file:// ]] || [[ -d "$REPO_ARG" ]]; then
  REPO_URL="$REPO_ARG"
else
  REPO_URL="https://github.com/$REPO_ARG.git"
fi

TEMP_DIR=$(mktemp -d)
trap 'rm -rf "$TEMP_DIR"' EXIT

echo "Cloning $REPO_URL..." >&2
git clone --depth 1 "$REPO_URL" "$TEMP_DIR" > /dev/null

echo "Reading files..." >&2

# Use grep -Iq . {} to check for non-binary files and non-empty files
find "$TEMP_DIR" -type f \
  -not -path '*/.git/*' \
  -not -path '*/node_modules/*' \
  -not -path '*/dist/*' \
  -not -path '*/build/*' \
  -not -path '*/vendor/*' \
  -not -name 'package-lock.json' \
  -not -name 'pnpm-lock.yaml' \
  -not -name 'yarn.lock' \
  -exec grep -Iq . {} \; -and -print0 | sort -z | while IFS= read -r -d '' file; do
  rel_path="${file#$TEMP_DIR/}"
  echo "~~~~"
  echo "$rel_path"
  cat "$file"
  echo "" # ensure newline at end of file content block
done

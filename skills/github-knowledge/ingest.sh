#!/bin/bash
set -e

REPO="$1"

if [ -z "$REPO" ]; then
  echo "Usage: $0 <owner/repo>"
  exit 1
fi

if [[ ! "$REPO" =~ ^[a-zA-Z0-9_.-]+/[a-zA-Z0-9_.-]+$ ]]; then
  echo "Error: Invalid repository format. Use owner/repo (e.g., openclaw/openclaw)."
  exit 1
fi

if [[ "$REPO" == *".."* ]]; then
  echo "Error: Directory traversal attempt detected."
  exit 1
fi

PROJECT_ROOT=$(git rev-parse --show-toplevel 2>/dev/null || pwd)
TARGET_DIR="$PROJECT_ROOT/memory/repos/$REPO"
CONTENT_FILE="$TARGET_DIR/content.md"

echo "Ingesting $REPO..."

rm -rf "$TARGET_DIR"
mkdir -p "$TARGET_DIR"

TEMP_CLONE_DIR=$(mktemp -d)
trap 'rm -rf "$TEMP_CLONE_DIR"' EXIT

echo "Cloning https://github.com/$REPO.git ..."
git clone --depth 1 "https://github.com/$REPO.git" "$TEMP_CLONE_DIR"

echo "Processing files..."

echo "# Repository: $REPO" > "$CONTENT_FILE"
echo "" >> "$CONTENT_FILE"

find "$TEMP_CLONE_DIR" -type f \
  -not -path '*/.git/*' \
  -not -path '*/node_modules/*' \
  -not -path '*/dist/*' \
  -not -path '*/build/*' \
  -not -path '*/vendor/*' \
  -not -name 'package-lock.json' \
  -not -name 'pnpm-lock.yaml' \
  -not -name 'yarn.lock' \
  -not -name '*.png' \
  -not -name '*.jpg' \
  -not -name '*.jpeg' \
  -not -name '*.gif' \
  -not -name '*.svg' \
  -not -name '*.ico' \
  -not -name '*.mp4' \
  -not -name '*.mp3' \
  -not -name '*.pdf' \
  -not -name '*.zip' \
  -not -name '*.tar.gz' \
  -not -name '*.exe' \
  -not -name '*.bin' \
  -not -name '*.dll' \
  -not -name '*.so' \
  -not -name '*.dylib' \
  -not -name '.DS_Store' \
  | sort | while read -r filepath; do

  if file "$filepath" | grep -q "text"; then
    relpath="${filepath#$TEMP_CLONE_DIR/}"
    echo "~~~~ $relpath" >> "$CONTENT_FILE"
    cat "$filepath" >> "$CONTENT_FILE"
    echo "" >> "$CONTENT_FILE"
    echo "~~~~" >> "$CONTENT_FILE"
    echo "" >> "$CONTENT_FILE"
  fi
done

echo "Ingestion complete. Knowledge stored in:"
echo "$CONTENT_FILE"

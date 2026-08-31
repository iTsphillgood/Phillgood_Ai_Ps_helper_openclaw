#!/bin/bash
# Convert repository into a single unified Markdown file for AI

if [ -z "$1" ]; then
  echo "Usage: ingest.sh <directory-or-repo-url>"
  exit 1
fi

TARGET="$1"
TEMP_DIR=""

if [[ "$TARGET" == http* ]] || [[ "$TARGET" == git@* ]]; then
  TEMP_DIR=$(mktemp -d)
  git clone "$TARGET" "$TEMP_DIR"
  TARGET="$TEMP_DIR"
fi

if [[ "$TARGET" == file://* ]]; then
  TARGET="${TARGET#file://}"
fi

cd "$TARGET" || exit 1

echo "# Repository Contents"

find . -type f -not -path "*/\.git/*" | while read -r file; do
  # Check if file is binary
  if file "$file" | grep -q text; then
    echo "## $file"
    echo '```'
    cat "$file"
    echo '```'
    echo ""
  fi
done

cd - > /dev/null

if [ -n "$TEMP_DIR" ]; then
  rm -rf "$TEMP_DIR"
fi

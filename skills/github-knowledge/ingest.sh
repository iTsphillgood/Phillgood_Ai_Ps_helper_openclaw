#!/bin/bash
set -e

REPO=$1
if [ -z "$REPO" ]; then
  echo "Usage: $0 <owner>/<repo>"
  exit 1
fi

# Security check: Validate REPO format
if [[ ! "$REPO" =~ ^[a-zA-Z0-9_.-]+/[a-zA-Z0-9_.-]+$ ]]; then
  echo "Error: Invalid repository format. Use 'owner/repo'. alphanumeric, _, ., - are allowed."
  exit 1
fi

if [[ "$REPO" == *".."* ]]; then
  echo "Error: Directory traversal attempt detected."
  exit 1
fi

TARGET_DIR="memory/repos/$REPO"
CONTENT_FILE="$TARGET_DIR/content.md"

echo "Ingesting $REPO..."

# Clean up existing
rm -rf "$TARGET_DIR"
mkdir -p "$TARGET_DIR"

# Clone
echo "Cloning..."
# Check if git is available
if ! command -v git &> /dev/null; then
    echo "git command not found"
    exit 1
fi

git clone --depth 1 "https://github.com/$REPO.git" "$TARGET_DIR/src"
rm -rf "$TARGET_DIR/src/.git"

# Consolidate
echo "Consolidating content..."
echo "# Repository: $REPO" > "$CONTENT_FILE"
echo "" >> "$CONTENT_FILE"

# Find text files, excluding binaries and common ignore patterns
find "$TARGET_DIR/src" -type f \
  -not -path '*/node_modules/*' \
  -not -path '*/.git/*' \
  -not -path '*/dist/*' \
  -not -path '*/build/*' \
  -not -name '*.png' \
  -not -name '*.jpg' \
  -not -name '*.jpeg' \
  -not -name '*.gif' \
  -not -name '*.ico' \
  -not -name '*.pdf' \
  -not -name '*.zip' \
  -not -name '*.tar.gz' \
  -not -name '*.exe' \
  -not -name '*.bin' \
  -not -name 'package-lock.json' \
  -not -name 'yarn.lock' \
  -not -name 'pnpm-lock.yaml' \
  | sort | while read -r FILE; do

  REL_PATH=${FILE#"$TARGET_DIR/src/"}
  echo "## File: $REL_PATH" >> "$CONTENT_FILE"
  echo '````' >> "$CONTENT_FILE"
  cat "$FILE" >> "$CONTENT_FILE"
  echo '````' >> "$CONTENT_FILE"
  echo "" >> "$CONTENT_FILE"
done

echo "Done. Content saved to $CONTENT_FILE"

#!/bin/bash
REPO=$1
if [ -z "$REPO" ]; then
  echo "Usage: ./ingest.sh <owner/repo>"
  exit 1
fi

# Validate owner/repo format
if [[ ! "$REPO" =~ ^[a-zA-Z0-9._-]+/[a-zA-Z0-9._-]+$ ]]; then
  echo "Error: Invalid repo format. Use owner/repo"
  exit 1
fi

# Prevent directory traversal
if [[ "$REPO" == *".."* ]]; then
  echo "Error: Directory traversal detected"
  exit 1
fi

TARGET_DIR="memory/repos/$REPO"
mkdir -p "$TARGET_DIR"

# Shallow clone
if [ -d "$TARGET_DIR/.git" ]; then
  echo "Repo already exists, pulling..."
  cd "$TARGET_DIR" && git pull
else
  echo "Cloning $REPO..."
  git clone --depth 1 "https://github.com/$REPO.git" "$TARGET_DIR"
fi

# Consolidate text
echo "Consolidating text..."
OUTPUT="$TARGET_DIR/content.md"
echo "# $REPO Content" > "$OUTPUT"

find "$TARGET_DIR" -type f \
  -not -path '*/.*' \
  -not -path '*/node_modules/*' \
  -not -path '*/dist/*' \
  -not -path '*/build/*' \
  -not -path '*/target/*' \
  -not -path '*/vendor/*' \
  -not -name 'package-lock.json' \
  -not -name 'pnpm-lock.yaml' \
  -not -name 'yarn.lock' \
  -not -name 'content.md' \
  -not -name '*.png' \
  -not -name '*.jpg' \
  -not -name '*.jpeg' \
  -not -name '*.gif' \
  -not -name '*.ico' \
  -not -name '*.svg' \
  -not -name '*.woff' \
  -not -name '*.woff2' \
  -not -name '*.ttf' \
  -not -name '*.eot' \
  -not -name '*.mp4' \
  -not -name '*.webm' \
  -not -name '*.mp3' \
  -not -name '*.wav' \
  -not -name '*.zip' \
  -not -name '*.tar.gz' \
  -not -name '*.pyc' \
  -not -name '*.class' \
  -not -name '*.exe' \
  -not -name '*.dll' \
  -not -name '*.so' \
  -not -name '*.dylib' \
  -not -name '*.bin' \
  -print0 | while IFS= read -r -d '' file; do
    if file "$file" | grep -q "text"; then
      echo "## File: ${file#$TARGET_DIR/}" >> "$OUTPUT"
      echo '```' >> "$OUTPUT"
      cat "$file" >> "$OUTPUT"
      echo '```' >> "$OUTPUT"
      echo "" >> "$OUTPUT"
    fi
done

echo "Done. Content saved to $OUTPUT"

#!/bin/bash
set -e

if [ -z "$1" ]; then
  echo "Usage: $0 <repo_url_or_owner_repo>"
  exit 1
fi

INPUT="$1"

# Resolve repo URL and name
if [[ "$INPUT" == http* ]] || [[ "$INPUT" == file* ]]; then
  REPO_URL="$INPUT"
  REPO_NAME=$(basename "$INPUT" .git)
else
  REPO_URL="https://github.com/${INPUT}.git"
  REPO_NAME=$(basename "$INPUT")
fi

# Target directory relative to current working directory (usually workspace root)
TARGET_DIR="memory/repos/$REPO_NAME"

echo "Ingesting $REPO_URL into $TARGET_DIR..."

# Clean up existing directory
rm -rf "$TARGET_DIR"
mkdir -p "$TARGET_DIR"

# Clone the repository
git clone --depth 1 "$REPO_URL" "$TARGET_DIR"

# Remove .git directory
rm -rf "$TARGET_DIR/.git"

OUTPUT_FILE="$TARGET_DIR/knowledge.md"
echo "# Knowledge from $REPO_NAME" > "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"

# Find text files and append to knowledge.md
# We exclude common binary and build directories/files
find "$TARGET_DIR" -type f \
  -not -path "*/node_modules/*" \
  -not -path "*/dist/*" \
  -not -path "*/build/*" \
  -not -path "*/target/*" \
  -not -path "*/vendor/*" \
  -not -path "*/.DS_Store" \
  -not -name "*.png" \
  -not -name "*.jpg" \
  -not -name "*.jpeg" \
  -not -name "*.gif" \
  -not -name "*.ico" \
  -not -name "*.svg" \
  -not -name "*.woff" \
  -not -name "*.woff2" \
  -not -name "*.ttf" \
  -not -name "*.eot" \
  -not -name "*.mp4" \
  -not -name "*.webm" \
  -not -name "*.mp3" \
  -not -name "*.wav" \
  -not -name "*.zip" \
  -not -name "*.tar.gz" \
  -not -name "*.pdf" \
  -not -name "*.exe" \
  -not -name "*.dll" \
  -not -name "*.so" \
  -not -name "*.dylib" \
  -not -name "*.class" \
  -not -name "*.jar" \
  -not -name "package-lock.json" \
  -not -name "pnpm-lock.yaml" \
  -not -name "yarn.lock" \
  -not -name "Cargo.lock" \
  -not -name "knowledge.md" \
  | sort | while read -r file; do
    rel_path="${file#$TARGET_DIR/}"
    echo "## File: $rel_path" >> "$OUTPUT_FILE"
    echo "\`\`\`" >> "$OUTPUT_FILE"
    cat "$file" >> "$OUTPUT_FILE" || echo "[Error reading file]" >> "$OUTPUT_FILE"
    echo "" >> "$OUTPUT_FILE"
    echo "\`\`\`" >> "$OUTPUT_FILE"
    echo "" >> "$OUTPUT_FILE"
done

echo "Repository ingested successfully at $TARGET_DIR/knowledge.md"

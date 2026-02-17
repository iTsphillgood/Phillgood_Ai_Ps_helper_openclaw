#!/bin/bash
set -e

REPO=$1

if [[ -z "$REPO" ]]; then
  echo "Usage: $0 <owner/repo>"
  exit 1
fi

if [[ ! "$REPO" =~ ^[a-zA-Z0-9_.-]+/[a-zA-Z0-9_.-]+$ ]] || [[ "$REPO" == *..* ]]; then
  echo "Error: Invalid repo format. Use owner/repo (dots allowed, but no directory traversal)"
  exit 1
fi

TARGET_DIR="memory/repos/$REPO"
CONTENT_FILE="$TARGET_DIR/content.md"

# Ensure target directory exists
mkdir -p "$TARGET_DIR"

# Shallow clone if not exists, otherwise pull
if [ ! -d "$TARGET_DIR/.git" ]; then
  echo "Cloning $REPO..."
  git clone --depth 1 "https://github.com/$REPO.git" "$TARGET_DIR"
else
  echo "Updating $REPO..."
  git -C "$TARGET_DIR" pull
fi

echo "Ingesting content..."

# Create/Overwrite content file
echo "# Repository: $REPO" > "$CONTENT_FILE"
echo "" >> "$CONTENT_FILE"

# Find text files, exclude common junk
find "$TARGET_DIR" -type f \
  -not -path '*/.git/*' \
  -not -path '*/node_modules/*' \
  -not -path '*/dist/*' \
  -not -path '*/build/*' \
  -not -path '*/vendor/*' \
  -not -path '*/.idea/*' \
  -not -path '*/.vscode/*' \
  -not -name 'package-lock.json' \
  -not -name 'yarn.lock' \
  -not -name 'pnpm-lock.yaml' \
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
  -not -name '*.tgz' \
  -not -name '*.rar' \
  -not -name '*.7z' \
  -not -name '*.pdf' \
  -not -name '*.doc' \
  -not -name '*.docx' \
  -not -name '*.xls' \
  -not -name '*.xlsx' \
  -not -name '*.ppt' \
  -not -name '*.pptx' \
  -not -name '*.exe' \
  -not -name '*.dll' \
  -not -name '*.so' \
  -not -name '*.dylib' \
  -not -name '*.bin' \
  -not -name '*.pyc' \
  -not -name '*.class' \
  -not -name '*.jar' \
  -not -name '*.war' \
  -not -name '*.ear' \
  -not -name '*.db' \
  -not -name '*.sqlite' \
  -not -name '*.log' \
  -not -name '.DS_Store' \
  | while read -r file; do
    # Check if file is text
    if grep -Iq . "$file"; then
        rel_path="${file#$TARGET_DIR/}"
        echo "Processing $rel_path"
        echo "## File: $rel_path" >> "$CONTENT_FILE"
        echo "\`\`\`\`" >> "$CONTENT_FILE"
        cat "$file" >> "$CONTENT_FILE"
        echo "" >> "$CONTENT_FILE"
        echo "\`\`\`\`" >> "$CONTENT_FILE"
        echo "" >> "$CONTENT_FILE"
    fi
done

echo "Done. Content saved to $CONTENT_FILE"

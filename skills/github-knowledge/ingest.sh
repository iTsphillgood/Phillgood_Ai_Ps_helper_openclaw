#!/bin/bash
set -e

REPO_ID="$1"

if [[ ! "$REPO_ID" =~ ^[a-zA-Z0-9._-]+/[a-zA-Z0-9._-]+$ ]]; then
  echo "Error: Repository must be in the format 'owner/repo'."
  exit 1
fi

REPO_DIR="memory/repos/$REPO_ID"
mkdir -p "$REPO_DIR"

if [ -d "$REPO_DIR/.git" ]; then
  echo "Repository already exists at $REPO_DIR. Updating..."
  (cd "$REPO_DIR" || exit 1; git pull --depth 1)
else
  echo "Cloning $REPO_ID..."
  git clone --depth 1 "https://github.com/$REPO_ID" "$REPO_DIR"
fi

OUTPUT_FILE="$REPO_DIR/content.md"
echo "# Repository Content: $REPO_ID" > "$OUTPUT_FILE"

# Find text files, excluding hidden files, node_modules, and output file, and append to output
find "$REPO_DIR" -maxdepth 4 -type f -not -name "content.md" -not -path '*/.*' -not -path "*/\.git/*" -not -path '*/node_modules/*' -print0 | while IFS= read -r -d '' file; do
  # Check if file is text using file
  if file "$file" | grep -q text; then
    rel_path="${file#$REPO_DIR/}"
    echo -e "\n## File: $rel_path\n" >> "$OUTPUT_FILE"
    echo "\`\`\`\`" >> "$OUTPUT_FILE"
    cat "$file" >> "$OUTPUT_FILE"
    echo -e "\n\`\`\`\`" >> "$OUTPUT_FILE"
  fi
done

echo "Ingestion complete. Content available at $OUTPUT_FILE"

#!/bin/bash
set -e

# Usage: ingest.sh <repo-url>
REPO_URL="$1"

if [ -z "$REPO_URL" ]; then
  echo "Usage: $0 <repo-url>"
  exit 1
fi

# Basic validation of GitHub URL
if [[ "$REPO_URL" =~ ^https://github.com/([a-zA-Z0-9_.-]+)/([a-zA-Z0-9_.-]+)(\.git)?$ ]]; then
  OWNER="${BASH_REMATCH[1]}"
  REPO="${BASH_REMATCH[2]%.git}"
else
  echo "Error: Invalid GitHub URL. Expected format: https://github.com/owner/repo"
  exit 1
fi

# Prevent path traversal explicitly
if [[ "$OWNER" == *".."* || "$REPO" == *".."* ]]; then
  echo "Error: Invalid GitHub URL (path traversal detected)"
  exit 1
fi
TARGET_DIR="memory/repos/$OWNER/$REPO"
TEMP_DIR="$TARGET_DIR/source"

echo "Ingesting $OWNER/$REPO..."

# Ensure target directory exists
mkdir -p "$TARGET_DIR"

# Clean up previous source if exists
rm -rf "$TEMP_DIR"

# Shallow clone
echo "Cloning repository..."
git clone --depth 1 "$REPO_URL" "$TEMP_DIR"

OUTPUT_FILE="$TARGET_DIR/content.md"
echo "# Repository: $OWNER/$REPO" > "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"

echo "Processing files..."

find "$TEMP_DIR" -type f \
  -not -path '*/.git/*' \
  -not -path '*/node_modules/*' \
  -not -path '*/dist/*' \
  -not -path '*/build/*' \
  -not -path '*/target/*' \
  -not -path '*/vendor/*' \
  -not -path '*/__pycache__/*' \
  -not -name '*.png' \
  -not -name '*.jpg' \
  -not -name '*.jpeg' \
  -not -name '*.gif' \
  -not -name '*.ico' \
  -not -name '*.svg' \
  -not -name '*.pdf' \
  -not -name '*.zip' \
  -not -name '*.tar.gz' \
  -not -name '*.exe' \
  -not -name '*.dll' \
  -not -name '*.so' \
  -not -name '*.dylib' \
  -not -name '*.class' \
  -not -name '*.pyc' \
  -not -name 'package-lock.json' \
  -not -name 'pnpm-lock.yaml' \
  -not -name 'yarn.lock' \
  | sort | while read -r filepath; do

    # Check if file is text (not binary)
    if grep -Iq . "$filepath"; then
        relpath="${filepath#$TEMP_DIR/}"
        echo "## File: $relpath" >> "$OUTPUT_FILE"
        echo '```' >> "$OUTPUT_FILE"
        cat "$filepath" >> "$OUTPUT_FILE"
        echo '```' >> "$OUTPUT_FILE"
        echo "" >> "$OUTPUT_FILE"
    fi
done

# Cleanup source
rm -rf "$TEMP_DIR"

echo "Ingestion complete. Content saved to $OUTPUT_FILE"

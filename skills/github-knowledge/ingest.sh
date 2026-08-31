#!/bin/bash
set -e

# Default workspace root, overridable by environment variable
WORKSPACE_DIR="${OPENCLAW_WORKSPACE_DIR:-$HOME/.openclaw/workspace}"
REPOS_DIR="$WORKSPACE_DIR/memory/repos"

REPO_URL="$1"

if [ -z "$REPO_URL" ]; then
  echo "Usage: $0 <repo-url>"
  echo "Ingests a GitHub repository and converts it to a single Markdown file."
  exit 1
fi

# Ensure git is installed
if ! command -v git &> /dev/null; then
    echo "Error: git is not installed."
    exit 1
fi

# Extract owner and repo from URL
if [[ "$REPO_URL" =~ github\.com/([^/]+)/([^/]+) ]]; then
  OWNER="${BASH_REMATCH[1]}"
  REPO="${BASH_REMATCH[2]%.git}"
else
  # Fallback for non-GitHub URLs or simpler parsing
  REPO_NAME=$(basename "$REPO_URL" .git)
  OWNER="unknown"
  REPO="$REPO_NAME"
fi

OUTPUT_FILE="$REPOS_DIR/${OWNER}__${REPO}.md"
TEMP_DIR=$(mktemp -d)

# Ensure destination directory exists
mkdir -p "$REPOS_DIR"

echo "Cloning $REPO_URL to temporary directory..."
git clone --depth 1 "$REPO_URL" "$TEMP_DIR/$REPO"

echo "# Repository: $OWNER/$REPO" > "$OUTPUT_FILE"
echo "Source: $REPO_URL" >> "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"

echo "Consolidating files into $OUTPUT_FILE..."

# Find all files, excluding common ignore patterns
find "$TEMP_DIR/$REPO" -type f \
  -not -path "*/.git/*" \
  -not -path "*/node_modules/*" \
  -not -path "*/dist/*" \
  -not -path "*/build/*" \
  -not -path "*/coverage/*" \
  -not -name "package-lock.json" \
  -not -name "yarn.lock" \
  -not -name "pnpm-lock.yaml" \
  -not -name "*.png" \
  -not -name "*.jpg" \
  -not -name "*.jpeg" \
  -not -name "*.gif" \
  -not -name "*.svg" \
  -not -name "*.ico" \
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
  -not -name "*.gz" \
  -not -name "*.pdf" \
  -not -name "*.exe" \
  -not -name "*.dll" \
  -not -name "*.so" \
  -not -name "*.dylib" \
  -not -name "*.class" \
  -not -name "*.jar" \
  -not -name "*.war" \
  -not -name "*.ear" \
  -not -name ".DS_Store" \
  | sort | while read -r file; do
    # Calculate relative path
    rel_path="${file#$TEMP_DIR/$REPO/}"

    # Check if file is text (simple heuristic using grep)
    if grep -Iq . "$file"; then
      echo "## File: $rel_path" >> "$OUTPUT_FILE"
      echo "" >> "$OUTPUT_FILE"
      echo "\`\`\`" >> "$OUTPUT_FILE"
      cat "$file" >> "$OUTPUT_FILE"
      echo "" >> "$OUTPUT_FILE"
      echo "\`\`\`" >> "$OUTPUT_FILE"
      echo "" >> "$OUTPUT_FILE"
    else
      echo "Skipping binary or empty file: $rel_path"
    fi
  done

# Cleanup
rm -rf "$TEMP_DIR"

echo "Done! Repository ingested to: $OUTPUT_FILE"

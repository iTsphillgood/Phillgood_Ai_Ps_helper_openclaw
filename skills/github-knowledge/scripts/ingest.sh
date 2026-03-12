#!/usr/bin/env bash
set -e

# Default to current directory if no argument is provided
TARGET="${1:-.}"

# Create a temporary directory for shallow clone if a URL or shorthand is provided
TEMP_DIR=""

cleanup() {
  if [ -n "$TEMP_DIR" ] && [ -d "$TEMP_DIR" ]; then
    rm -rf "$TEMP_DIR"
  fi
}
trap cleanup EXIT

# Check if target is a URL or owner/repo shorthand
if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]] || [[ "$TARGET" =~ ^file:// ]] || [[ "$TARGET" =~ ^[^/]+/[^/]+$ ]]; then
  # Normalize owner/repo shorthand to HTTPS URL
  if [[ "$TARGET" =~ ^[^/]+/[^/]+$ ]]; then
    REPO_URL="https://github.com/$TARGET.git"
  else
    REPO_URL="$TARGET"
  fi

  TEMP_DIR=$(mktemp -d)

  echo "Cloning $REPO_URL into temporary directory..." >&2
  git clone --depth 1 "$REPO_URL" "$TEMP_DIR" >&2

  TARGET_DIR="$TEMP_DIR"
else
  TARGET_DIR="$TARGET"
  if [ ! -d "$TARGET_DIR" ]; then
    echo "Error: Directory '$TARGET_DIR' does not exist." >&2
    exit 1
  fi
fi

# Find and stream text files
find "$TARGET_DIR" -type f \
  -not -path "*/\.git/*" \
  -not -path "*/node_modules/*" \
  -not -path "*/dist/*" \
  -not -path "*/build/*" \
  -not -path "*/\.next/*" \
  -not -path "*/\.nuxt/*" \
  -not -name "*.lock" \
  -not -name "*-lock.json" \
  -not -name "*.pyc" \
  -not -name "*.jpeg" -not -name "*.jpg" -not -name "*.png" -not -name "*.gif" -not -name "*.webp" -not -name "*.svg" -not -name "*.ico" \
  -not -name "*.mp4" -not -name "*.webm" -not -name "*.ogg" -not -name "*.mp3" -not -name "*.wav" \
  -not -name "*.woff" -not -name "*.woff2" -not -name "*.ttf" -not -name "*.eot" \
  -not -name "*.pdf" -not -name "*.zip" -not -name "*.tar" -not -name "*.gz" \
  | while read -r FILE; do
    # Only process files that are non-empty and non-binary
    if grep -qI . "$FILE"; then
      RELATIVE_PATH="${FILE#$TARGET_DIR/}"
      echo "~~~~"
      echo "File: $RELATIVE_PATH"
      echo "~~~~"
      cat "$FILE"
      echo ""
    fi
  done

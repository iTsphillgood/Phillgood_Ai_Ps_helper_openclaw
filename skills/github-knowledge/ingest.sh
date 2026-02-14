#!/bin/bash
set -e

REPO_ARG="$1"

if [ -z "$REPO_ARG" ]; then
  echo "Usage: $0 <owner/repo>"
  exit 1
fi

# Normalize repo argument to owner/repo format if URL is provided
if [[ "$REPO_ARG" == *"github.com"* ]]; then
  REPO_PATH=$(echo "$REPO_ARG" | sed 's|https://github.com/||' | sed 's|.git$||')
else
  REPO_PATH="$REPO_ARG"
fi

OWNER=$(echo "$REPO_PATH" | cut -d'/' -f1)
REPO=$(echo "$REPO_PATH" | cut -d'/' -f2)

if [ -z "$OWNER" ] || [ -z "$REPO" ]; then
  echo "Invalid repository format. Use owner/repo or full URL."
  exit 1
fi

PROJECT_ROOT=$(pwd)
TARGET_DIR="$PROJECT_ROOT/memory/repos/$OWNER/$REPO"
TEMP_DIR=$(mktemp -d)
OUTPUT_FILE="$TARGET_DIR/content.md"

mkdir -p "$TARGET_DIR"

echo "Cloning $REPO_PATH to temporary directory..."
git clone --depth 1 "https://github.com/$REPO_PATH.git" "$TEMP_DIR"

echo "Consolidating files..."
echo "# Knowledge Base: $REPO_PATH" > "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"

cd "$TEMP_DIR"

# Find all files tracked by git, exclude binaries and lockfiles
git ls-files | while read -r FILE; do
  # Skip lockfiles and package-lock.json
  BASENAME=$(basename "$FILE")
  if [[ "$BASENAME" == "package-lock.json" ]] || [[ "$BASENAME" == "yarn.lock" ]] || [[ "$BASENAME" == "pnpm-lock.yaml" ]] || [[ "$BASENAME" == "bun.lockb" ]] || [[ "$BASENAME" == "Gemfile.lock" ]] || [[ "$BASENAME" == "composer.lock" ]] || [[ "$BASENAME" == "Cargo.lock" ]]; then
    continue
  fi

  # Skip images and binaries (simple extension check, case-insensitive)
  EXT="${FILE##*.}"
  EXT_LOWER=$(echo "$EXT" | tr '[:upper:]' '[:lower:]')
  if [[ "$EXT_LOWER" == "png" ]] || [[ "$EXT_LOWER" == "jpg" ]] || [[ "$EXT_LOWER" == "jpeg" ]] || [[ "$EXT_LOWER" == "gif" ]] || [[ "$EXT_LOWER" == "ico" ]] || [[ "$EXT_LOWER" == "svg" ]] || [[ "$EXT_LOWER" == "pdf" ]] || [[ "$EXT_LOWER" == "zip" ]] || [[ "$EXT_LOWER" == "tar" ]] || [[ "$EXT_LOWER" == "gz" ]] || [[ "$EXT_LOWER" == "exe" ]] || [[ "$EXT_LOWER" == "bin" ]] || [[ "$EXT_LOWER" == "dll" ]] || [[ "$EXT_LOWER" == "so" ]] || [[ "$EXT_LOWER" == "dylib" ]] || [[ "$EXT_LOWER" == "class" ]] || [[ "$EXT_LOWER" == "jar" ]] || [[ "$EXT_LOWER" == "war" ]] || [[ "$EXT_LOWER" == "ear" ]]; then
    continue
  fi

  echo "## File: $FILE" >> "$OUTPUT_FILE"
  echo "" >> "$OUTPUT_FILE"
  echo "\`\`\`$EXT" >> "$OUTPUT_FILE"
  cat "$FILE" >> "$OUTPUT_FILE"
  echo "" >> "$OUTPUT_FILE"
  echo "\`\`\`" >> "$OUTPUT_FILE"
  echo "" >> "$OUTPUT_FILE"
done

cd "$PROJECT_ROOT"
rm -rf "$TEMP_DIR"

echo "Ingestion complete: $OUTPUT_FILE"
ls -lh "$OUTPUT_FILE"

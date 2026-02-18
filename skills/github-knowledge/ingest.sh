#!/bin/bash
set -e

REPO_URL="$1"
BRANCH="$2"

if [ -z "$REPO_URL" ]; then
  echo "Usage: $0 <repo_url> [branch]"
  exit 1
fi

# Extract owner/repo from URL
# Supported formats: https://github.com/owner/repo, git@github.com:owner/repo.git
CLEAN_URL="${REPO_URL%.git}"
REPO_NAME=$(basename "$CLEAN_URL")

if [[ "$CLEAN_URL" == *"github.com/"* ]]; then
  REPO_OWNER=$(echo "$CLEAN_URL" | sed -E 's/.*github.com\/([^\/]+)\/.*/\1/')
elif [[ "$CLEAN_URL" == *"git@github.com:"* ]]; then
  REPO_OWNER=$(echo "$CLEAN_URL" | sed -E 's/.*git@github.com:([^\/]+)\/.*/\1/')
else
  REPO_OWNER=$(basename $(dirname "$CLEAN_URL"))
fi

# Resolve absolute path for memory dir
WORKSPACE_DIR="${OPENCLAW_WORKSPACE:-$HOME/.openclaw/workspace}"
MEMORY_DIR="$WORKSPACE_DIR/memory/repos"
TARGET_DIR="$MEMORY_DIR/$REPO_OWNER/$REPO_NAME"

mkdir -p "$TARGET_DIR"

if [ -d "$TARGET_DIR/.git" ]; then
  echo "Repo already exists at $TARGET_DIR. Pulling..."
  cd "$TARGET_DIR"
  git pull
else
  echo "Cloning $REPO_URL into $TARGET_DIR..."
  if [ -n "$BRANCH" ]; then
    git clone --depth 1 --branch "$BRANCH" "$REPO_URL" "$TARGET_DIR"
  else
    git clone --depth 1 "$REPO_URL" "$TARGET_DIR"
  fi
  cd "$TARGET_DIR"
fi

OUTPUT_FILE="$TARGET_DIR/content.md"

echo "Ingesting content into $OUTPUT_FILE..."
echo "# Repository Content: $REPO_OWNER/$REPO_NAME" > "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"

# Use git ls-files to respect .gitignore
git ls-files | while read -r file; do
  # Skip if file is content.md or known binary extensions (if git ls-files includes them)
  if [ "$file" == "content.md" ]; then continue; fi

  # Basic extension check to skip images/binaries if `file` command is slow or missing
  case "$file" in
    *.png|*.jpg|*.jpeg|*.gif|*.ico|*.pdf|*.zip|*.tar|*.gz|*.mp4|*.mov|*.mp3|*.wav|*.eot|*.ttf|*.woff|*.woff2)
      continue
      ;;
  esac

  # Use `file` command to check for text if available, otherwise assume text
  if command -v file >/dev/null 2>&1; then
    if ! file "$file" | grep -q "text"; then
      continue
    fi
  fi

  echo "## File: $file" >> "$OUTPUT_FILE"
  echo '```' >> "$OUTPUT_FILE"
  cat "$file" >> "$OUTPUT_FILE"
  echo '```' >> "$OUTPUT_FILE"
  echo "" >> "$OUTPUT_FILE"
done

echo "Ingestion complete: $OUTPUT_FILE"

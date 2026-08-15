#!/usr/bin/env bash

# Check if target argument is provided
if [ -z "$1" ]; then
  echo "Usage: $0 <repository_url_or_path>"
  exit 1
fi

TARGET="$1"
TEMP_DIR=$(mktemp -d)
trap 'rm -rf "$TEMP_DIR"' EXIT

# Clone or copy the repository
if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
  echo "Cloning repository..."
  git clone --depth 1 "$TARGET" "$TEMP_DIR/repo" || { echo "Failed to clone repository"; exit 1; }
  cd "$TEMP_DIR/repo" || exit 1
elif [[ "$TARGET" =~ ^file:// ]]; then
  LOCAL_PATH="${TARGET#file://}"
  echo "Copying local repository..."
  cp -r "$LOCAL_PATH" "$TEMP_DIR/repo" || { echo "Failed to copy repository"; exit 1; }
  cd "$TEMP_DIR/repo" || exit 1
elif [[ -d "$TARGET" ]]; then
  echo "Copying local directory..."
  cp -r "$TARGET" "$TEMP_DIR/repo" || { echo "Failed to copy directory"; exit 1; }
  cd "$TEMP_DIR/repo" || exit 1
elif [[ "$TARGET" =~ ^[a-zA-Z0-9_.-]+/[a-zA-Z0-9_.-]+$ ]]; then
    # owner/repo shorthand
    echo "Cloning github repository..."
    git clone --depth 1 "https://github.com/$TARGET.git" "$TEMP_DIR/repo" || { echo "Failed to clone repository"; exit 1; }
    cd "$TEMP_DIR/repo" || exit 1
else
  echo "Invalid target. Provide a URL, local path, or owner/repo."
  exit 1
fi

# Find non-binary files and stream their contents
echo "Ingesting files..."
find . -type f -not -path "*/\.git/*" -not -path "*/node_modules/*" | while read -r file; do
    if grep -qI . "$file" 2>/dev/null; then
        echo "~~~~ $file"
        cat "$file"
        echo "~~~~"
    fi
done

echo "Ingestion complete."

#!/bin/bash
# Ingest a remote or local repository into a text stream.

if [ "$#" -ne 1 ]; then
  echo "Usage: $0 <repository_url_or_local_path>"
  exit 1
fi

TARGET="$1"
IS_REMOTE=false

if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
  IS_REMOTE=true
fi

if [ "$IS_REMOTE" = true ]; then
  # Handle remote repository
  DIR=$(mktemp -d)
  trap 'rm -rf "$DIR"' EXIT

  git clone "$TARGET" "$DIR" >/dev/null 2>&1
  if [ $? -ne 0 ]; then
    echo "Error: Failed to clone repository $TARGET"
    exit 1
  fi

  cd "$DIR" || exit 1
else
  # Handle local directory
  if [ ! -d "$TARGET" ]; then
    echo "Error: Local directory $TARGET does not exist"
    exit 1
  fi

  # Resolve absolute path for file:// output
  ABS_TARGET=$(cd "$TARGET" || exit 1; pwd)
  cd "$ABS_TARGET" || exit 1
fi

# Iterate through files, ignoring .git directory
find . -type f -not -path "*/\.git/*" | sort | while read -r file; do
  # Skip binary files
  if ! grep -qI "" "$file" 2>/dev/null; then
    continue
  fi

  # Remove leading ./ for cleaner output
  clean_file=${file#./}

  # Output the file marker and content
  echo "~~~~ $clean_file ~~~~"
  if [ "$IS_REMOTE" = false ]; then
    echo "Source: file://$ABS_TARGET/$clean_file"
  fi
  cat "$file"
  echo ""
done

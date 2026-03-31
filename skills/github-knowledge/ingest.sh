#!/bin/bash

# Ingest a remote GitHub repository or local directory into context.

if [ -z "$1" ]; then
  echo "Usage: $0 <repository-url-or-local-path>"
  exit 1
fi

target="$1"
temp_dir=""

# Check if it's a remote URL
if [[ "$target" =~ ^https?:// ]] || [[ "$target" =~ ^git@ ]]; then
  temp_dir=$(mktemp -d)
  trap 'rm -rf "$temp_dir"' EXIT

  echo "Cloning $target..." >&2
  git clone --depth 1 "$target" "$temp_dir" >&2 || exit 1
  target_dir="$temp_dir"
else
  # Resolve absolute path for local directories
  if [[ "$target" =~ ^file:// ]]; then
    target="${target#file://}"
  fi

  # Check if directory exists
  if [ ! -d "$target" ]; then
    echo "Error: Directory $target does not exist." >&2
    exit 1
  fi

  # Ensure target path is absolute to avoid relative path issues when cd'ing
  target_dir="$(cd "$target" && pwd)"
fi

echo "Ingesting $target_dir..." >&2
cd "$target_dir" || exit 1

# Traverse directory and print non-binary files
find . -type f -not -path "*/\.git/*" | while read -r file; do
  # Skip binary files
  if grep -qI "" "$file" 2>/dev/null; then
    echo "~~~~"
    echo "File: ${file#./}"
    echo "~~~~"
    cat "$file"
    echo ""
  fi
done
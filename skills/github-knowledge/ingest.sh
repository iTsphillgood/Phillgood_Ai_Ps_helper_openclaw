#!/bin/bash
set -e

# Validate TARGET parameter
TARGET="${1:-}"

if [ -z "$TARGET" ]; then
  echo "Error: TARGET parameter is required (e.g., https://github.com/owner/repo or /path/to/local/repo)" >&2
  exit 1
fi

IS_REMOTE=false
if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
  IS_REMOTE=true
fi

REPO_DIR="$TARGET"

if [ "$IS_REMOTE" = true ]; then
  # Create a secure temporary directory
  REPO_DIR=$(mktemp -d)

  # Ensure cleanup of the temporary directory on exit
  trap 'rm -rf "$REPO_DIR"' EXIT

  # Clone the repository
  echo "Cloning repository: $TARGET..." >&2
  git clone --depth 1 "$TARGET" "$REPO_DIR" >&2
elif [[ "$TARGET" =~ ^file:// ]]; then
  # Handle explicit file:// URLs
  REPO_DIR="${TARGET#file://}"
fi

# Ensure absolute path for local directories to avoid issues with pushd/popd
if [[ ! "$REPO_DIR" = /* ]]; then
    REPO_DIR="$(cd "$REPO_DIR" || exit 1; pwd)"
fi

echo "Ingesting repository: $TARGET"
echo ""

# Find and process files, excluding .git
# Use a simple while loop over find output to handle files
find "$REPO_DIR" -type f -not -path "*/\.git/*" | while read -r file; do
    # Filter out binary files
    if grep -qI "" "$file" 2>/dev/null; then
        # Calculate relative path
        rel_path="${file#$REPO_DIR/}"

        echo "File: $rel_path"
        echo "~~~~"
        cat "$file"
        echo "~~~~"
        echo ""
    fi
done

echo "Ingestion complete."

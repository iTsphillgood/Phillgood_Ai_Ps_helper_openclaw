#!/usr/bin/env bash
set -e

REPO="$1"
if [ -z "$REPO" ]; then
  echo "Usage: $0 <owner/repo | url | path>"
  exit 1
fi

# Normalize repo to URL if needed
if [[ "$REPO" =~ ^[a-zA-Z0-9._-]+/[a-zA-Z0-9._-]+$ ]]; then
  REPO_URL="https://github.com/${REPO}.git"
elif [[ -d "$REPO" ]]; then
  REPO_URL="$REPO" # Treat as local path
else
  REPO_URL="$REPO"
fi

TEMP_DIR=$(mktemp -d)
trap 'rm -rf "$TEMP_DIR"' EXIT

echo "Ingesting $REPO..." >&2

if [[ -d "$REPO_URL" ]]; then
    # Local directory
    cp -r "$REPO_URL/." "$TEMP_DIR"
else
    # Remote git repo
    git clone --depth 1 "$REPO_URL" "$TEMP_DIR" >&2
fi

# Find and print files
# Exclude .git, node_modules, images, binaries, etc.
# Use git ls-files if it's a git repo, otherwise find
cd "$TEMP_DIR"

find . -type f -not -path '*/.git/*' -not -path '*/node_modules/*' -not -path '*/dist/*' -not -path '*/build/*' | while read -r file; do
    # Check if text file (simple check)
    if grep -qI . "$file" 2>/dev/null || [ ! -s "$file" ]; then
        echo "~~~~ $file"
        cat "$file"
        echo ""
        echo "~~~~"
    fi
done

#!/bin/bash
set -euo pipefail

# This script clones a repository (or uses a local path) and streams the contents of its files.
# It ignores binary files, lockfiles, and common build/dependency directories.
# Content blocks are delimited by ~~~~ to avoid conflict with standard markdown blocks.

if [ "$#" -ne 1 ]; then
    echo "Usage: $0 <owner/repo|url|local_path>" >&2
    exit 1
fi

TARGET="$1"
TEMP_DIR=""

cleanup() {
    if [ -n "$TEMP_DIR" ] && [ -d "$TEMP_DIR" ]; then
        rm -rf "$TEMP_DIR"
    fi
}
trap cleanup EXIT

if [[ -d "$TARGET" ]]; then
    # Local path
    SRC_DIR="$TARGET"
else
    # Remote repo
    TEMP_DIR=$(mktemp -d)

    # Normalize URL if it's just owner/repo
    if [[ "$TARGET" =~ ^[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+$ ]]; then
        REPO_URL="https://github.com/$TARGET.git"
    else
        REPO_URL="$TARGET"
    fi

    echo "Cloning $REPO_URL (shallow) into temporary directory..." >&2
    git clone --depth 1 -- "$REPO_URL" "$TEMP_DIR" >&2
    SRC_DIR="$TEMP_DIR"
fi

echo "Ingesting contents of $SRC_DIR..." >&2
echo "Repository: $TARGET"
echo "Date: $(date)"
echo "--------------------------------------------------------------------------------"
echo ""

# Find all non-directory files, excluding common ignored directories
find "$SRC_DIR" -type f \
    -not -path "*/\.git/*" \
    -not -path "*/node_modules/*" \
    -not -path "*/dist/*" \
    -not -path "*/build/*" \
    -not -path "*/target/*" \
    -not -path "*/vendor/*" \
    -not -name "package-lock.json" \
    -not -name "yarn.lock" \
    -not -name "pnpm-lock.yaml" \
    -not -name "*.jpg" \
    -not -name "*.jpeg" \
    -not -name "*.png" \
    -not -name "*.gif" \
    -not -name "*.ico" \
    -not -name "*.svg" \
    -not -name "*.pdf" \
    -not -name "*.zip" \
    -not -name "*.tar.gz" \
    -not -name "*.mp4" \
    -not -name "*.mp3" \
    -not -name "*.wav" \
| while read -r FILE; do
    # Check if the file is a text file and non-empty
    if grep -qI . "$FILE" 2>/dev/null; then
        REL_PATH="${FILE#$SRC_DIR/}"
        echo "File: $REL_PATH"
        echo "~~~~"
        cat "$FILE"
        echo "~~~~"
        echo ""
    fi
done

echo "--------------------------------------------------------------------------------"
echo "End of ingestion."

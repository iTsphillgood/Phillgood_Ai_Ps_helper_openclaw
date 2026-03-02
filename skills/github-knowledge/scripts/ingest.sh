#!/usr/bin/env bash

set -euo pipefail

# Argument parsing
if [ $# -ne 1 ]; then
    echo "Usage: $0 <repository>" >&2
    echo "  <repository> can be owner/repo, HTTPS, SSH, file:// URL, or local directory path" >&2
    exit 1
fi

REPO_INPUT="$1"

# Normalizing repository URL
if [[ "$REPO_INPUT" =~ ^[a-zA-Z0-9_.-]+/[a-zA-Z0-9_.-]+$ ]]; then
    REPO_URL="https://github.com/$REPO_INPUT.git"
elif [[ "$REPO_INPUT" =~ ^(https?|git|ssh|file):// ]] || [[ "$REPO_INPUT" =~ ^[a-zA-Z0-9_.-]+@ ]]; then
    REPO_URL="$REPO_INPUT"
elif [[ -d "$REPO_INPUT" ]]; then
    REPO_URL=$(realpath "$REPO_INPUT")
else
    echo "Error: Invalid repository format." >&2
    exit 1
fi

# Create a temporary directory for cloning
TARGET_DIR=$(mktemp -d -t github-knowledge-XXXXXX)

# Cleanup trap to ensure the temporary directory is removed
# Ensure TARGET_DIR is set and is in a temporary location before deleting
trap 'if [[ -n "${TARGET_DIR:-}" ]]; then rm -rf -- "$TARGET_DIR"; fi' EXIT

# Shallow clone the repository
echo "Cloning repository $REPO_URL into temporary directory..." >&2
if [[ -d "$REPO_URL" ]]; then
  # Local directory
  git clone --depth 1 -- "$REPO_URL" "$TARGET_DIR" >&2
else
  git clone --depth 1 -- "$REPO_URL" "$TARGET_DIR" >&2
fi

# Ingest and stream the files
echo "Extracting knowledge..." >&2

# We use find to list files, excluding common non-essential directories
find "$TARGET_DIR" -type f \
    -not -path "*/.git/*" \
    -not -path "*/node_modules/*" \
    -not -path "*/vendor/*" \
    -not -path "*/dist/*" \
    -not -path "*/build/*" \
    -not -path "*/.idea/*" \
    -not -path "*/.vscode/*" \
    -not -path "*/coverage/*" \
    -not -name "package-lock.json" \
    -not -name "yarn.lock" \
    -not -name "pnpm-lock.yaml" \
    -not -name "*.png" \
    -not -name "*.jpg" \
    -not -name "*.jpeg" \
    -not -name "*.gif" \
    -not -name "*.mp4" \
    -not -name "*.ico" \
    | while read -r FILE; do

    # Efficient check if file is non-binary and non-empty
    if grep -qI . "$FILE"; then
        RELATIVE_PATH="${FILE#$TARGET_DIR/}"

        echo "~~~~"
        echo "File: $RELATIVE_PATH"
        echo "~~~~"
        cat "$FILE"
        echo ""
    fi
done

echo "Ingestion complete." >&2
#!/usr/bin/env bash
set -e

# Usage: ingest.sh <repo>
# <repo> can be an owner/repo shorthand, HTTPS URL, SSH URL, file:// URL, or local path.
REPO_INPUT="$1"

if [ -z "$REPO_INPUT" ]; then
  echo "Usage: ingest.sh <repo>"
  exit 1
fi

# Normalize repo input to a valid git URL or path
if [[ "$REPO_INPUT" =~ ^[a-zA-Z0-9_.-]+/[a-zA-Z0-9_.-]+$ ]]; then
  REPO_URL="https://github.com/$REPO_INPUT.git"
elif [[ "$REPO_INPUT" == http* || "$REPO_INPUT" == git@* || "$REPO_INPUT" == file://* ]]; then
  REPO_URL="$REPO_INPUT"
else
  # Assume local directory
  REPO_URL="$REPO_INPUT"
fi

# Create a secure temporary directory
TARGET_DIR=$(mktemp -d -t github-knowledge-XXXXXX)

# Ensure the temp directory is cleaned up on exit
trap 'rm -rf "$TARGET_DIR"' EXIT

# Perform a shallow clone
if ! git clone --depth 1 "$REPO_URL" "$TARGET_DIR" >/dev/null 2>&1; then
  echo "Error: Failed to clone repository $REPO_URL"
  exit 1
fi

cd "$TARGET_DIR"

# Iterate over files, skip non-essential files, stream contents with delimiter
find . -type f \
  ! -path "*/.git/*" \
  ! -path "*/node_modules/*" \
  ! -path "*/vendor/*" \
  ! -path "*/dist/*" \
  ! -path "*/build/*" \
  ! -name "package-lock.json" \
  ! -name "pnpm-lock.yaml" \
  ! -name "yarn.lock" | while read -r FILE; do

  # Efficiently check if file is non-binary and non-empty
  if grep -qI . "$FILE"; then
    echo "~~~~ $FILE"
    cat "$FILE"
    echo ""
  fi
done

#!/usr/bin/env bash
set -e

REPO_URL=$1

if [[ -z "$REPO_URL" ]]; then
    echo "Usage: $0 <repository>"
    exit 1
fi

# Normalize shorthand `owner/repo` to HTTPS URL
# Only do this if it's not a local directory
if [[ ! -d "$REPO_URL" ]] && [[ "$REPO_URL" =~ ^[a-zA-Z0-9_.-]+/[a-zA-Z0-9_.-]+$ ]]; then
    REPO_URL="https://github.com/$REPO_URL.git"
fi

if [[ "$REPO_URL" == http://* ]] || [[ "$REPO_URL" == https://* ]] || [[ "$REPO_URL" == git@* ]] || [[ "$REPO_URL" == file://* ]]; then
    # Default target directory for cloning
    TARGET_DIR=$(mktemp -d)

    # Cleanup on exit
    trap 'rm -rf "$TARGET_DIR"' EXIT
    # Clone the repository
    git clone --depth 1 -- "$REPO_URL" "$TARGET_DIR" > /dev/null 2>&1
else
    # Treat as local path
    TARGET_DIR="$REPO_URL"
fi

# Ingest and print non-binary text files
find "$TARGET_DIR" -type f \
  -not -path "*/\.git/*" \
  -not -path "*/node_modules/*" \
  -not -path "*/vendor/*" \
  -not -path "*/dist/*" \
  -not -path "*/build/*" \
  -not -name "package-lock.json" \
  -not -name "pnpm-lock.yaml" \
  -not -name "yarn.lock" \
  -not -name "Cargo.lock" | while read -r FILE; do
    if grep -qI . "$FILE"; then
        RELATIVE_PATH="${FILE#$TARGET_DIR/}"
        echo "~~~~ $RELATIVE_PATH ~~~~"
        cat "$FILE"
        echo ""
    fi
done

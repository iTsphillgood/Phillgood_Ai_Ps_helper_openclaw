#!/bin/bash
set -e

TARGET="${1:-.}"

# Check if target is a remote repository URL
if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
    # Create a temporary directory for cloning
    CLONE_DIR=$(mktemp -d -t github-knowledge-XXXXXX)

    # Setup cleanup trap to remove the temporary directory on script exit
    trap 'rm -rf "$CLONE_DIR"' EXIT

    echo "Cloning repository $TARGET..." >&2
    # Clone with depth 1 to save time/bandwidth
    git clone --depth 1 "$TARGET" "$CLONE_DIR" >&2

    TARGET_DIR="$CLONE_DIR"
else
    # Treat as a local directory
    TARGET_DIR="$TARGET"
fi

# Ensure it's an absolute path
ABS_PATH=$(realpath "$TARGET_DIR")

# Iterate through files
find "$ABS_PATH" -type f -not -path "*/.git/*" -not -path "*/node_modules/*" -not -path "*/dist/*" | while read -r file; do
    # Filter out binary files
    if ! grep -qI "" "$file"; then
        continue
    fi

    # When cloned, file paths inside the temp dir will look like /tmp/github-knowledge-.../filename
    # Let's try to show a relative path or a clean URL for better LLM context.
    if [[ "$TARGET_DIR" == "$CLONE_DIR" ]]; then
       # Replace the temporary directory path with the original repo URL + relative path
       REL_PATH="${file#$ABS_PATH/}"
       DISPLAY_NAME="${TARGET}/${REL_PATH}"
    else
       DISPLAY_NAME="file://$file"
    fi

    echo "~~~~"
    echo "$DISPLAY_NAME"
    echo "~~~~"
    cat "$file"
    echo ""
done

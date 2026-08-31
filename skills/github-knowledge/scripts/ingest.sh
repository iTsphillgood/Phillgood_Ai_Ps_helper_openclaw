#!/bin/bash

set -e

if [ "$#" -ne 1 ]; then
    echo "Usage: $0 <repository>"
    echo "Example:"
    echo "  $0 owner/repo"
    echo "  $0 https://github.com/owner/repo.git"
    echo "  $0 /path/to/local/dir"
    exit 1
fi

INPUT="$1"

# Normalize input to a URL or path for git clone
if [[ "$INPUT" =~ ^[a-zA-Z0-9_.-]+/[a-zA-Z0-9_.-]+$ ]]; then
    # owner/repo format
    REPO_URL="https://github.com/$INPUT.git"
elif [[ "$INPUT" =~ ^https?:// ]] || [[ "$INPUT" =~ ^git@ ]] || [[ "$INPUT" =~ ^ssh:// ]] || [[ "$INPUT" =~ ^file:// ]]; then
    # Standard URLs
    REPO_URL="$INPUT"
else
    # Treat as local path
    REPO_URL="$(realpath "$INPUT" 2>/dev/null || echo "$INPUT")"
fi

# Create a temporary directory
TEMP_DIR=$(mktemp -d)

# Cleanup on exit
trap 'rm -rf "$TEMP_DIR"' EXIT

echo "Cloning $REPO_URL..." >&2

# Shallow clone into temp directory
if ! git clone --depth 1 -- "$REPO_URL" "$TEMP_DIR" >&2 2>/dev/null; then
    echo "Failed to clone $REPO_URL" >&2
    exit 1
fi

# Switch to the directory
cd "$TEMP_DIR"

# File discovery and streaming
find . -type f \
    -not -path '*/\.git/*' \
    -not -path '*/node_modules/*' \
    -not -path '*/\.*' \
    -not -name '*.lock' \
    -not -name '*lock.json' \
    -not -name '*.png' \
    -not -name '*.jpg' \
    -not -name '*.jpeg' \
    -not -name '*.gif' \
    -not -name '*.ico' \
    -not -name '*.svg' \
    -not -name '*.pdf' \
    -not -name '*.mp4' \
    -not -name '*.webm' \
    -not -name '*.woff' \
    -not -name '*.woff2' \
    -not -name '*.ttf' \
    -not -name '*.eot' \
    -not -name '*.mp3' \
    -not -name '*.wav' \
    -not -name '*.ogg' \
    -not -name '*.flac' \
    -not -name '*.avi' \
    -not -name '*.mov' \
    -not -name '*.mkv' \
    -not -name '*.zip' \
    -not -name '*.tar' \
    -not -name '*.gz' \
    -not -name '*.rar' \
    -not -name '*.7z' \
    -not -name '*.bin' \
    -not -name '*.exe' \
    -not -name '*.dll' \
    -not -name '*.so' \
    -not -name '*.dylib' \
    -not -name '*.class' \
    -not -name '*.jar' \
    -not -name '*.war' \
    -not -name '*.ear' \
    -print0 | while IFS= read -r -d $'\0' FILE; do

    # Efficiently check if file is text and not empty
    if grep -qI . "$FILE" 2>/dev/null; then
        echo "~~~~ $FILE"
        cat "$FILE"
        echo "" # Add a newline after each file for readability
    fi
done

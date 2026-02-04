#!/bin/bash
set -e

REPO_URL=$1
TARGET_DIR=${2:-$HOME/.openclaw/workspace/memory/repos}

if [ -z "$REPO_URL" ]; then
  echo "Usage: $0 <repo_url> [target_dir]"
  exit 1
fi

REPO_NAME=$(basename "$REPO_URL" .git)
# Handle owner/repo format if just owner/repo is passed
# Skip if it looks like a local path (starts with / or .)
if [[ "$REPO_URL" != http* && "$REPO_URL" != /* && "$REPO_URL" != .* ]]; then
    # assume github.com
    REPO_URL="https://github.com/$REPO_URL"
    # re-calculate REPO_NAME in case it was owner/repo
    REPO_NAME=$(basename "$REPO_URL" .git)
fi

# Extract owner for filename if possible, otherwise just use repo name
# If input is https://github.com/owner/repo, then we want owner-repo
if [[ "$REPO_URL" =~ github.com[:/]([^/]+)/([^/]+) ]]; then
    OWNER=${BASH_REMATCH[1]}
    REPO=${BASH_REMATCH[2]%.git}
    FILENAME="${OWNER}-${REPO}.md"
else
    FILENAME="${REPO_NAME}.md"
fi

TEMP_DIR=$(mktemp -d)
trap "rm -rf $TEMP_DIR" EXIT

echo "Cloning $REPO_URL to $TEMP_DIR..."
git clone --depth 1 "$REPO_URL" "$TEMP_DIR"

mkdir -p "$TARGET_DIR"
OUTPUT_FILE="$TARGET_DIR/$FILENAME"

echo "# Repository: $REPO_URL" > "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"

echo "Ingesting files..."

find "$TEMP_DIR" -type f \
    -not -path '*/.git/*' \
    -not -path '*/node_modules/*' \
    -not -path '*/dist/*' \
    -not -path '*/build/*' \
    -not -path '*/test/*' \
    -not -name 'package-lock.json' \
    -not -name 'pnpm-lock.yaml' \
    -not -name 'yarn.lock' \
    -not -name '*.png' \
    -not -name '*.jpg' \
    -not -name '*.jpeg' \
    -not -name '*.gif' \
    -not -name '*.ico' \
    -not -name '*.svg' \
    -not -name '*.woff' \
    -not -name '*.woff2' \
    -not -name '*.ttf' \
    -not -name '*.eot' \
    -not -name '*.mp4' \
    -not -name '*.webm' \
    -not -name '*.mp3' \
    -not -name '*.wav' \
    -not -name '*.zip' \
    -not -name '*.tar.gz' \
    -not -name '*.exe' \
    -not -name '*.dll' \
    -not -name '*.so' \
    -not -name '*.dylib' \
    -not -name '*.bin' \
    -not -name '.DS_Store' \
    | sort | while read -r FILE; do

    REL_PATH=${FILE#$TEMP_DIR/}
    EXT="${FILE##*.}"

    # Simple binary check using grep
    if grep -qI . "$FILE"; then
        echo "## File: $REL_PATH" >> "$OUTPUT_FILE"
        echo "" >> "$OUTPUT_FILE"
        echo "\`\`\`$EXT" >> "$OUTPUT_FILE"
        cat "$FILE" >> "$OUTPUT_FILE"
        echo "" >> "$OUTPUT_FILE"
        echo "\`\`\`" >> "$OUTPUT_FILE"
        echo "" >> "$OUTPUT_FILE"
    else
        echo "Skipping binary file: $REL_PATH"
    fi
done

echo "Repository ingested to $OUTPUT_FILE"

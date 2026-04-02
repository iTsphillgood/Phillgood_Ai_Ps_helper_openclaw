#!/usr/bin/env bash

set -euo pipefail

TARGET="${1:-}"
OUTPUT_FILE="${2:-knowledge.md}"

if [[ -z "$TARGET" ]]; then
  echo "Usage: $0 <target> [output_file]"
  echo "  <target>: A local directory or a Git repository URL (e.g., https://github.com/user/repo)"
  exit 1
fi

TMP_DIR=""

# Check if target is a URL
if [[ "$TARGET" =~ ^https?:// ]] || [[ "$TARGET" =~ ^git@ ]]; then
  echo "Cloning remote repository: $TARGET"
  TMP_DIR=$(mktemp -d)
  # Cleanup trap
  trap 'rm -rf "$TMP_DIR"' EXIT
  git clone --depth 1 "$TARGET" "$TMP_DIR"
  TARGET_DIR="$TMP_DIR"
elif [[ "$TARGET" =~ ^file:// ]]; then
  # Strip file:// prefix
  TARGET_DIR="${TARGET#file://}"
else
  TARGET_DIR="$TARGET"
fi

# Ensure TARGET_DIR is an absolute path if it is relative
if [[ "$TARGET_DIR" != /* ]]; then
  TARGET_DIR="$PWD/$TARGET_DIR"
fi

if [[ ! -d "$TARGET_DIR" ]]; then
  echo "Error: Target directory does not exist: $TARGET_DIR"
  exit 1
fi

# Ensure OUTPUT_FILE is an absolute path if it is relative
if [[ "$OUTPUT_FILE" != /* ]]; then
  OUTPUT_FILE="$PWD/$OUTPUT_FILE"
fi


echo "Ingesting repository at: $TARGET_DIR"
echo "Output file: $OUTPUT_FILE"

# Initialize output file
echo "# Codebase Knowledge" > "$OUTPUT_FILE"
echo "" >> "$OUTPUT_FILE"

# Find files, exclude .git, and iterate
(
  cd "$TARGET_DIR" || exit 1
  find . -type f -not -path "*/\.git/*" | while read -r file; do
    # Strip leading ./
    rel_path="${file#./}"

    # Check if binary using grep -I
    if grep -qI "" "$file" 2>/dev/null; then
        echo "## File: $rel_path" >> "$OUTPUT_FILE"
        echo '```' >> "$OUTPUT_FILE"
        cat "$file" >> "$OUTPUT_FILE"
        echo '```' >> "$OUTPUT_FILE"
        echo "" >> "$OUTPUT_FILE"
    else
        echo "Skipping binary file: $rel_path"
    fi
  done
)

echo "Done! Knowledge saved to $OUTPUT_FILE"

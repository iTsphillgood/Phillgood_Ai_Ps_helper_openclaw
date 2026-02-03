---
name: github-knowledge
description: "Clone and read GitHub repositories to use them as knowledge sources."
metadata:
  {
    "openclaw": { "emoji": "🧠", "requires": { "bins": ["git", "grep", "find"] } },
  }
---

# GitHub Knowledge

This skill allows you to use any public GitHub repository as a knowledge source.

## Usage

1.  **Clone the repository** to a temporary directory.
2.  **Explore the file structure** using `find` or `ls -R`.
3.  **Read relevant files** using `cat` or `grep` to answer questions.

### Clone a Repository

```bash
# Create a temp dir
REPO_DIR=$(mktemp -d)

# Clone the repo (shallow clone for speed)
git clone --depth 1 https://github.com/owner/repo.git $REPO_DIR

# List files to understand structure
find $REPO_DIR -maxdepth 3 -not -path '*/.*'
```

### Search and Read

```bash
# Search for keywords
grep -r "search term" $REPO_DIR

# Read a specific file
cat $REPO_DIR/path/to/file
```

### Clean Up

Always remove the temporary directory when done:

```bash
rm -rf $REPO_DIR
```

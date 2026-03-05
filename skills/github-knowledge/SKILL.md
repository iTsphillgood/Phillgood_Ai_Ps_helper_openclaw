---
name: github-knowledge
description: "Ingest a GitHub repository or local directory into a single text stream for reading codebase context locally."
metadata:
  {
    "openclaw":
      {
        "emoji": "📚",
        "requires": { "bins": ["git", "find", "grep"] },
      },
  }
---

# GitHub Knowledge Skill

This skill lets you read an entire GitHub repository (or local folder) as plain text. This is extremely useful for reading a codebase into your context using local tools, saving tokens compared to fetching via browser tools. It is also completely local and cost-free.

## Usage

Use the included script `ingest.sh` to stream repository contents to stdout.

```bash
# Clone and read a public repo (shorthand)
./workspace/skills/github-knowledge/scripts/ingest.sh owner/repo

# Clone and read a public repo (full URL)
./workspace/skills/github-knowledge/scripts/ingest.sh https://github.com/owner/repo.git

# Read a local directory
./workspace/skills/github-knowledge/scripts/ingest.sh /path/to/local/dir
```

### Advanced Usage

You can save the output to a file and grep through it, or stream it directly.

```bash
# Save to a file for later reading
./workspace/skills/github-knowledge/scripts/ingest.sh owner/repo > repo_dump.txt

# Grep for something specific
./workspace/skills/github-knowledge/scripts/ingest.sh owner/repo | grep -C 5 "function initialize"
```

## How it works

The script clones the repo to a temporary directory (if it's a remote URL) with depth=1, then streams every non-binary text file. It ignores common binary extensions, lockfiles, and directories like `node_modules`, `.git`, `dist`, etc. The content is delimited by `~~~~` markers to distinguish it from markdown code blocks in normal output.

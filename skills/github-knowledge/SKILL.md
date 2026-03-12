---
name: github-knowledge
description: "Ingests files from a GitHub repository or local directory and streams the content of text files to stdout using `~~~~` as a delimiter. It performs a shallow clone of a repository into a temporary directory if a URL or `owner/repo` shorthand is provided, excluding binaries, lockfiles, and non-essential directories."
metadata:
  {
    "openclaw":
      {
        "emoji": "📚",
        "requires": { "bins": ["git", "grep", "find", "cat"] },
      },
  }
---

# GitHub Knowledge Skill

This skill provides a script to ingest and read the content of text files from a GitHub repository or a local directory.

## Usage

```bash
# Ingest from owner/repo shorthand
bash skills/github-knowledge/scripts/ingest.sh owner/repo

# Ingest from HTTPS URL
bash skills/github-knowledge/scripts/ingest.sh https://github.com/owner/repo.git

# Ingest from a local directory
bash skills/github-knowledge/scripts/ingest.sh /path/to/local/dir
```

---
name: github-knowledge
description: "Read GitHub repositories as knowledge by cloning and extracting text content."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git"] },
        "install":
          [
            {
              "id": "git",
              "kind": "apt",
              "package": "git",
              "bins": ["git"],
              "label": "Install git",
            },
          ],
      },
  }
---

# GitHub Knowledge Skill

This skill allows you to read the contents of a GitHub repository as a single text stream, useful for ingesting codebases into context.

## Read Repository

Clone and read a repository (shallow clone). The script outputs file paths and content separated by `~~~~` delimiters.

Usage:
```bash
skills/github-knowledge/scripts/ingest.sh <owner/repo or url>
```

Example:
```bash
skills/github-knowledge/scripts/ingest.sh openclaw/openclaw
```

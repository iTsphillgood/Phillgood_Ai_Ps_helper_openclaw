---
name: github-knowledge
description: "Ingests a GitHub repository to use as knowledge context."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git"] },
      },
  }
---

# GitHub Knowledge Skill

Ingests a GitHub repository to use as knowledge context.

## Usage

Run the ingest script to clone a repository and stream its contents to standard output, formatted for AI context ingestion. The script handles `owner/repo` shorthand, HTTPS URLs, and SSH URLs.

```bash
./scripts/ingest.sh <repository-url-or-shorthand>
```

Example:
```bash
./scripts/ingest.sh torvalds/linux
```
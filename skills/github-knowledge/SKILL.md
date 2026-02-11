---
name: github-knowledge
description: "Ingest a GitHub repository as knowledge/context. Clones the repo and consolidates text files into a single markdown file for reference."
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

Ingest a GitHub repository to use as knowledge context.

## Usage

Ingest a repository by owner/repo:

```bash
./ingest.sh owner/repo
```

Or by full URL:

```bash
./ingest.sh https://github.com/owner/repo
```

The content will be saved to `memory/repos/owner/repo/content.md`.

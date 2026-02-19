---
name: github-knowledge
description: Read GitHub repositories as knowledge. Ingests a repository into a single markdown file for easy reading.
metadata:
  {
    "openclaw":
      {
        "emoji": "📚",
        "requires": { "bins": ["git"] },
      },
  }
---

# GitHub Knowledge

Ingest GitHub repositories to read them as knowledge.

## Usage

```bash
# Ingest a repository
./skills/github-knowledge/ingest.sh owner/repo

# Read the ingested content
cat memory/repos/owner/repo/content.md
```

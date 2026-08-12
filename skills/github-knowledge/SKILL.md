---
name: github-knowledge
description: "Ingest a GitHub repository as knowledge. Clones the repo and consolidates code and text into a markdown file for the agent to read."
metadata:
  {
    "openclaw":
      {
        "emoji": "📚",
        "requires": { "bins": ["git", "find", "cat", "grep"] },
        "install": [],
      },
  }
---

# GitHub Knowledge Ingestion

Ingest a GitHub repository to answer questions about it.

## Ingest Repository

```bash
skills/github-knowledge/ingest.sh owner/repo
```

This will clone `https://github.com/owner/repo` (depth 1) into `memory/repos/owner/repo` and create a `content.md` file with the consolidated content. The output file path will be printed upon completion.

Read the consolidated content:

```bash
cat memory/repos/owner/repo/content.md
```

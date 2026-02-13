---
name: github-knowledge
description: "Ingest a GitHub repository as knowledge. This skill clones the repository, consolidates relevant text files into a single markdown file, and stores it in memory for the agent to read."
metadata:
  {
    "openclaw":
      {
        "emoji": "📚",
        "requires": { "bins": ["git"] },
      },
  }
---

# GitHub Knowledge Skill

This skill allows you to ingest the content of a GitHub repository to learn from it.

## Usage

To ingest a repository:

```bash
skills/github-knowledge/ingest.sh https://github.com/owner/repo
```

This will clone the repository, process its text files, and save the result to `memory/repos/owner/repo/content.md`.

The ingested content is automatically available for the agent to read.

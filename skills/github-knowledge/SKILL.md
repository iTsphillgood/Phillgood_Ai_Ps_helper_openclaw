---
name: github-knowledge
description: "Ingest GitHub repositories as knowledge. Clones a repo, removes git history, and consolidates text files into a single markdown file for reading."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git", "find", "cat"] },
      },
  }
---

# GitHub Knowledge Skill

Ingest a repository to learn from it.

```bash
./ingest.sh https://github.com/owner/repo
```

This will create `memory/repos/owner/repo/content.md`.

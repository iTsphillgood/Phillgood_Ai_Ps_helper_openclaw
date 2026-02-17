---
name: github-knowledge
description: "Ingest GitHub repositories as text for knowledge context. Uses `ingest.sh` to shallow clone and consolidate text files."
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

Ingests a GitHub repository and converts it into a single markdown file for context.

## Usage

```bash
skills/github-knowledge/ingest.sh owner/repo
```

This will:
1.  Shallow clone `https://github.com/owner/repo` to `memory/repos/owner/repo`.
2.  Find all text files (excluding binary, hidden, `node_modules`, `dist`, `vendor`, etc.).
3.  Consolidate them into `memory/repos/owner/repo/content.md` with file paths and delimiters.

You can then read `memory/repos/owner/repo/content.md` to get the full context of the repository.

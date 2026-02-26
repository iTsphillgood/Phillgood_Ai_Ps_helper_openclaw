---
name: github-knowledge
description: "Ingest a GitHub repository as knowledge/context by reading its text files."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git"] },
      },
  }
---

# GitHub Knowledge

Ingest a GitHub repository (public or private if you have access) to understand its codebase.

## Ingest

Clone and read a repository:

```bash
skills/github-knowledge/scripts/ingest.sh owner/repo
```

You can also use a full URL:

```bash
skills/github-knowledge/scripts/ingest.sh https://github.com/owner/repo
```

Or a local path:

```bash
skills/github-knowledge/scripts/ingest.sh /path/to/local/repo
```

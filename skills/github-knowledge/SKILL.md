---
name: github-knowledge
description: Read GitHub repositories as context/knowledge.
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git"] },
        "install":
          [
            {
              "id": "apt",
              "kind": "apt",
              "package": "git",
              "bins": ["git"],
              "label": "Install Git (apt)",
            },
            {
              "id": "brew",
              "kind": "brew",
              "formula": "git",
              "bins": ["git"],
              "label": "Install Git (brew)",
            },
          ],
      },
  }
---

# GitHub Knowledge

Read GitHub repositories as knowledge context.

## Ingest Repository

Ingest a repository as text content. This is useful for providing context to an LLM.

```bash
skills/github-knowledge/scripts/ingest.sh owner/repo
```

or with full URL:

```bash
skills/github-knowledge/scripts/ingest.sh https://github.com/owner/repo.git
```

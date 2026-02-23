---
name: github-knowledge
description: "Ingest GitHub repositories as knowledge base. Reads files from a repository to use as context."
metadata:
  {
    "openclaw":
      {
        "emoji": "📚",
        "requires": { "bins": ["git"] },
        "install":
          [
            {
              "id": "git",
              "kind": "manual",
              "label": "Install Git (system)",
            }
          ],
      },
  }
---

# GitHub Knowledge

Ingest a repository to use as context.

```bash
skills/github-knowledge/scripts/ingest.sh owner/repo
```

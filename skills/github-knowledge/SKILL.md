---
name: github-knowledge
description: "Ingests a GitHub repository as knowledge. Downloads the repository and consolidates its content into a single Markdown file for the agent to read."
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

Ingests a GitHub repository into the agent's memory.

## Ingest Repository

Downloads a repository and prepares it for reading.

```bash
skills/github-knowledge/ingest.sh <owner/repo>
```

Example:

```bash
skills/github-knowledge/ingest.sh openclaw/openclaw
```

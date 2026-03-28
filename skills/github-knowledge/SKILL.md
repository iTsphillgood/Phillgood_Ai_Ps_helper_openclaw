---
name: github-knowledge
description: "Ingest content from a local directory or remote Git repository to serve as a knowledge base. It streams non-binary repository file contents using `~~~~` as a delimiter to avoid conflicts with markdown formatting."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git"] },
        "command": "./ingest.sh {{target}}"
      }
  }
---

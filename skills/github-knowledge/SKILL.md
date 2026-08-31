---
name: github-knowledge
description: "Reads a GitHub repository (local or remote) as context. Useful for understanding source code directly."
metadata:
  {
    "openclaw":
      {
        "emoji": "📚",
        "requires": { "bins": ["git", "grep", "find"] }
      },
  }
---

# GitHub Knowledge Skill

This skill reads files from a GitHub repository to give you context about the code.

## Usage

```bash
# Ingest local dir or remote git repo
./skills/github-knowledge/ingest.sh <target_url_or_path>
```

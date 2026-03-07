---
name: github-knowledge
description: "Ingest a GitHub repository's text files for knowledge retrieval."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git", "grep", "find"] },
      },
  }
---

# GitHub Knowledge Skill

Use the `ingest.sh` script to clone a repository and stream text file contents for knowledge retrieval.

## Usage

Provide the repository URL or path:

```bash
./scripts/ingest.sh owner/repo
```

You can also use HTTPS, SSH, file URLs, or local paths.

```bash
./scripts/ingest.sh https://github.com/owner/repo.git
```

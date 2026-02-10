---
name: github-knowledge
description: "Ingest GitHub repositories as knowledge. Use `ingest.sh <repo-url>` to clone and process a repository into markdown."
metadata:
  {
    "openclaw":
      {
        "emoji": "📚",
        "requires": { "bins": ["git"] },
        "install":
          [
            {
              "id": "brew",
              "kind": "brew",
              "formula": "git",
              "bins": ["git"],
              "label": "Install Git (brew)",
            },
            {
              "id": "apt",
              "kind": "apt",
              "package": "git",
              "bins": ["git"],
              "label": "Install Git (apt)",
            },
          ],
      },
  }
---

# GitHub Knowledge Skill

Ingest a GitHub repository to use as knowledge/context.

## Usage

```bash
./ingest.sh owner/repo
# or
./ingest.sh https://github.com/owner/repo
```

This will:

1. Clone the repository (shallow clone).
2. Filter out binary files and `.git`.
3. Combine all text files into `memory/repos/owner/repo/content.md`.

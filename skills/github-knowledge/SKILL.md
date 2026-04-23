---
name: github-knowledge
description: "Use repomix to convert local directories or remote Git repositories into a single unified Markdown file for local, offline models to read."
metadata:
  {
    "openclaw":
      {
        "emoji": "📚",
        "requires": { "bins": ["npx"] },
        "install":
          [
            {
              "id": "npm",
              "kind": "npm",
              "package": "repomix",
              "version": "1.13.1",
              "bins": ["npx"],
              "label": "Install repomix (npm)",
            },
          ],
      },
  }
---

# GitHub Knowledge Skill

Use the `repomix` tool to convert local directories or remote Git repositories into a single unified Markdown file.

## Common Commands

```bash
# Convert a remote repository
npx repomix --remote owner/repo

# Convert a local directory
npx repomix --include "src/**/*.ts"
```

---
name: github-knowledge
description: Read remote or local Git repositories as a single unified Markdown file for knowledge retrieval.
metadata:
  {
    "openclaw": {
      "emoji": "📚",
      "install": [
        {
          "id": "npm",
          "kind": "npm",
          "package": "repomix@1.13.1",
          "label": "Install repomix (npm)"
        }
      ]
    }
  }
---

# GitHub Knowledge Skill

Use `repomix` to convert local directories or remote Git repositories into a single unified Markdown file.

## Common Commands

```bash
npx --yes repomix@1.13.1 --remote "https://github.com/owner/repo" --out repo-context.md
```

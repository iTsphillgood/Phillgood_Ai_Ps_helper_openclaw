---
name: github-knowledge
description: "Convert local directories or remote Git repositories into a single unified Markdown file using repomix. This allows local, offline models to autonomously read and reason over entire codebase contexts."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["repomix"] },
        "install":
          [
            {
              "id": "npm",
              "kind": "npm",
              "package": "repomix@1.13.1",
              "bins": ["repomix"],
              "label": "Install repomix (npm)",
            }
          ],
      },
  }
---

# GitHub Knowledge Skill

Use the `repomix` CLI to convert local directories or remote Git repositories into a single unified Markdown file. This allows local, offline models to autonomously read and reason over entire codebase contexts.

## When to Use

✅ **USE this skill when:**
- You need to read an entire codebase from a GitHub repository.
- You want to retrieve context from a directory for offline reasoning.

## Common Commands

### Process a Remote Repository
```bash
npx repomix@1.13.1 --remote owner/repo
```

### Process a Local Directory
```bash
npx repomix@1.13.1 .
```

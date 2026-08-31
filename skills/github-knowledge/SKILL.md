---
name: github-knowledge
description: Read GitHub as knowledge to summarize remote git repositories or local directories into a single markdown file using repomix. Use when: you need to deeply understand the entire context of a repository or workspace, locally or remotely.
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "install":
          [
            {
              "id": "npm",
              "kind": "npm",
              "package": "repomix",
              "bins": ["repomix"],
              "label": "Install Repomix via npm",
            },
          ],
      },
  }
---

# GitHub Knowledge Skill

Use `npx repomix` to convert a whole Git repository into a unified markdown string that agents can easily ingest as knowledge.

## When to Use

✅ **USE this skill when:**

- Need to ingest an entire remote GitHub repository
- Need to read a specific sub-directory within a repository

## Common Commands

```bash
# Ingest local directory
npx --yes repomix@0.2.20 . --output repomix-output.md

# Ingest remote repository
npx --yes repomix@0.2.20 --remote owner/repo --output repomix-output.md
```

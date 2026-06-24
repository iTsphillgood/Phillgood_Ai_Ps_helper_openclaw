---
name: github-knowledge
description: "Convert local directories or remote Git repositories into a single unified Markdown file using repomix. This allows local, offline models like Ollama to autonomously read and reason over entire codebase contexts."
metadata:
  {
    "openclaw":
      { "emoji": "🧠", "requires": { "bins": ["npx"] }, "install": { "npm": ["repomix@1.13.1"] } },
  }
---

# GitHub Knowledge Skill

Uses `npx repomix` to convert local directories or remote Git repositories into a single unified Markdown file. This allows local, offline models like Ollama to autonomously read and reason over entire codebase contexts without cost or cheaper tokens.

## When to Use

✅ **USE this skill when:**

- Reading an entire repository as context
- Converting a remote GitHub repository into a single Markdown file
- Converting a local directory into a single Markdown file

## Common Commands

```bash
# Convert a remote repository to Markdown
npx --yes repomix@1.13.1 --remote https://github.com/owner/repo

# Convert a local directory to Markdown
npx --yes repomix@1.13.1 .
```

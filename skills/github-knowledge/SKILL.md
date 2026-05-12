---
name: github-knowledge
description: "Use npx repomix to convert local directories or remote Git repositories into a single unified Markdown file for offline reading."
metadata:
  { "openclaw": { "requires": { "bins": ["npx"] }, "install": { "npm": ["repomix@1.13.1"] } } }
---

# GitHub Knowledge Skill

Use `npx repomix` to convert local directories or remote Git repositories into a single unified Markdown file. This allows local, offline models to autonomously read and reason over entire codebase contexts.

## Setup

Dependencies are automatically installed via `npm`. Ensure you have `npx` available.

## Usage

You can use the `npx --yes repomix@1.13.1` command to run Repomix.

### Example: Remote repository

```bash
npx --yes repomix@1.13.1 --remote "openclaw/openclaw"
```

### Example: Local directory

```bash
npx --yes repomix@1.13.1 --directory "./src"
```

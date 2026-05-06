---
name: github-knowledge
description: Pack repository contents into a single markdown file for offline/local LLM consumption.
metadata:
  {
    "openclaw":
      { "emoji": "🧠", "requires": { "bins": ["npx"] }, "install": { "npm": ["repomix@1.13.1"] } },
  }
---

# GitHub Knowledge

Use `repomix` to pack repository contents into a single markdown file for local consumption.

## Quick start

```bash
npx --yes repomix@1.13.1 /path/to/repo --output repo-context.md
```

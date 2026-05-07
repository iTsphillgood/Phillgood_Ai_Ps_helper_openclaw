---
name: github-knowledge
description: Read GitHub repositories or local directories as knowledge by converting them into a single unified Markdown file.
metadata:
  {
    "openclaw":
      { "emoji": "🐙", "requires": { "bins": ["npx"] }, "install": { "npm": ["repomix@1.13.1"] } },
  }
---

# github-knowledge

Use this skill to convert a GitHub repository or a local directory into a single unified Markdown file for context.

## Quick start

```bash
npx --yes repomix@1.13.1 --remote https://github.com/user/repo
```

Or for a local directory:

```bash
npx --yes repomix@1.13.1 .
```

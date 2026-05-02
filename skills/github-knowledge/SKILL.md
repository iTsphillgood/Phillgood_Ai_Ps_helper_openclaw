---
name: github-knowledge
description: Read GitHub repository as a unified Markdown context file using repomix for knowledge retrieval
metadata:
  { "openclaw": { "requires": { "bins": ["npx"] }, "install": { "npm": ["repomix@1.13.1"] } } }
---

# github-knowledge

This skill uses `repomix` to bundle a local directory or remote Git repository into a single Markdown file, allowing local and autonomous applications to run context over it cheaply and effectively.

## Usage

Use this skill whenever you need to learn about a codebase or use it as context.

```bash
npx --yes repomix@1.13.1 --remote <repository-url>
```

You can then read the generated `repomix-output.txt` file (or specify a different output path).

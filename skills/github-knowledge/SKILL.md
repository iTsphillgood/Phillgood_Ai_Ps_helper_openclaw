---
name: github-knowledge
description: Read GitHub repositories as a single unified Markdown file for AI models to understand entire codebases offline and at low cost.
metadata: { "openclaw": { "emoji": "📚", "requires": { "bins": ["npx"] } } }
---

# GitHub Knowledge Skill

Uses `repomix` to convert local directories or remote Git repositories into a single unified Markdown file. This allows local, offline models like Ollama to autonomously read and reason over entire codebase contexts.

## Usage

```bash
# Read a remote repository
npx --yes repomix@1.13.1 --remote https://github.com/user/repo --style markdown --stdout > repo-knowledge.md

# Read a local directory
npx --yes repomix@1.13.1 ./my-local-dir --style markdown --stdout > local-knowledge.md
```

## Options

- `--remote <url>`: Read a remote repository
- `--style markdown`: Output as a single Markdown file
- `--stdout`: Write to standard output
- `--ignore <patterns>`: Ignore specific files or directories
- `--include <patterns>`: Include only specific files or directories

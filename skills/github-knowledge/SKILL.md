---
name: github-knowledge
description: Reads GitHub as knowledge by converting directories or remote Git repositories into a single unified Markdown file using repomix.
metadata:
  { "openclaw": { "requires": { "bins": ["npx"] }, "install": { "npm": ["repomix@1.13.1"] } } }
---

# GitHub Knowledge Skill

Use `npx --yes repomix@1.13.1` to convert local directories or remote Git repositories into a single unified Markdown file. This allows local, offline models to autonomously read and reason over entire codebase contexts.

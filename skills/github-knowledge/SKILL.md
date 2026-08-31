---
name: github-knowledge
description: "Convert local directories or remote Git repositories into a single unified Markdown file using repomix. This allows local, offline models like Ollama to autonomously read and reason over entire codebase contexts."
metadata: { "openclaw": { "requires": { "bins": ["npx"] }, "install": { "npm": ["repomix@1.13.1"] } } }
---

# GitHub Knowledge

Use `npx --yes repomix@1.13.1 <repository-url-or-path>` to convert codebases into Markdown.

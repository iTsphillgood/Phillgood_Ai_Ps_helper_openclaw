---
name: github-knowledge
description: Converts local directories or remote Git repositories into a single unified Markdown file. This allows local, offline models like Ollama to autonomously read and reason over entire codebase contexts.
metadata: { "openclaw": { "emoji": "🧠" } }
---

# GitHub Knowledge

Use `github-knowledge` to aggregate the contents of a local directory or remote Git repository into a single unified Markdown document. This is extremely useful for providing large chunks of context to local AI models like Ollama, allowing them to read and reason about whole repositories without making external API calls.

## Usage

```bash
# Provide context from a remote repository
node skills/github-knowledge/scripts/github-knowledge.cjs https://github.com/user/repo

# Provide context from a local directory
node skills/github-knowledge/scripts/github-knowledge.cjs /path/to/local/repo

# Output to a file
node skills/github-knowledge/scripts/github-knowledge.cjs /path/to/local/repo > repo_context.md
```

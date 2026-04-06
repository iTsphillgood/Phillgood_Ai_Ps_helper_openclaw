---
name: github-knowledge
description: "Converts local directories or remote Git repositories into a single unified Markdown file. This allows local, offline models like Ollama to autonomously read and reason over entire codebase contexts."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git"] },
      },
  }
---

# GitHub Knowledge Skill

This skill converts a local directory or remote Git repository into a unified Markdown file, making it easy for AI models to ingest and understand the entire codebase context.

## Usage

You can use the `github-knowledge` script to process a repository.

### Example

```bash
# Convert a local directory to a markdown file
github-knowledge /path/to/repo > output.md

# Convert a remote Git repository to a markdown file
github-knowledge https://github.com/user/repo > output.md
```

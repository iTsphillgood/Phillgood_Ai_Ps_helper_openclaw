---
name: github-knowledge
description: "Ingests local directories or remote Git repositories into a single unified Markdown file. Useful for providing complete codebase context to LLMs, especially local/offline models like Ollama, for autonomous code reasoning. Filters out binary files automatically. Supports reading from local paths (e.g., ./src) or cloning remote repos (e.g., https://github.com/user/repo)."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git", "grep", "find"] },
        "install":
          [
          ],
      },
  }
---

# GitHub Knowledge Skill

Use this skill to convert entire repositories or directories into a single Markdown document, making it easy to pass codebase context to local models (like Ollama).

## Scripts

### ingest.sh

Ingests a target path or Git URL into a Markdown file.

```bash
#!/usr/bin/env bash
# Usage: ./ingest.sh <target> [output_file]
# <target> can be a local directory or a Git URL.
```

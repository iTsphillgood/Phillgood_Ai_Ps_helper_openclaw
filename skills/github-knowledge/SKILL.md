---
name: github-knowledge
description: Ingest and consolidate GitHub repositories into Markdown for autonomous learning.
metadata:
  openclaw:
    emoji: 🧠
    requires:
      bins: ["git", "find"]
---

# GitHub Knowledge

Use this skill to autonomously ingest GitHub repositories and convert them into a single consolidated Markdown file for easy reading and analysis.

## Usage

To ingest a repository:

```bash
skills/github-knowledge/ingest.sh https://github.com/owner/repo
```

This will clone the repository and create a consolidated markdown file in `~/.openclaw/workspace/memory/repos/owner__repo.md` (or your configured `OPENCLAW_WORKSPACE_DIR` if set).

## Features

- **Autonomous Learning**: Run this to "read" a repository before working on it.
- **Consolidation**: Combines code into a single file for easy context injection.
- **Local & Cost Effective**: Perfect for local models (Ollama) as it allows efficient retrieval without network dependency.

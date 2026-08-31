---
name: github-knowledge
description: "Ingests entire GitHub repositories or local folders as knowledge context for the AI. Use when you need deep context across an entire codebase or repository to answer questions or debug issues."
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

Use this skill to read and ingest entire repositories (either remote via Git URL or local directory paths) into the AI's context.

## Setup

Provides an `ingest.sh` script to load repository code.

## Usage

```bash
# Ingest a remote repository
./skills/github-knowledge/ingest.sh https://github.com/owner/repo.git

# Ingest a local folder
./skills/github-knowledge/ingest.sh /path/to/local/folder
```

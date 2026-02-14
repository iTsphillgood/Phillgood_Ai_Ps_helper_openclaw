---
name: github-knowledge
description: Ingest a GitHub repository as a markdown file for knowledge retrieval.
metadata:
  {
    "openclaw":
      {
        "emoji": "📚",
        "requires": { "bins": ["git"] },
      },
  }
---

# GitHub Knowledge Skill

Use this skill to create a local knowledge base from a GitHub repository. This is useful when you need to understand a codebase, answer questions about it, or perform tasks that require reading multiple files.

## Usage

Ingest a repository:

```bash
skills/github-knowledge/ingest.sh owner/repo
# or
skills/github-knowledge/ingest.sh https://github.com/owner/repo
```

This will create a consolidated markdown file at `memory/repos/owner/repo/content.md`.

## Example

```bash
skills/github-knowledge/ingest.sh openclaw/openclaw
# wait for completion
cat memory/repos/openclaw/openclaw/content.md | head -n 20
```

## How it works

1.  Clones the repository (depth 1) to a temporary directory.
2.  Filters out binary files, lockfiles, and other noise.
3.  Concatenates all text files into a single `content.md`.
4.  Deletes the source files to save space.

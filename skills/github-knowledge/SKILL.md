---
name: github-knowledge
description: Read and digest entire GitHub repositories as a knowledge base.
metadata:
  {
    "openclaw": { "emoji": "🧠", "requires": { "bins": ["git"] } },
  }
---

# GitHub Knowledge

Ingest GitHub repositories to use as context for answering questions or writing code.

## Ingesting a Repository

To read a repository, use the `ingest.sh` script. It clones the repo into your memory and consolidates text files into a single markdown file.

```bash
# Ingest main branch
skills/github-knowledge/ingest.sh https://github.com/owner/repo

# Ingest specific branch
skills/github-knowledge/ingest.sh https://github.com/owner/repo branch-name
```

## Reading Ingested Content

The script outputs the path to the ingested content (e.g., `.../memory/repos/owner/repo/content.md`).
You can then read this file using `cat` or `grep` to answer questions.

```bash
# Example: Read the whole thing (if small)
cat ~/.openclaw/workspace/memory/repos/owner/repo/content.md

# Example: Search for a keyword
grep -C 5 "keyword" ~/.openclaw/workspace/memory/repos/owner/repo/content.md
```

## Autonomous Learning

When asked to "learn" a repo or "read GitHub", use this skill.

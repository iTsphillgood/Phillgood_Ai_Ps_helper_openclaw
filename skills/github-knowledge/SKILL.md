---
name: github-knowledge
description: Ingests a GitHub repository as knowledge by cloning it and streaming its text files.
metadata:
  openclaw:
    emoji: 🧠
    requires:
      bins:
        - git
    commands:
      - name: ingest
        description: Ingests a GitHub repository or local directory.
        usage: ingest <repo-url | owner/repo | local-dir>
        script: scripts/ingest.sh
---

# GitHub Knowledge Skill

Provides the ability to ingest an entire GitHub repository (or local directory) and stream its text file contents.

## Usage

```bash
ingest owner/repo
```

Or a full URL:

```bash
ingest https://github.com/owner/repo.git
```

Or a local directory:

```bash
ingest /path/to/local/dir
```

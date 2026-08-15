---
name: github-knowledge
description: "Ingests and streams repository contents (both local paths and remote git URLs) for use as knowledge context, securely cloning and filtering out binaries. Use when you need to read an entire repository to answer questions or analyze its code."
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

Reads a GitHub repository (remote or local) and streams all of its text-based files. It automatically handles cloning to a temporary directory for remote URLs and correctly resolves absolute paths for local `file://` URIs.

## When to Use

✅ **USE this skill when:**

- You need to ingest an entire repository for context.
- A user asks to read a repository's code.

## How to Use

Provide the target repository as an argument. The output is streamed with `~~~~` delimiters.

### Remote repository

```bash
skills/github-knowledge/ingest.sh "https://github.com/owner/repo.git"
```

```bash
skills/github-knowledge/ingest.sh "git@github.com:owner/repo.git"
```

### Local repository

```bash
skills/github-knowledge/ingest.sh "/path/to/local/repo"
```

```bash
skills/github-knowledge/ingest.sh "file:///path/to/local/repo"
```

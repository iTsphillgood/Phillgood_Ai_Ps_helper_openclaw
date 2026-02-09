---
name: github-knowledge
description: "Ingest GitHub repositories as knowledge. Use this when you need to read a codebase or library documentation from GitHub to answer questions or write code using it."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git"] },
      },
  }
---

# GitHub Knowledge

Ingest GitHub repositories into your memory. This skill clones a repository and consolidates its content into a Markdown file so you can read it.

## Ingest a Repository

To ingest a repository, run the `ingest.sh` script with the repository URL. Since skills are synced to your workspace, you can find the script in the `skills` directory.

```bash
skills/github-knowledge/ingest.sh https://github.com/owner/repo
```

After ingestion, the content will be available in `memory/repos/owner/repo/content.md` (relative to your workspace root). You can then read it using standard file reading tools.

## Example

```bash
# Ingest the lodash repository
skills/github-knowledge/ingest.sh https://github.com/lodash/lodash

# Read the ingested content
cat memory/repos/lodash/lodash/content.md | head -n 100
```

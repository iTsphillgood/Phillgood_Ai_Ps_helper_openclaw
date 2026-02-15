---
name: github-knowledge
description: "Ingest GitHub repositories as knowledge base. This allows the agent to read and learn from any GitHub repository."
metadata:
  {
    "openclaw":
      {
        "emoji": "📚",
        "requires": { "bins": ["git"] },
      },
  }
---

# GitHub Knowledge

This skill allows you to clone a GitHub repository and consolidate its source code into a single Markdown file for easy reading and analysis.

## Usage

To ingest a repository, run the following command:

```bash
bash skills/github-knowledge/ingest.sh owner/repo
```

For example, to ingest the `openclaw` repository:

```bash
bash skills/github-knowledge/ingest.sh openclaw/openclaw
```

This will create a `content.md` file in `memory/repos/owner/repo/`. You can then read this file to understand the repository structure and content.

## Commands

### Ingest Repository

```bash
bash skills/github-knowledge/ingest.sh <owner>/<repo>
```

### Read Repository Content

After ingestion, you can read the content file:

```bash
cat memory/repos/<owner>/<repo>/content.md
```

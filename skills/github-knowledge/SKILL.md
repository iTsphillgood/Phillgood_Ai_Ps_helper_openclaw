---
name: github-knowledge
description: "Ingest GitHub repositories as knowledge."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git", "find"] },
      },
  }
---

# GitHub Knowledge

This skill allows you to clone a GitHub repository and ingest its code and documentation into your knowledge base.

## Tools

### `ingest_repo`

Clones a repository and consolidates its content into a single Markdown file.

**Usage:**

Run the `ingest.sh` script located in this skill's directory.

```bash
skills/github-knowledge/ingest.sh <repo_url_or_owner_repo>
```

**Example:**

```bash
skills/github-knowledge/ingest.sh openclaw/openclaw
```

The repository content will be saved to `memory/repos/<repo_name>/knowledge.md`.

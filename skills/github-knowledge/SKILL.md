---
name: github-knowledge
description: "Ingest GitHub repositories as knowledge for the agent. Uses `ingest.sh` to clone and convert repositories to Markdown."
metadata:
  {
    "openclaw":
      {
        "emoji": "📚",
        "requires": { "bins": ["git", "grep", "find"] },
      },
  }
---

# GitHub Knowledge Skill

Use this skill to read and ingest entire GitHub repositories into your memory.
This is useful for understanding a codebase or library.

## Ingest a Repository

To ingest a repository, run the `ingest.sh` script located in this skill's directory.

```bash
skills/github-knowledge/ingest.sh https://github.com/owner/repo.git
```

The script will:
1. Clone the repo.
2. Convert text files to a single Markdown file.
3. Save it to `memory/repos/<repo_name>.md`.

The agent's memory system will automatically index this file.

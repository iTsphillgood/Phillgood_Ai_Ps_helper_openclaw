---
name: github-knowledge
description: "Ingest and read GitHub repositories as knowledge using local memory. Works great with local models like Ollama."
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

Use this skill to "learn" a GitHub repository. It clones the repository and digests it into your local memory, allowing you to answer questions about it using your memory search capabilities.

## Ingest a Repository

To ingest a repository, run the `ingest.sh` script provided by this skill.

```bash
skills/github-knowledge/ingest.sh <repo_url>
```

Example:

```bash
skills/github-knowledge/ingest.sh https://github.com/openclaw/openclaw
```

Or just owner/repo:

```bash
skills/github-knowledge/ingest.sh openclaw/openclaw
```

Once ingested, the content will be available in your memory. You can then use your search tools (or just ask questions) to retrieve information about the codebase.

## Notes

- The ingestion process filters out large files, lockfiles, and binary assets to save space and tokens.
- The data is stored in `~/.openclaw/workspace/memory/repos/`.

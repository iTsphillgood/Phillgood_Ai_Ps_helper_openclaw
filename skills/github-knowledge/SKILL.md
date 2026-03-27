---
name: github-knowledge
description: "Reads local directories or remote Git repositories and streams non-binary file contents with delimiters. Useful for ingesting large codebases for knowledge retrieval."
metadata:
  {
    "openclaw":
      {
        "emoji": "📚",
        "requires": { "bins": ["git", "grep", "find"] }
      }
  }
---

# GitHub Knowledge Skill

Streams the content of a directory or remote repository for AI knowledge ingestion.

## Scripts

### `ingest.sh`

Ingests file contents from a given path or git URL.

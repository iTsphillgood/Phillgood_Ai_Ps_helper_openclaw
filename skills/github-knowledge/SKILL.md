---
name: github-knowledge
description: "Ingests local or remote GitHub repositories as knowledge by fetching their files and converting them to text. Useful when a user wants you to read a repository's contents as knowledge."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git", "grep", "find"] }
      }
  }
---

# GitHub Knowledge Skill

Use this skill to fetch and ingest the contents of a repository. It can fetch local paths or remote GitHub repositories. It filters out binary files and formats the text appropriately.

## Usage

```bash
# Ingest a remote repository
./ingest.sh https://github.com/user/repo

# Ingest a remote repository with git URL
./ingest.sh git@github.com:user/repo.git

# Ingest a local directory
./ingest.sh /path/to/local/dir
```

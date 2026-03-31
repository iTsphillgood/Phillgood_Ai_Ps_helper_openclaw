---
name: github-knowledge
description: "Ingests repository files (local directories or remote Git URLs) as knowledge context, streaming content while safely filtering out binaries. Supports target resolution, git cloning to temp directories, and clean file traversal. Use this skill when you need to read the full source code of a GitHub repository or local directory to understand its structure and content."
metadata:
  {
    "openclaw": {
      "emoji": "🧠",
      "requires": { "bins": ["git", "find", "grep"] },
    }
  }
---

# GitHub Knowledge Skill

Use the `ingest.sh` script to read the contents of a GitHub repository or local directory into your context.

## Example

```bash
# Read a remote repository
./skills/github-knowledge/ingest.sh https://github.com/example/repo

# Read a local directory
./skills/github-knowledge/ingest.sh /path/to/local/dir
```

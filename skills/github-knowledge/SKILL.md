---
name: github-knowledge
description: "Ingest a GitHub repository to use as a knowledge base. You can provide a URL, a local path, or an owner/repo string to clone and read all text files."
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

Use this skill to clone a repository into a temporary directory and stream its text files (excluding binaries, lockfiles, and build directories) to standard output.

## Usage

```bash
./skills/github-knowledge/scripts/ingest.sh <owner/repo-or-url-or-path>
```

The script accepts:
- `owner/repo` (e.g., `octocat/Hello-World`)
- HTTPS URLs
- SSH URLs
- `file://` URLs
- Local directory paths

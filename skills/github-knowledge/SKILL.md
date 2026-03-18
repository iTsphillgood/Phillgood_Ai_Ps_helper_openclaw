---
name: github-knowledge
description: "Ingests and streams content from a local directory or remote GitHub repository. Supports streaming non-binary files. Useful for passing large repository contexts to the agent."
metadata:
  openclaw:
    emoji: "📚"
    requires: { "bins": ["git", "grep", "find"] }
---

# GitHub Knowledge Skill

Streams content of a repository or local directory.

## Usage

```bash
./ingest.sh <target>
```

where `<target>` can be a local path, `file://` URL, `http(s)://` URL, or `git@` URL.

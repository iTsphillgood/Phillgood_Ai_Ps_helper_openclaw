---
name: github-knowledge
description: "Ingests entire GitHub repositories or local directories into context, streaming file contents as plain text separated by ~~~~ blocks. Filters out binary files automatically. Ideal for providing extensive code context directly to agents without requiring complex tooling or explicit file-by-file reading. Call with a remote Git URL or a local absolute path."
metadata:
  {
    "openclaw": {
      "emoji": "📚",
      "requires": { "bins": ["git", "find", "grep"] },
      "install": []
    }
  }
---

# GitHub Knowledge Ingestion

This skill allows you to quickly dump the contents of a GitHub repository or local directory into your context. It streams the contents of all non-binary files, separated by `~~~~`.

## Usage

```bash
# Ingest a remote GitHub repository
./ingest.sh "https://github.com/openclaw/openclaw"

# Ingest a local directory
./ingest.sh "/path/to/local/repo"
```
---
name: github-knowledge
description: "Ingests entire repositories into context as a single markdown dump using tree-sitter or similar to strip noisy parts, reading files explicitly from the local directory or fetching a fresh shallow clone from a GitHub URL."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git"] },
      },
  }
---

# GitHub Knowledge Ingest

This skill clones a repository and spits out its non-binary contents as a text stream, useful for passing full repos into the LLM context.

## Usage

```bash
skills/github-knowledge/scripts/ingest.sh owner/repo
```

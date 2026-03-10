---
name: github-knowledge
description: "Ingest an entire GitHub repository to read its codebase as context. Use this when you need deep understanding of a whole repository's structure, configuration, and implementation. NOT for: simple single-file lookups or isolated PR checks (use `github` or `coding-agent` instead)."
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

Use this skill to clone and ingest text-based files from a given GitHub repository or local directory.

## Commands

### Ingest Repository
You can run the ingestion script with a shorthand repository (owner/repo), a full URL (HTTPS, SSH, file://), or a local directory.

```bash
./scripts/ingest.sh "owner/repo"
```

## Note
The output is delimited using `~~~~` to easily separate file contents without interfering with Markdown code blocks. Binary and large generated files (e.g., package-lock.json) are automatically ignored.

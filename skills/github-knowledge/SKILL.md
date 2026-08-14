---
name: github-knowledge
description: "Ingest and read GitHub repositories as knowledge."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git"] },
      },
  }
---

# GitHub Knowledge

Ingest GitHub repositories or local directories as knowledge.

## Usage

```bash
skills/github-knowledge/scripts/ingest.sh <repo-url-or-path>
```

Example:

```bash
skills/github-knowledge/scripts/ingest.sh https://github.com/openclaw/openclaw
```

## Output Format

The output consists of file paths followed by their content, delimited by `~~~~`.

```
File: <path>
~~~~
<content>
~~~~
```

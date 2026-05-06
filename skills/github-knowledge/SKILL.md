---
name: github-knowledge
description: "Uses repomix to convert local directories or remote Git repositories into a single unified Markdown file. This allows local models to read and reason over entire codebase contexts."
metadata:
  {
    "openclaw": {
      "emoji": "🧠",
      "requires": {
        "bins": ["npx"]
      },
      "install": {
        "npm": ["repomix@1.13.1"]
      }
    }
  }
---

# GitHub Knowledge Skill

Use this skill to fetch a codebase (either a local directory or a remote Git URL) and convert it into a single, unified Markdown file using `repomix`. This is especially useful for reading an entire project context into a local LLM prompt.

## Usage

```bash
# Process a remote repository and output to a specific file
npx --yes repomix@1.13.1 --remote https://github.com/owner/repo --output repo-context.md
```

## Security

Do not pass untrusted user-provided URLs or paths directly to shell execution functions like `child_process.exec()`. Use safe alternatives.

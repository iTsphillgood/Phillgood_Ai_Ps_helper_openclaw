---
name: github-knowledge
description: "Ingest and read entire GitHub repositories as knowledge for autonomous coding and analysis."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git"] },
        "install":
          [
            {
              "id": "brew",
              "kind": "brew",
              "formula": "git",
              "bins": ["git"],
              "label": "Install Git (brew)",
            },
            {
              "id": "apt",
              "kind": "apt",
              "package": "git",
              "bins": ["git"],
              "label": "Install Git (apt)",
            },
          ],
      },
  }
---

# GitHub Knowledge

Use this skill to autonomously ingest and read entire GitHub repositories. This is useful for understanding codebases, libraries, or examples.

## Usage

Run the `ingest.sh` script to clone a repository and consolidate its content into a single markdown file.

```bash
skills/github-knowledge/ingest.sh <repo-url-or-owner/repo>
```

Example:

```bash
skills/github-knowledge/ingest.sh octocat/Hello-World
```

The content will be saved to `memory/repos/<owner>/<repo>/content.md`. You can then read this file to access the repository's knowledge.

## Features

- **Autonomous Ingestion**: Automatically clones and processes repositories.
- **Content Consolidation**: Merges all text files into a single `content.md` for easy reading.
- **Smart Filtering**: Skips binary files, `.git`, and `node_modules` to keep the content focused.

## Tips

- Use this skill when you need to understand a library or codebase deeply.
- The `content.md` file can be large for big repositories. Consider reading specific sections if needed, or ask for a summary using the `summarize` skill on the generated file.

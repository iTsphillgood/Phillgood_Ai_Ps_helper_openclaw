---
name: github-knowledge
description: "Ingest a GitHub repository or local directory to answer questions about the codebase. Prints the text contents of the repository."
metadata:
  {
    "openclaw":
      {
        "emoji": "📚",
        "requires": { "bins": ["git", "grep", "find", "cat"] },
      },
  }
---

# GitHub Knowledge Skill

Use this skill to ingest the contents of a GitHub repository or a local directory so you can answer questions about the codebase. The `ingest.sh` script clones a repository (or copies a directory) and streams the text contents of its files to `stdout`, using `~~~~ <filename>` as a delimiter.

## Usage

```bash
bash scripts/ingest.sh <target>
```

`<target>` can be:
- A GitHub shorthand (e.g., `owner/repo`)
- An HTTPS URL (e.g., `https://github.com/owner/repo.git`)
- An SSH URL (e.g., `git@github.com:owner/repo.git`)
- A local file path or `file://` URL (e.g., `file:///path/to/repo` or `/path/to/repo`)

## Examples

Ingest the `openclaw/openclaw` repository:

```bash
bash scripts/ingest.sh openclaw/openclaw
```

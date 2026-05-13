---
name: github-knowledge
description: "Uses repomix to convert local directories or remote Git repositories into a single unified Markdown file. This allows local, offline models to autonomously read and reason over entire codebase contexts."
metadata:
  { "openclaw": { "requires": { "bins": ["npx"] }, "install": { "npm": ["repomix@1.13.1"] } } }
---

# GitHub Knowledge Skill

Use the `npx` CLI to run `repomix` to convert code repositories into single Markdown files, suitable for ingestion by local AI models.

## Setup

The skill automatically installs `repomix` via `npm`. You must have `npx` available in your environment.

## Usage

Use `npx --yes repomix@1.13.1` to process codebases. The `--yes` flag is crucial to bypass installation prompts in automated environments.

```bash
# Convert a local directory to a single markdown file
npx --yes repomix@1.13.1 .

# Convert a remote repository
npx --yes repomix@1.13.1 --remote https://github.com/owner/repo
```

This will produce a `repomix-output.txt` (or `.md` depending on options) containing the codebase.

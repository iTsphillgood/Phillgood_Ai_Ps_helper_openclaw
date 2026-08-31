---
name: github-knowledge
description: "Convert local directories or remote Git repositories into a single unified Markdown file. This allows local, offline models to autonomously read and reason over entire codebase contexts."
metadata:
  {
    "openclaw": {
      "requires": { "bins": ["npx"] },
      "install": { "npm": ["repomix@1.13.1"] }
    }
  }
---

# GitHub Knowledge Skill

This skill uses `repomix` to retrieve and flatten entire codebases (local or remote GitHub repositories) into a single Markdown text format, which is perfect for feeding whole repositories as context to LLMs like Ollama.

## Setup

This skill requires `npx` (which is typically available via Node.js).

## Usage

To use this skill, invoke `repomix` via `npx`. Ensure you use `--yes` to auto-accept installation prompts:

```bash
npx --yes repomix@1.13.1 <github-url-or-local-path>
```

### Examples

**Read a remote repository:**
```bash
npx --yes repomix@1.13.1 https://github.com/openclaw/openclaw
```

**Read a local directory:**
```bash
npx --yes repomix@1.13.1 ./src/agents
```

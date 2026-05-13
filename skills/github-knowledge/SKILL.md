---
name: github-knowledge
description: "Uses repomix to read GitHub repositories or local directories and compress them into a single, comprehensive markdown file for agents to easily ingest and understand the context. This allows you to explore an entire codebase as a single markdown document."
metadata:
  {
    "openclaw":
      { "emoji": "📚", "requires": { "bins": ["npx"] }, "install": { "npm": ["repomix@1.13.1"] } },
  }
---

# GitHub Knowledge Skill

Use `npx repomix` to convert a repository or local directory into a single markdown file for easy ingestion.

## When to Use

✅ **USE this skill when:**

- You need to read an entire GitHub repository or a local directory and understand its structure and codebase.
- You want to provide a single, unified text file representation of a codebase to an LLM.

## Setup

Ensure `npx` is available and `repomix` is installed or can be executed via `npx`.

## Example Usage

### Read a Remote GitHub Repository

```bash
# This will clone and pack the specified remote repo into a single markdown file
npx --yes repomix@1.13.1 --remote octocat/Hello-World --style markdown --output repo-context.md
```

### Read a Local Directory

```bash
# Pack the current directory
npx --yes repomix@1.13.1 . --style markdown --output local-context.md

# Pack a specific directory
npx --yes repomix@1.13.1 ./src --style markdown --output src-context.md
```

## Notes

- By default, repomix generates an XML file. Use `--style markdown` for easier human/LLM readability.
- The output file can be quite large for significant repositories.

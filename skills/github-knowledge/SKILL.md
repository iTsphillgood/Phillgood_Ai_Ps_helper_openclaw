---
name: github-knowledge
description: "Fetches and converts entire GitHub repositories or local directories into a single Markdown file for knowledge extraction and reasoning. Crucial for giving local AI models context over an entire codebase without external APIs."
metadata: { "openclaw": { "emoji": "🧠", "requires": { "bins": ["git", "npx"] } } }
---

# GitHub Knowledge Skill

Use this skill to convert a GitHub repository or a local directory into a single, comprehensive Markdown document. This is particularly useful for providing local AI models (like Ollama/Llama3) with complete context over a codebase for reasoning, searching, or anomaly detection, all while remaining offline and cost-free.

## When to Use

✅ **USE this skill when:**

- You need to read the full source code of a repository to understand its architecture or logic.
- You want to provide an offline AI model (like Ollama) with the contents of a codebase.
- You need to search for patterns, anomalies, or specific implementations across an entire project without relying on complex API calls.

## Setup

This skill relies on the `repomix` tool, which can be executed via `npx repomix`.

## Common Commands

### Convert a GitHub Repository

```bash
# Convert a remote repository to a single markdown file
npx repomix --remote owner/repo -o repo-knowledge.md

# You can then read the file to gain context
cat repo-knowledge.md
```

### Convert a Local Directory

```bash
# Convert a local directory to a single markdown file
npx repomix ./path/to/local/dir -o local-knowledge.md

# You can then read the file to gain context
cat local-knowledge.md
```

## Security Note

When using this skill to process local paths, ensure that paths are validated or that it is run in a secure environment to prevent accessing unintended directories.

## Notes

- This tool converts all readable text files in the target into a structured Markdown format, making it ideal for LLM context ingestion.
- For very large repositories, the resulting Markdown file may be quite large. Ensure your model's context window can handle it.

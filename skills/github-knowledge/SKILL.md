---
name: github-knowledge
description: "Read an entire GitHub repository or local directory and convert it to a single Markdown file for offline AI models."
metadata: { "openclaw": { "emoji": "🧠", "requires": { "bins": ["git"] } } }
---

# GitHub Knowledge Skill

Use this skill to convert a repository to a single Markdown text stream that can be passed to local offline LLMs (e.g. Ollama). This supports autonomous agent workflows prioritizing zero-cost local execution.

## Example Tools/Scripts

Create tools within this skill that:

1. Accept a git repository URL or local directory path
2. Traverse text files (e.g., using `find . -type f -not -path "*/\.git/*"`)
3. Concat files into a markdown format with path headings (`## File: path/to/file.ts`)

---
name: github-knowledge
description: Converts local directories or remote Git repositories into a single unified Markdown file for offline reading.
---

# GitHub Knowledge

This skill uses `npx repomix` to convert a repository into a single unified Markdown file. This allows local, offline models like Ollama to autonomously read and reason over entire codebase contexts.

## Execution

Always pin the version when executing `repomix` to ensure reliability and prevent arbitrary code execution:
`npx repomix@1.13.1`

## Security Warning

When processing user-provided URLs or paths, avoid passing these arguments directly to shell execution functions like `child_process.exec()`. This prevents Command Injection vulnerabilities. Use safe alternatives like `fs.promises` to read directories safely or `child_process.execFile` with isolated arguments.

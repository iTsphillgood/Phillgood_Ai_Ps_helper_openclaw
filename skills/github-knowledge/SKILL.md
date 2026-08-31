---
name: github-knowledge
description: "Read entire GitHub repositories or local directories as a single knowledge document for AI analysis. Ideal for code review, onboarding, and large-scale refactoring queries."
metadata: { "openclaw": { "emoji": "🧠", "requires": { "bins": ["npx"] }, "install": [] } }
---

# GitHub Knowledge Skill

Uses `repomix` to pull an entire Git repository or local directory into a single, unified Markdown file. This provides massive, structured context for models (especially cost-free local models like Ollama) to analyze, refactor, or explain large codebases.

## When to Use

✅ **USE this skill when:**

- The user wants a summary, explanation, or analysis of an entire repository.
- You need deep codebase context for local models without complex cloning/parsing steps.
- The user wants to feed a repo structure and its contents into a single AI prompt.

❌ **DON'T use this skill when:**

- You only need to edit a single file.
- You need to perform Git actions (commit, push) - use the `github` or `git` tools instead.

## Usage

Run `npx repomix` to bundle repositories. To prevent command injection, **do not pass URLs directly into shell functions without strict validation**. Instead, use the isolated CLI interface of `npx`.

```bash
# Bundle a remote GitHub repo
npx repomix@1.13.1 --remote owner/repo

# Bundle a specific branch
npx repomix@1.13.1 --remote owner/repo --branch feature-branch

# Bundle a local directory
npx repomix@1.13.1 /path/to/local/dir

# Ignore specific files
npx repomix@1.13.1 --remote owner/repo --ignore "**/*.md,docs/"
```

The output will be saved to a `repomix-output.md` file in the current working directory, which you can then read or pass to other agents.

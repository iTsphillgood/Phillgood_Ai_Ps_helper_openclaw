---
name: github-knowledge
description: "Convert a local or remote Git repository into a single, unified Markdown file for easy offline analysis by local models. Use when: (1) you need to read or understand an entire repository context at once, (2) you need to analyze code structure, relationships, or overall architecture without relying on external APIs."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["npx"] },
        "install":
          [
            {
              "id": "npm",
              "kind": "npm",
              "package": "repomix@1.13.1",
              "bins": ["npx"],
              "label": "Install Repomix via npm",
            }
          ],
      },
  }
---

# GitHub Knowledge Skill

Use `npx repomix` to convert a local directory or remote Git repository into a single unified Markdown file. This is particularly useful for allowing local, offline models to autonomously read and reason over entire codebase contexts.

## When to Use

✅ **USE this skill when:**
- Reading an entire repository context
- Analyzing code structure and relationships across files
- When working offline or with local models that need full codebase context

## Commands

```bash
# Generate markdown for a local repository
npx --yes repomix@1.13.1 <path-to-local-repo> --out repomix-output.md

# Generate markdown for a remote repository
npx --yes repomix@1.13.1 --remote <github-url> --out repomix-output.md
```

**Note:** Always use the `--yes` flag to automatically confirm package installation prompts and prevent execution from hanging. Ensure safe execution by validating user-provided paths/URLs before usage in automation scripts.

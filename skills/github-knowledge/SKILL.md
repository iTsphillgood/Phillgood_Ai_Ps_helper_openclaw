---
name: github-knowledge
description: "Allows the agent to read and use GitHub repositories as a knowledge base. You can specify a repo to read from and it will fetch the contents of the files to provide you with knowledge about the repo."
metadata:
  {
    "openclaw":
      {
        "emoji": "🐙",
        "requires": { "bins": ["gh"] },
        "install":
          [
            {
              "id": "brew",
              "kind": "brew",
              "formula": "gh",
              "bins": ["gh"],
              "label": "Install GitHub CLI (brew)",
            },
            {
              "id": "apt",
              "kind": "apt",
              "package": "gh",
              "bins": ["gh"],
              "label": "Install GitHub CLI (apt)",
            },
          ],
      },
  }
---

# GitHub Knowledge Skill

Use this skill to read code and documentation from GitHub repositories to use as knowledge for answering questions or solving tasks.

## When to Use

✅ **USE this skill when:**
- The user asks a question about a GitHub repository.
- You need to look up documentation or code from a GitHub repository to solve a task.
- You need to search a GitHub repository for specific information.

## When NOT to Use

❌ **DON'T use this skill when:**
- You are interacting with local git repositories.

## Operations

### Read File

```bash
# Read a specific file from a repository
gh api repos/owner/repo/contents/path/to/file --jq '.content' | base64 --decode
```

### Search Code

```bash
# Search code within a repository
gh api search/code?q=query+repo:owner/repo
```

### List Directory Contents

```bash
# List contents of a directory
gh api repos/owner/repo/contents/path/to/directory
```

---
name: github-knowledge
description: Read the entire contents of a remote repository into context to help you understand a codebase, answer queries, or trace logic.
metadata:
  {
    "openclaw":
      {
        "emoji": "🐙",
        "requires": { "bins": ["repomix"] },
        "install":
          [
            {
              "id": "npm",
              "kind": "npm",
              "package": "repomix@1.13.1",
              "bins": ["repomix"],
              "label": "Install repomix (npm)",
            },
          ],
      },
  }
---

# GitHub Knowledge Skill

This skill allows you to read content from a remote GitHub repository as knowledge. It uses `repomix` to convert the target repository into a single unified Markdown representation that can be read by local models.

## Execution

1. Determine the target repository URL from the user input.
2. Execute `npx --yes repomix@1.13.1 --remote <repo_url>` inside a temporary directory. Note: do not use basic tools directly on repo urls, use repomix to fetch the context of the remote repo.
3. Read the output Markdown file `repomix-output.md` and parse its content.

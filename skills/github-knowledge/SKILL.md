---
name: github-knowledge
description: "Uses repomix to convert local directories or remote Git repositories into a single unified Markdown file. This allows local, offline models to autonomously read and reason over entire codebase contexts."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "install":
          [
            {
              "id": "npm",
              "kind": "npm",
              "package": "repomix@1.13.1",
              "bins": ["repomix"],
              "label": "Install Repomix (npm)",
            },
          ],
      },
  }
---

# GitHub Knowledge Skill

Use this skill to fetch and read GitHub repositories or local directories as a single text context.
Do not pass user URLs directly to shell execution functions to avoid Command Injection vulnerabilities.
Always use the `npx --yes repomix@1.13.1` command.

---
name: github-knowledge
description: uses npx repomix to convert local directories or remote Git repositories into a single unified Markdown file. This allows local, offline models like Ollama to autonomously read and reason over entire codebase contexts.
metadata: { "openclaw": { "requires": { "bins": ["npx"] }, "install": { "npm": ["repomix@1.13.1"] } } }
---

# GitHub Knowledge

This skill uses \`repomix\` to pull down a GitHub repository and convert it into a single Markdown file that can be read by local models.

## Usage

\`\`\`bash
npx --yes repomix@1.13.1 --remote <github-repo-url>
\`\`\`

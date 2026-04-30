---
name: github-knowledge
description: "Uses repomix to convert local directories or remote Git repositories into a single unified Markdown file. This allows local, offline models like Ollama to autonomously read and reason over entire codebase contexts."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["npx"] }
      }
  }
---

# GitHub Knowledge Skill

Converts local directories or remote Git repositories into a single unified Markdown file using \`repomix\`.

## Usage

\`\`\`bash
npx --yes repomix@0.2.22 --remote <repository-url>
\`\`\`

Or locally:

\`\`\`bash
npx --yes repomix@0.2.22 <path-to-directory>
\`\`\`

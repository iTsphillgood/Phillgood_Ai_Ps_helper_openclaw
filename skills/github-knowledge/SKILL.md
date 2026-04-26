---
name: github-knowledge
description: "Convert GitHub repositories or local directories into a single Markdown file for knowledge ingestion."
metadata:
  {
    "openclaw": {
      "requires": { "bins": ["npx"] },
      "install": [
        {
          "id": "npm",
          "kind": "npm",
          "package": "repomix@1.13.1",
          "bins": ["repomix"],
          "label": "Install Repomix"
        }
      ]
    }
  }
---

# GitHub Knowledge Skill

Use this skill to autonomously read entire local or remote codebases into memory for reasoning.

## Usage

Convert a remote repo or local path to a single Markdown file:

```bash
npx --yes repomix@1.13.1 <repo-url-or-local-path>
```

**Security Note:** When scripting this in Node.js tools or extensions, do not pass user-provided URLs or paths directly to shell execution functions like `child_process.exec()`. Use safe alternatives like `fs.promises` or `child_process.execFile` with isolated arguments to prevent Command Injection vulnerabilities.

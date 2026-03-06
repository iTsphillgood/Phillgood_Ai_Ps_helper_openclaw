---
name: github-knowledge
description: "Ingest a GitHub repository to read its source code as a knowledge base. Use this skill when you need to read many files from a remote repository locally without cost. It clones a repository and streams its text files using a delimiter, allowing you to perform queries or learn about its structure."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git", "grep", "find"] },
        "install":
          [
            {
              "id": "brew",
              "kind": "brew",
              "formula": "git",
              "bins": ["git"],
              "label": "Install git (brew)",
            },
            {
              "id": "apt",
              "kind": "apt",
              "package": "git",
              "bins": ["git"],
              "label": "Install git (apt)",
            },
          ],
      },
  }
---

# GitHub Knowledge Skill

Use the `ingest.sh` script to clone and stream the text files of a GitHub repository.

## Usage

You can pass the repository URL, shorthand (`owner/repo`), or a local directory path.

```bash
./skills/github-knowledge/scripts/ingest.sh owner/repo
```

```bash
./skills/github-knowledge/scripts/ingest.sh https://github.com/owner/repo
```

### Advanced Usage

You can pipe the output to `grep` or save it to a file.

```bash
./skills/github-knowledge/scripts/ingest.sh owner/repo > repo_content.txt
```

```bash
./skills/github-knowledge/scripts/ingest.sh owner/repo | grep "search_term"
```

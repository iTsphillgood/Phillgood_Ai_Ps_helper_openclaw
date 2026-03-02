---
name: github-knowledge
description: "Ingest and process GitHub repository code directly into knowledge. Allows for downloading full repositories locally as plain text context."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git", "grep", "find"] },
        "install":
          [
            {
              "id": "apt",
              "kind": "apt",
              "package": "git",
              "bins": ["git"],
              "label": "Install git (apt)",
            },
            {
              "id": "brew",
              "kind": "brew",
              "formula": "git",
              "bins": ["git"],
              "label": "Install git (brew)",
            },
          ],
      },
  }
---

# GitHub Knowledge Skill

This skill lets you read full GitHub repositories as text knowledge context, downloading them locally instead of relying on API tokens, which allows you to efficiently read knowledge from repositories with zero API costs.

Use the `ingest.sh` script to ingest a repository. It performs a shallow clone of a repository into a temporary directory and streams the content of text files to stdout using `~~~~` as a delimiter, while excluding binaries, lockfiles, and non-essential directories.

```bash
./scripts/ingest.sh <repository>
```

The `<repository>` argument can be an `owner/repo` shorthand, HTTPS, SSH, `file://` URL, or local directory path. The script normalizes it to a valid URL for the `git clone` command if necessary.

Example:
```bash
./scripts/ingest.sh openclaw/openclaw
```
---
name: github-knowledge
description: "Ingests the content of an entire git repository to act as a knowledge base. You can provide a GitHub owner/repo, an HTTP(S) URL, an SSH URL, a file:// URL, or a local path. The tool will clone (or copy) the repository and stream the non-binary contents."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git"] },
        "install":
          [
            {
              "id": "brew",
              "kind": "brew",
              "formula": "git",
              "bins": ["git"],
              "label": "Install Git (brew)",
            },
            {
              "id": "apt",
              "kind": "apt",
              "package": "git",
              "bins": ["git"],
              "label": "Install Git (apt)",
            },
          ],
      },
  }
---

# GitHub Knowledge Skill

Provides a tool to clone a remote or local git repository and dump all of its textual contents into a single stream. The output uses `~~~~` as a delimiter between files so you can easily parse the content without interfering with standard Markdown code blocks.

## Usage

You can invoke the ingestion script by passing a repository reference.

### Public GitHub Repository (shorthand)

```bash
skills/github-knowledge/scripts/ingest.sh owner/repo
```

### Remote URL

```bash
skills/github-knowledge/scripts/ingest.sh https://github.com/owner/repo.git
```

### Local Path

```bash
skills/github-knowledge/scripts/ingest.sh /path/to/local/repo
```

### Output Format

The output streams the contents of all non-binary, non-empty files, separated by delimiters:

```
~~~~ /path/to/file1.txt
content of file 1
~~~~ /path/to/file2.md
content of file 2
```
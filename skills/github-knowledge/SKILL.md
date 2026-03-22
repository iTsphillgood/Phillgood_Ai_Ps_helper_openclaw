---
name: github-knowledge
description: "Ingests local directories or remote Git repositories and streams non-binary file contents for context. Supports filtering out binary files and formatting output with `~~~~` delimiters."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git", "grep"] },
      },
  }
---

# github-knowledge Skill

Use `ingest.sh` to stream repository file contents.

## Usage

```bash
./ingest.sh <target>
```

`<target>` can be:
- A local directory path
- A remote Git repository URL (`https://...` or `git@...`)

## Implementation Details
- Filters out binary files using `grep -qI "" "$file" 2>/dev/null`
- Resolves absolute paths for `file://` URLs.
- Securly clones remote repositories to a temporary directory.
- Streams non-binary repository file contents using `~~~~` as a delimiter to avoid conflicts with markdown formatting.
- Uses cleanup traps for temporary directories without reassigning to unmanaged or user-provided paths.

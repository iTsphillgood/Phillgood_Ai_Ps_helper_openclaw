---
name: github-knowledge
description: Read GitHub as knowledge.
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git"] }
      },
  }
---

# github-knowledge

Read GitHub as knowledge.

Use `scripts/ingest.sh <url-or-path>` to ingest a repository.

Accepts `<owner>/<repo>` shorthand, HTTPS, SSH, `file://` URLs, or local directory paths.

Example:

```bash
./scripts/ingest.sh openclaw/openclaw
```

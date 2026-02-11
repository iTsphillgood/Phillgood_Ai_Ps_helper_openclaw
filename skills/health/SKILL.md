---
name: health
description: "Checks system health metrics including disk usage, memory, load average, and zombie processes."
metadata:
  {
    "openclaw":
      {
        "emoji": "🏥",
        "requires": { "bins": ["ps", "df"] },
      },
  }
---

# Health Check Skill

Monitor system health.

## Usage

Run a health check:

```bash
./check.sh
```

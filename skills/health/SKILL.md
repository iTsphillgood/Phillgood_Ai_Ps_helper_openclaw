---
name: health
description: "Check system health and status (disk, memory, processes)."
metadata:
  {
    "openclaw":
      {
        "emoji": "🏥",
      },
  }
---

# System Health Skill

Use this skill to check the health of the system running the assistant. This is useful for anomaly detection and autonomous monitoring.

## Check Health

Run the check script:

```bash
skills/health/check.sh
```

This will report disk usage, memory usage, load average, and potential zombie processes.

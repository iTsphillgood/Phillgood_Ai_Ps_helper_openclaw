---
name: health
description: "Monitor and analyze system health metrics."
metadata:
  {
    "openclaw":
      {
        "emoji": "🏥",
        "requires": { "bins": ["df", "free", "uptime", "ps"] },
      },
  }
---

# System Health

This skill provides tools to monitor system resources and detect anomalies.

## Tools

### `health_check`

Runs a comprehensive system health check including disk usage, memory usage, load average, and zombie process detection.

**Usage:**

Run the `check.sh` script located in this skill's directory.

```bash
skills/health/check.sh
```

**Output:**

Displays system statistics.

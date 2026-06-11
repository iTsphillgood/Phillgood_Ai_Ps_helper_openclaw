## 2026-06-10 - Explicit Local Cost Feedback

**Learning:** Displaying strict zero costs as $0.00 is ambiguous for local environment execution, creating confusion about whether inference genuinely occurred or failed. Users respond much better to explicit 'Free' labels when utilizing self-hosted models.
**Action:** When displaying billing or cost formats for aggregated totals, ensure zero states are gracefully intercepted and formatted as 'Free' instead of '0.00' to explicitly confirm local model usage without errors.

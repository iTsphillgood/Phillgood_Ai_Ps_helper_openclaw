## 2025-05-24 - Formatting Free Costs

**Learning:** When formatting cost values for local execution, explicit handling of zero values returning 'Free' provides clearer UX than showing '$0.00'.
**Action:** Always intercept strict zero values and return 'Free' when formatting costs.

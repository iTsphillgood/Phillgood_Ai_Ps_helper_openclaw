## 2026-04-27 - Formatting zero cost as Free

**Learning:** Raw decimal outputs (like '$0.0000') for cost metrics confuse users utilizing local, cost-free models. Displaying "Free" instead provides immediate clarity and reassurance.
**Action:** Always intercept zero cost values in metric formatters and return "Free" instead of relying on zero-padded currency formats.

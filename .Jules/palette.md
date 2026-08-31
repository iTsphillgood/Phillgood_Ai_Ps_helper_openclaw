## 2025-05-18 - Improve local model cost formatting

**Learning:** Formatting strictly zero cost values (e.g. `$0.00`) can be misleading for local, cost-free model usage since it still reads as a financial value. Users benefit from explicitly replacing `$0.00` with `Free`.
**Action:** When displaying monetary cost values that are exactly `0`, intercept and return "Free" instead of formatted decimal currency strings.

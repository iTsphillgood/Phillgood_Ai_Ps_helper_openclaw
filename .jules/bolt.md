## 2025-01-01 - Formatting Strict Zero Costs

**Learning:** Strict zero costs (`0`) were being formatted as decimals (e.g. `$0.00`), failing to clearly indicate local cost-free model usage.
**Action:** When formatting costs, intercept strict zero values and explicitly return the string 'Free' instead of falling through to decimal formatting.

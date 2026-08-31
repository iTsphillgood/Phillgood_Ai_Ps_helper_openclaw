## 2025-02-14 - Cost Display for Local Models

**Learning:** Displaying strictly `$0.00` for cost metrics when using local, cost-free AI models can be confusing or imply a missing precision for fractional costs rather than an intentionally free interaction. Users prefer clear language that confirms zero cost.
**Action:** Always intercept strict zero values (`0`) in cost formatting functions and return `"Free"` to clearly indicate cost-free usage and enhance cognitive ease.

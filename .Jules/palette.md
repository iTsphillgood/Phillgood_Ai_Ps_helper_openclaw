## 2024-03-08 - Make free usage explicit in UI

**Learning:** Displaying "$0.00" for free usage can be ambiguous or feel like a rounding error. Showing "Free" makes the value proposition explicit and clearer to users.
**Action:** Update `formatCost` to explicitly check for zero costs and return "Free" instead of "$0.00" to make free-tier or open-source usage more satisfying.

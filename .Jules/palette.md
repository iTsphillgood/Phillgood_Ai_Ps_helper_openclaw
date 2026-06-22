## 2025-05-19 - Free Costs UI Enhancement

**Learning:** `formatCost` currently returns `$0.00` when the cost is `0`. This can be misleading or confusing, as users might think it just costs less than a cent, or just think they have to pay some amount. Displaying "Free" makes it much clearer to users.
**Action:** When a cost is strictly zero, `formatCost` should return `"Free"` to clarify that no cost is incurred, which is a great UX improvement!

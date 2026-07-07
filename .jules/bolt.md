## 2025-03-09 - Explicitly Display "Free" Cost for Zero Usage
**Learning:** Returning raw $0.00 for free usage can make actual free models look identically priced to effectively zero-cost ones in UI outputs and logs. Returning explicit "Free" strings simplifies zero-value checks later on.
**Action:** Enhance numerical formatters like `formatCost` to check for exact zero equivalence and return 'Free' immediately instead of calculating template literals.

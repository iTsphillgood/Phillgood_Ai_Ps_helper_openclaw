## 2024-05-18 - Display cost-free local models

**Learning:** Returning a strict string like 'Free' when the cost is identically 0 instead of '$0.00' improves user understanding of cost-free local model usage.
**Action:** Consistently intercept strict zero values and replace with 'Free' when formatting cost UI strings.

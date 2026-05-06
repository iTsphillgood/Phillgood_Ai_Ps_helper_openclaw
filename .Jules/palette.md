## 2024-05-06 - Cost formatting improvement

**Learning:** Displaying $0.00 for local models creates unnecessary cognitive load for cost-free execution. Replacing 0 with "Free" greatly improves readability and user delight.
**Action:** When displaying numeric metrics that could naturally represent a "free" or zero-cost state, intercept 0 and show clear descriptive text instead of a formatted decimal.

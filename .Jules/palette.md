## 2026-03-09 - Ensure $0 costs display as 'Free'

**Learning:** Hardcoding $0.00 limits clarity for non-billed operations and local models which prioritize zero-cost execution.
**Action:** When creating formatting functions like formatCost or formatUsd, always explicitly check for a value of 0 and return a clearer indicator like "Free" instead of $0.00.

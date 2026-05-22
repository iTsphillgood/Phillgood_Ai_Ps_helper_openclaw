## 2025-03-09 - Display "Free" for zero cost local model execution

**Learning:** Cost calculations for local AI execution should explicitly show "Free" instead of "$0.00" to better indicate local, cost-free usage to the user.
**Action:** When creating formatting functions like `formatCost`, include a strict `0` check and return `'Free'` instead of formatted `$0.00`.

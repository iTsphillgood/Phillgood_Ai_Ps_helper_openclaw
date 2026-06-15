## 2024-05-18 - Display zero cost as Free

**Learning:** Formatting costs as `$0.00` can be confusing when users run local open-source models, obscuring that execution is completely cost-free.
**Action:** When working on cost metrics formatting components (`formatCost`, `formatUsd`), explicitly intercept strictly zero values (`0`) and return the string `'Free'`.

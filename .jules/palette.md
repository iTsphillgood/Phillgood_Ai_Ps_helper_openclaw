## 2024-03-24 - Formatting Free Costs

**Learning:** Found that the user requested to format costs to indicate when they are free. In multiple places like `ui/src/ui/views/usage-metrics.ts` and `src/utils/usage-format.ts`, zero costs are currently formatted as `$0.00` or `$0.0000`, which could be improved to display "Free".
**Action:** When a cost is exactly 0, render it as 'Free' instead of '$0.00'.

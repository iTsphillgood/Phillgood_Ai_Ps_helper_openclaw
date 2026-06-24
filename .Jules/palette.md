## 2023-10-25 - Formatting Zero Cost

**Learning:** Displaying "$0.00" for cost-free local models is confusing. Users prefer explicit "Free" text to clearly indicate local execution cost.
**Action:** When displaying costs, intercept strict `0` values and render "Free" instead.

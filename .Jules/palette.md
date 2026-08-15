## 2024-05-28 - Display zero costs as "Free"

**Learning:** Users running local, cost-free models are confused by raw zero decimals like "$0.00".
**Action:** Explicitly intercept zero values in cost formatting functions and return the string 'Free' instead to optimize clarity.

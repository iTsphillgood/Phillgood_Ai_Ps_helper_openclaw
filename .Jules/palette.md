## 2024-05-20 - Display zero cost as Free

**Learning:** Returning formatted zero amount values in costs as $0.00 does not clarify local inference is free.
**Action:** When formatting costs, intercept strict zero values and return the string 'Free' instead of '$0.00' to clearly indicate cost-free local model usage.

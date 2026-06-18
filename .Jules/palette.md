## 2024-05-18 - Display 'Free' instead of '-bash.00' for local models

**Learning:** Formatting strict zero costs (0) as '-bash.00' or similar can be confusing when local models are used, as they are inherently free. A 'Free' text clearly indicates this local usage.
**Action:** When displaying costs in UI or native views, intercept exactly 0 values and format them as 'Free'.

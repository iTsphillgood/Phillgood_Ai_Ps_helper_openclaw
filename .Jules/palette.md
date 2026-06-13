## 2023-10-24 - Clearly Distinguish Zero Cost

**Learning:** Displaying "$0.00" can make users wonder if it's a very small cost rounded down (e.g. $0.004) or truly zero, especially for local execution models.
**Action:** Always intercept strict 0 values and format them as "Free" to reduce cognitive load and reassure users that local models are entirely cost-free.

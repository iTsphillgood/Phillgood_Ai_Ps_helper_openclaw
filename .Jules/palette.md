## 2025-03-08 - Formatting zero cost as "Free"

**Learning:** Displaying strictly zero costs as "$0.00" obscures the benefit of using local, cost-free AI models. Emphasizing "Free" provides a more delightful and clearer UX for users running local setups.
**Action:** Always intercept strict zero cost values and return "Free" instead of formatted decimals to explicitly highlight cost-free usage.

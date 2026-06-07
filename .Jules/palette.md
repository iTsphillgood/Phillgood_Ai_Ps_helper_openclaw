## 2026-03-09 - Display "Free" for zero cost values

**Learning:** Formatting strictly zero cost values as $0.00 can be confusing when we explicitly want to highlight that local model usage is free, improving transparency and trust in the interface.
**Action:** Always intercept `0` in cost formatting utilities and return a clearer "Free" string to avoid confusing zero-cost items with fractional pennies.

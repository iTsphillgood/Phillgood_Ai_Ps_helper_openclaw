## 2025-03-09 - Display "Free" for zero cost values

**Learning:** For users utilizing local or free models, displaying "$0.00" or "$0.0000" can be confusing or feel like a missing value rather than an explicit "free" state. Formatting costs properly increases clarity.
**Action:** When formatting cost values in usage metrics, explicitly intercept zero values and return 'Free' instead of relying on default number formatting with decimals.

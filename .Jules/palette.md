## 2025-05-17 - Format Free Cost
**Learning:** Strict zero cost (0 or 0.00) shouldn't be formatted as $0.00 since it can be run cost-free locally. Formatting as "Free" is much clearer for local apps to indicate cost-free usage.
**Action:** When displaying or formatting cost values in macOS or web UI, ensure strict zero cost values are specifically intercepted and rendered as "Free" instead of "$0.00".

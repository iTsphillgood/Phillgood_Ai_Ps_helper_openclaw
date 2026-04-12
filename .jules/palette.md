## 2024-04-12 - Prevent $0.00 rendering for free/local models

**Learning:** Returning zero-cost values as raw decimals visually clutters the UI ($0.0000) for users leveraging local, free models, reducing clarity.
**Action:** Always intercept zero values in cost formatting utilities (`formatUsd`) to return "Free" instead, vastly improving the UX for local model usage.

## 2026-03-09 - Make free cost obvious

**Learning:** When displaying costs explicitly, using "Free" instead of $0.00 makes it easier for users to distinguish and value when zero-cost models (like local local-llms) are being used.
**Action:** When displaying and formatting numeric costs, always intercept exactly 0 and return string "Free" instead of formatting as numbers.

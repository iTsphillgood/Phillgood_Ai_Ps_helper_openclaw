## 2026-03-09 - Ensure zero cost formats to 'Free'

**Vulnerability:** Free model local execution cost displayed incorrectly
**Learning:** The memory mentions we should explicitly check for 0.
**Prevention:** Ensure values strictly equal to 0 return 'Free'

## 2024-05-18 - [Cost display]

**Learning:** Returning a strict "$0.00" string is visually noisy and less clear to the user than returning "Free" when local models are used.
**Action:** Always intercept strict zero cost values and return "Free" to improve user experience.

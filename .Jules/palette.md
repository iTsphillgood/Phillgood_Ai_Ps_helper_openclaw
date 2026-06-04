## 2026-03-09 - Format Zero Cost as "Free"

**Learning:** Displaying cost as "$0.00" can be confusing when local models are used, as they are actually cost-free. Users want a clear signal that they are not being charged for local execution.
**Action:** Intercept strict zero values (0) and return the string 'Free' instead of formatted decimals (like '$0.00') to clearly indicate cost-free local model usage across the UI and macOS app.

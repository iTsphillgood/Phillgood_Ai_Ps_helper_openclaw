## 2025-02-13 - Display "Free" instead of $0.00 for local models

**Learning:** Local models cost nothing, so showing "$0.00" as the cost is confusing and looks like a rounding artifact rather than explicitly confirming it's free. This small UX enhancement makes the local, cost-free nature of the app much more evident and satisfying to the user.
**Action:** When displaying costs anywhere in the UI or app, explicitly check for `0` and display "Free" to provide clearer feedback for local execution.

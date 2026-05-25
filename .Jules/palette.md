## 2025-02-28 - Explicitly format strict zero costs as Free

**Learning:** Found that strict zero costs were being formatted as "$0.00" or "$0.0000" in multiple places (Swift macOS app, TypeScript UI metrics, and utils), which can be confusing when local execution costs are truly 0.
**Action:** When displaying costs, explicitly check for `value === 0` (or `value == 0` in Swift) and return "Free" to clearly indicate local cost-free model usage.

## 2024-05-09 - Display "Free" instead of $0.00 for local model usage

**Learning:** Displaying raw decimal outputs like "$0.00" or "$0.0000" for zero-cost local models can be confusing or visually noisy to users. Explicitly intercepting zero values and returning a clear string like "Free" optimizes clarity and reinforces the cost-free nature of local execution.
**Action:** Always format zero cost explicitly as "Free" in cost-related UI formatting logic.

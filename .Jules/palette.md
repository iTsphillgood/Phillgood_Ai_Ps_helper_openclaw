## 2025-03-09 - Display "Free" instead of $0.00 for zero-cost usage

**Learning:** Showing literal zeros for money values (like $0.00 or $0.0000) causes unnecessary cognitive load and feels like a broken accounting output. For users of free local models, confirming that it's "Free" provides a more reassuring, clear, and human-friendly experience.
**Action:** When formatting costs, intercept zero values explicitly and output "Free" instead of relying on default number-to-string formatters.

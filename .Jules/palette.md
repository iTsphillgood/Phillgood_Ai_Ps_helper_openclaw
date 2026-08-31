## 2025-02-18 - Displaying "Free" for zero costs

**Learning:** For apps highlighting local models, displaying "$0.00" can feel confusing or overly technical. Displaying "Free" provides a significantly better, more reassuring UX for users.
**Action:** Always intercept zero values in cost formatters and explicitly return "Free" instead of relying on default decimal formatting.

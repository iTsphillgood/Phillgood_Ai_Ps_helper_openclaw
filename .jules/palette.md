## 2024-05-24 - Zero Cost Representation
**Learning:** Displaying "$0.00" for free or local models is confusing and feels like a bug or missing data to the user.
**Action:** When formatting costs, always explicitly check for an exact value of `0` and render it as "Free" instead of relying on standard currency formatting.

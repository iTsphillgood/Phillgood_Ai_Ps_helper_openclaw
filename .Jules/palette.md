## 2026-03-09 - Formatting Zero Cost as Free

**Learning:** Returning exactly "Free" instead of $0.00 for usage cost provides a better UX by explicitly confirming that local execution or free tier is utilized without ambiguity. This improves clarity for users specifically prioritizing cost-free operations.
**Action:** Always intercept a 0 value when formatting monetary costs and return the string "Free" instead of `$0.00`, checking against the raw number and overriding the default formatting behaviour early.

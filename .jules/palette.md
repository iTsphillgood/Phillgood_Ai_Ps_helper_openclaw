## 2026-04-13 - Format Zero Cost as Free

**Learning:** When users use cost-free local models, raw decimal outputs like `$0.00` are confusing compared to clearly stating `Free`. It's a small UX polish to intercept 0 values and replace them with a human-friendly string.
**Action:** Always intercept zero currency values when displaying usage limits or costs and format them as 'Free' where it makes sense in local-first apps.

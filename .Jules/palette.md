## 2024-10-25 - Format Zero Cost as Free

**Learning:** Explicitly communicating zero costs to users as 'Free' improves UX and transparency, especially since local models are heavily promoted in this app.
**Action:** Intercept strict zero values (`0`) in cost formatters and return the string 'Free' instead of formatted decimals (like '$0.00').

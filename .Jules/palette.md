## 2024-05-18 - Display 'Free' for 0 cost usage

**Learning:** Displaying strictly `$0.00` can be ambiguous or feel mechanical. Showing 'Free' when the cost is literally 0 is a nice touch of delight and clarity for users running models locally for free.
**Action:** When formatting costs, always explicitly check for a strict 0 value and render a user-friendly string like 'Free'.

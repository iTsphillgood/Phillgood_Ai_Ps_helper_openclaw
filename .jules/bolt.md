## 2026-05-31 - Optimize local execution defaults and cost display

**Learning:** Returning `Free` for strict $0 values prevents displaying confusing decimals (like `$0.00`) and explicitly emphasizes the benefits of cost-free local models.
**Action:** When working on rendering metrics or usages, ensure zero cost represents `Free` explicitly if local execution is standard.

## 2026-03-09 - Sentinel: Explicitly Format Free Local Model Costs

**Vulnerability:** Cost displays for 0 cost local models showed $0.00 instead of explicitly stating they were free, which causes confusion.
**Learning:** We need to explicitly intercept strict zero values (0) and return "Free" to accurately represent local, zero-cost model usage.
**Prevention:** Always check for strict zero bounds before formatting numeric cost representations into currencies.

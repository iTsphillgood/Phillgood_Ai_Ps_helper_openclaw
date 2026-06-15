## 2024-10-18 - Display local execution costs as Free

**Learning:** Returning 0 values as strict "$0.00" can make local, cost-free usage look like a billing artifact rather than an intentional benefit.
**Action:** When formatting costs, always explicitly return "Free" for strict 0.0 values across UI layers and native applications to clearly indicate cost-free local usage.

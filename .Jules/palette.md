## 2025-04-06 - Improve Cost Formatting UX for Free Local Models

**Learning:** Returning "$0.0000" for free models adds visual clutter and confusion. An explicit "Free" string provides better UX by immediately reinforcing the benefit of using cost-free, local models.
**Action:** When formatting costs, always add an explicit check for zero values and return "Free" to improve clarity and reduce cognitive load.

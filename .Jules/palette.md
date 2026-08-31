## 2024-05-18 - Return Free for zero costs

**Learning:** Displaying $0.00 for cost when users use local free models reduces clarity and causes unnecessary confusion. Returning "Free" instead provides a much better and simpler user experience for cost-free model usage.
**Action:** When formatting costs, always explicitly intercept zero values and return the string 'Free' instead of raw decimal outputs.

## 2025-05-04 - Cost Formatting Optimization

**Learning:** Users running local, cost-free AI execution paths need immediate visual clarity that they are incurring no cost, instead of seeing floating-point zero artifacts (e.g., "$0.0000") which implies potential hidden micro-costs.
**Action:** Intercept exactly zero values explicitly in formatting utility functions to immediately return 'Free' string constants.

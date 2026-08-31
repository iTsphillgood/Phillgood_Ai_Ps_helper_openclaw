## 2024-05-18 - Display 'Free' instead of '0.00' for zero cost

**Learning:** Users perceived local model costs displayed as '$0.00' as a rounding down of non-zero fractional costs, leading to confusion. Explicitly labeling zero costs as 'Free' improves clarity and reinforces the cost-free nature of local execution.
**Action:** Intercept strict zero cost values and render 'Free' across utilities, UI metrics, and native app displays.

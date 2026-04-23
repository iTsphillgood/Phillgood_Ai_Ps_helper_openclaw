## 2024-05-18 - Display zero cost as "Free"

**Learning:** Users running local or cost-free models are confused by cost values rendered as "$0.00" or "$0.0000". Explicitly identifying cost-free usage improves clarity.
**Action:** Intercept zero values when rendering financial metrics and explicitly return the string "Free".

## 2024-05-15 - Format Zero Costs as "Free"

**Learning:** Showing "$0.00" or "$0.0000" for cost can be confusing for users running free/local models, creating unnecessary cognitive load.
**Action:** Intercept zero cost values early in formatting functions to display clear human-readable strings like "Free" instead of numerical zeros, keeping in mind the `@typescript-eslint/no-unnecessary-template-expression` rule to avoid unnecessary template literals.

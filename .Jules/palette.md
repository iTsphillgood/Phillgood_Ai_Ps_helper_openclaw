## 2024-05-15 - Format Local Zero Costs as "Free"

**Learning:** This app uses cost formatting everywhere. Showing "$0.00" for local Ollama usage or other zero-cost operations doesn't accurately communicate to users that the action was free and running locally. The UX can be improved significantly by displaying "Free" instead of $0.00. Memory says: "When formatting or displaying cost values across the codebase (e.g., in TypeScript utilities, UI metrics, and Swift macOS app), explicitly intercept strict zero values (0) and return the string 'Free' instead of formatted decimals (like '$0.00') to clearly indicate cost-free local model usage."
**Action:** I'll update the core `formatCost` TypeScript function and the Swift `formatUsd` function to handle strict `0` values.

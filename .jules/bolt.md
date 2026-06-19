## 2024-05-24 - Formatting Free Costs

**Learning:** When formatting or displaying cost values across the codebase, it is important to explicitly intercept strict zero values (0) and return the string 'Free' instead of formatted decimals (like '$0.00'). This helps to clearly indicate cost-free local model usage.
**Action:** When updating cost formatting functions, I will add an explicit check for `value === 0` and return `"Free"`.

## 2024-05-24 - Local Model Usage

**Learning:** To prioritize local, cost-free execution, the default provider and model should be set to 'ollama' and 'llama3.2', respectively.
**Action:** I will update the `DEFAULT_PROVIDER` and `DEFAULT_MODEL` constants in `src/agents/defaults.ts`.

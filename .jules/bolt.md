## 2025-03-09 - Optimize local execution defaults

**Learning:** The application was previously defaulting to paid APIs (`claude-opus-4-6`) which caused friction for users wanting a free, local experience. Additionally, formatting zero cost values as "$0.00" felt unintuitive compared to an explicit "Free" label.
**Action:** Updated `src/agents/defaults.ts` to use `ollama` and `llama3.2` as defaults. Also updated cost formatting utilities in TypeScript and Swift to explicitly check for zero values and display "Free" instead, improving clarity.

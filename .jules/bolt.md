## 2025-06-15 - Optimize Local Execution Defaults

**Learning:** The default model (`claude-opus-4-6` via `anthropic`) uses cloud resources, preventing true local, cost-free execution for offline setups and creating unneeded network requests.
**Action:** Changed the global defaults in `src/agents/defaults.ts` to prioritize `ollama` and `llama3.2`, ensuring local execution is the fallback behavior, drastically reducing latency for disconnected setups.

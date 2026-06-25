## 2025-02-12 - Update default models to prioritize local cost-free execution

**Learning:** The application was defaulting to Anthropic's Claude 4.6 model which incurs costs, rather than the local, cost-free Ollama models (llama3.2). This violates the requirement to default to local, cost-free execution.
**Action:** The default model in `src/agents/defaults.ts` should be changed to 'ollama' and 'llama3.2'.

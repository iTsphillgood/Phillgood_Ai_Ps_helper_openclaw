## 2024-05-23 - Missing Env Mapping for Ollama
**Learning:** `resolveEnvApiKey` in `src/agents/model-auth.ts` uses a hardcoded map of provider names to environment variables. Ollama was missing from this map, causing `resolveEnvApiKeyVarName("ollama")` to fail even if `OLLAMA_API_KEY` was set.
**Action:** When adding or troubleshooting providers, always verify they are registered in the `envMap` in `src/agents/model-auth.ts`.

## 2026-01-30 - Ollama Discovery Performance
**Learning:** `discoverOllamaModels` is called during implicit provider resolution (which can happen frequently). Without caching, this causes repeated network calls to localhost, which can be slow or redundant.
**Action:** Implement memory caching (with TTL) for local discovery functions to avoid performance penalties.

## 2026-01-30 - Environment Variable Mapping
**Learning:** `resolveEnvApiKey` in `src/agents/model-auth.ts` uses a hardcoded `envMap`. New providers like `ollama` must be added there to support env vars like `OLLAMA_API_KEY`, otherwise they are ignored.
**Action:** Always check `src/agents/model-auth.ts` when adding new providers to ensure env var support.

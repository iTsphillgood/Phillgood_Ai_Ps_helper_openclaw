## 2026-01-30 - Environment Variable Resolution Regex
**Learning:** The `resolveEnvApiKeyVarName` function in `src/agents/models-config.providers.ts` parses the `source` property of the auth object using a regex that strictly expects "env: " or "shell env: " prefixes. Mocks must return sources matching this format (e.g., "env: OLLAMA_API_KEY") or resolution silently fails.
**Action:** When mocking `resolveEnvApiKey`, ensure the `source` property includes the required prefix.

## 2026-01-30 - Local Model Discovery Caching
**Learning:** `discoverOllamaModels` is called synchronously during configuration resolution, which can happen multiple times. Without caching, this causes redundant local network requests, slowing down CLI operations.
**Action:** Always wrap local discovery calls in a time-based cache (TTL) to prevent performance degradation.

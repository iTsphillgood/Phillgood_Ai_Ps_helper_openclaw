// Defaults for agent metadata when upstream does not supply them.
// Model id uses local Ollama catalog by default for cost-free, autonomous execution.
export const DEFAULT_PROVIDER = "ollama";
export const DEFAULT_MODEL = "llama3.2";
// Conservative fallback used when model metadata is unavailable.
export const DEFAULT_CONTEXT_TOKENS = 200_000;

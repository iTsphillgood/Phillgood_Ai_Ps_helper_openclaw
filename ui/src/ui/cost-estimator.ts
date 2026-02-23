export interface ModelCostConfig {
  input: number; // USD per 1M tokens
  output: number; // USD per 1M tokens
}

// Pricing as of late 2024
export const KNOWN_MODEL_COSTS: Record<string, ModelCostConfig> = {
  // OpenAI
  "gpt-4o": { input: 2.5, output: 10.0 },
  "gpt-4o-2024-05-13": { input: 5.0, output: 15.0 },
  "gpt-4o-2024-08-06": { input: 2.5, output: 10.0 },
  "gpt-4o-mini": { input: 0.15, output: 0.6 },
  "gpt-4-turbo": { input: 10.0, output: 30.0 },
  "gpt-4": { input: 30.0, output: 60.0 },
  "gpt-3.5-turbo": { input: 0.5, output: 1.5 },
  "o1-preview": { input: 15.0, output: 60.0 },
  "o1-mini": { input: 3.0, output: 12.0 },

  // Anthropic
  "claude-3-5-sonnet-20240620": { input: 3.0, output: 15.0 },
  "claude-3-5-sonnet-20241022": { input: 3.0, output: 15.0 },
  "claude-3-5-sonnet-latest": { input: 3.0, output: 15.0 },
  "claude-3-5-haiku-20241022": { input: 1.0, output: 5.0 }, // Check actual pricing
  "claude-3-opus-20240229": { input: 15.0, output: 75.0 },
  "claude-3-sonnet-20240229": { input: 3.0, output: 15.0 },
  "claude-3-haiku-20240307": { input: 0.25, output: 1.25 },

  // Google (approximate, often free tier complicates)
  "gemini-1.5-pro": { input: 3.5, output: 10.5 },
  "gemini-1.5-flash": { input: 0.35, output: 1.05 },

  // DeepSeek
  "deepseek-chat": { input: 0.14, output: 0.28 }, // extremely cheap
  "deepseek-coder": { input: 0.14, output: 0.28 },
};

const LOCAL_PROVIDERS = new Set(["ollama", "lm-studio", "local", "llama.cpp"]);

export function resolveModelCostConfig(
  model?: string,
  provider?: string,
): ModelCostConfig | undefined {
  if (!model) return undefined;

  // Local providers are free
  if (provider && LOCAL_PROVIDERS.has(provider.toLowerCase())) {
    return { input: 0, output: 0 };
  }

  // Exact match
  if (KNOWN_MODEL_COSTS[model]) {
    return KNOWN_MODEL_COSTS[model];
  }

  // Prefix match (e.g. "gpt-4o-2024-..." matches "gpt-4o" if we want, but safer to stick to known aliases)
  // Or check for "gpt-4o" in the string if it's a variant not listed?
  // For now, let's stick to exact matches or well-known aliases.

  // Common aliases
  if (model.startsWith("gpt-4o")) return KNOWN_MODEL_COSTS["gpt-4o"];
  if (model.startsWith("gpt-4-turbo")) return KNOWN_MODEL_COSTS["gpt-4-turbo"];
  if (model.includes("claude-3-5-sonnet")) return KNOWN_MODEL_COSTS["claude-3-5-sonnet-20240620"];
  if (model.includes("claude-3-opus")) return KNOWN_MODEL_COSTS["claude-3-opus-20240229"];
  if (model.includes("claude-3-haiku")) return KNOWN_MODEL_COSTS["claude-3-haiku-20240307"];

  return undefined;
}

export function estimateUsageCost(
  inputTokens: number,
  outputTokens: number,
  cost: ModelCostConfig,
): number {
  return (inputTokens * cost.input + outputTokens * cost.output) / 1_000_000;
}

export function formatUsd(cost: number): string {
  if (cost === 0) return "$0.00";
  if (cost < 0.01) return "<$0.01";
  return `$${cost.toFixed(2)}`;
}

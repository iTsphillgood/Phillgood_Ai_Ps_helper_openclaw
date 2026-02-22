import type { GatewaySessionRow } from "./types";

// Pricing per 1M tokens (Input, Output)
// Updated Feb 2025 based on public pricing
const PRICING: Record<string, [number, number]> = {
  // Anthropic
  "claude-3-5-sonnet-20241022": [3.0, 15.0],
  "claude-3-5-sonnet-20240620": [3.0, 15.0],
  "claude-3-5-sonnet": [3.0, 15.0],
  "claude-3-opus-20240229": [15.0, 75.0],
  "claude-3-opus": [15.0, 75.0],
  "claude-3-haiku-20240307": [0.25, 1.25],
  "claude-3-haiku": [0.25, 1.25],

  // OpenAI
  "gpt-4o": [2.5, 10.0],
  "gpt-4o-2024-08-06": [2.5, 10.0],
  "gpt-4o-2024-05-13": [5.0, 15.0],
  "gpt-4o-mini": [0.15, 0.6],
  "gpt-4-turbo": [10.0, 30.0],
  "gpt-3.5-turbo": [0.5, 1.5],

  // Google
  "gemini-1.5-pro": [3.5, 10.5],
  "gemini-1.5-flash": [0.075, 0.3],

  // DeepSeek
  "deepseek-reasoner": [0.55, 2.19], // cached hits are cheaper (0.14)
  "deepseek-chat": [0.14, 0.28], // cached hits 0.014
};

const LOCAL_PROVIDERS = new Set(["ollama", "lmstudio", "local", "test"]);

export function estimateCost(row: GatewaySessionRow): string | null {
  const provider = row.modelProvider?.toLowerCase().trim();
  const model = row.model?.toLowerCase().trim();

  if (!provider) return null;

  if (LOCAL_PROVIDERS.has(provider)) {
    return "Local"; // Indicates free/local run
  }

  // If no input/output breakdown, we can't estimate accurately
  if (row.inputTokens == null || row.outputTokens == null) {
    return null;
  }

  if (!model) return null;

  // Try to find matching pricing
  // We check for exact match or if the key is contained in the model name (simple heuristic)
  let prices: [number, number] | undefined = PRICING[model];

  if (!prices) {
    // Fallback heuristic: check if any pricing key is a substring of the model name
    // sorted by length desc to match most specific first
    const key = Object.keys(PRICING)
      .sort((a, b) => b.length - a.length)
      .find((k) => model.includes(k));
    if (key) prices = PRICING[key];
  }

  if (!prices) return null;

  const [inputPrice, outputPrice] = prices;
  const inputCost = (row.inputTokens / 1_000_000) * inputPrice;
  const outputCost = (row.outputTokens / 1_000_000) * outputPrice;
  const totalCost = inputCost + outputCost;

  if (totalCost < 0.01 && totalCost > 0) {
    return "<$0.01";
  }

  return `$${totalCost.toFixed(2)}`;
}

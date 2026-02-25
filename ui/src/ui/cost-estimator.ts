import type { GatewaySessionRow } from "./types";

// [input_per_million, output_per_million]
// Costs updated as of Jan 2026 (approx based on recent models)
const MODEL_COSTS: Record<string, { input: number; output: number }> = {
  // OpenAI
  "gpt-4o": { input: 2.5, output: 10.0 },
  "gpt-4o-2024-05-13": { input: 5.0, output: 15.0 },
  "gpt-4o-mini": { input: 0.15, output: 0.6 },
  "gpt-4-turbo": { input: 10.0, output: 30.0 },
  "gpt-3.5-turbo": { input: 0.5, output: 1.5 },
  "o1-preview": { input: 15.0, output: 60.0 },
  "o1-mini": { input: 3.0, output: 12.0 },

  // Anthropic
  "claude-3-5-sonnet-20240620": { input: 3.0, output: 15.0 },
  "claude-3-5-sonnet-latest": { input: 3.0, output: 15.0 },
  "claude-3-opus-20240229": { input: 15.0, output: 75.0 },
  "claude-3-haiku-20240307": { input: 0.25, output: 1.25 },
  "claude-3-5-haiku-latest": { input: 0.8, output: 4.0 },

  // Google
  "gemini-1.5-flash": { input: 0.075, output: 0.3 },
  "gemini-1.5-pro": { input: 1.25, output: 5.0 },
  "gemini-2.0-flash-exp": { input: 0.0, output: 0.0 }, // Currently free preview? Or assume some cost. Keep explicit 0 if free.

  // Perplexity (approx based on sonar-pro)
  "sonar-pro": { input: 3.0, output: 15.0 },
  "sonar": { input: 1.0, output: 5.0 },

  // Mistral
  "mistral-large-latest": { input: 2.0, output: 6.0 },
  "mistral-small-latest": { input: 0.2, output: 0.6 },
  "codestral-latest": { input: 1.0, output: 3.0 },
};

function isLocalProvider(provider?: string): boolean {
  if (!provider) return false;
  const p = provider.toLowerCase().trim();
  return (
    p === "ollama" ||
    p === "lmstudio" ||
    p === "local" ||
    p === "llama.cpp" ||
    p === "gpt4all" ||
    p.startsWith("local:")
  );
}

export function estimateSessionCost(row: GatewaySessionRow): string {
  const provider = row.modelProvider;

  if (isLocalProvider(provider)) {
    return "Free";
  }

  const model = row.model;
  if (!model) return "-";

  // Try exact match
  let cost = MODEL_COSTS[model];

  // Try fuzzy match if exact fails
  if (!cost) {
    const lower = model.toLowerCase();
    for (const [key, val] of Object.entries(MODEL_COSTS)) {
      if (lower.includes(key)) {
        cost = val;
        break;
      }
    }
  }

  if (!cost) {
    // If provider is explicitly known as expensive but model unknown, maybe warn?
    // For now, just return placeholder.
    return "-";
  }

  // If no usage data is present at all, return "-"
  if (row.totalTokens == null && row.inputTokens == null && row.outputTokens == null) {
    return "-";
  }

  // If both costs are 0 (e.g. preview models), return Free
  if (cost.input === 0 && cost.output === 0) {
      return "Free";
  }

  const input = row.inputTokens || 0;
  const output = row.outputTokens || 0;

  // If we have total tokens but no split, and cost is non-zero,
  // we can't be accurate. Returning "-" is safer than guessing.
  // Unless we assume input = total (worst case for cheap input models? No, output is usually more expensive).
  // Let's stick to requiring input/output for now, or total if input/output are 0 but total > 0.

  if (input === 0 && output === 0 && (row.totalTokens || 0) > 0) {
      return "-";
  }

  // Calculate
  const totalCost = (input * cost.input + output * cost.output) / 1_000_000;

  if (totalCost === 0) return "$0.00";
  if (totalCost < 0.01) return "<$0.01";

  return `$${totalCost.toFixed(2)}`;
}

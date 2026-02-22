import { describe, it, expect } from "vitest";
import { estimateCost } from "./cost-estimator";
import type { GatewaySessionRow } from "./types";

describe("estimateCost", () => {
  it("returns null for unknown provider", () => {
    const row = {
      modelProvider: "unknown-provider",
      model: "unknown-model",
      inputTokens: 1000,
      outputTokens: 1000,
    } as GatewaySessionRow;
    expect(estimateCost(row)).toBe(null);
  });

  it("returns 'Local' for local providers", () => {
    const row = {
      modelProvider: "ollama",
      model: "llama3",
      inputTokens: 1000,
      outputTokens: 1000,
    } as GatewaySessionRow;
    expect(estimateCost(row)).toBe("Local");
  });

  it("returns 'Local' for lmstudio", () => {
    const row = {
      modelProvider: "lmstudio",
      model: "llama3",
      inputTokens: 1000,
      outputTokens: 1000,
    } as GatewaySessionRow;
    expect(estimateCost(row)).toBe("Local");
  });

  it("returns formatted cost for known models (Claude 3.5 Sonnet)", () => {
    const row = {
      modelProvider: "anthropic",
      model: "claude-3-5-sonnet-20241022",
      inputTokens: 1_000_000, // $3.00
      outputTokens: 1_000_000, // $15.00
    } as GatewaySessionRow;
    // Total should be $18.00
    expect(estimateCost(row)).toBe("$18.00");
  });

  it("returns formatted cost for known models (GPT-4o)", () => {
    const row = {
      modelProvider: "openai",
      model: "gpt-4o",
      inputTokens: 1_000_000, // $2.50
      outputTokens: 1_000_000, // $10.00
    } as GatewaySessionRow;
    // Total should be $12.50
    expect(estimateCost(row)).toBe("$12.50");
  });

  it("returns <$0.01 for very low cost", () => {
    const row = {
      modelProvider: "anthropic",
      model: "claude-3-haiku",
      inputTokens: 100, // tiny
      outputTokens: 100, // tiny
    } as GatewaySessionRow;
    expect(estimateCost(row)).toBe("<$0.01");
  });

  it("handles model names with prefixes", () => {
    const row = {
      modelProvider: "anthropic",
      model: "anthropic/claude-3-5-sonnet-20241022",
      inputTokens: 1_000_000,
      outputTokens: 1_000_000,
    } as GatewaySessionRow;
    expect(estimateCost(row)).toBe("$18.00");
  });

  it("returns null if tokens are missing", () => {
    const row = {
      modelProvider: "anthropic",
      model: "claude-3-5-sonnet",
    } as GatewaySessionRow;
    expect(estimateCost(row)).toBe(null);
  });
});

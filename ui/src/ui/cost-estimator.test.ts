import { describe, it, expect } from "vitest";
import { estimateSessionCost } from "./cost-estimator";
import type { GatewaySessionRow } from "./types";

describe("estimateSessionCost", () => {
  it("returns 'Free' for local providers", () => {
    const row: GatewaySessionRow = {
      key: "test",
      kind: "direct",
      updatedAt: 0,
      modelProvider: "ollama",
    };
    expect(estimateSessionCost(row)).toBe("Free");

    expect(estimateSessionCost({ ...row, modelProvider: "lmstudio" })).toBe("Free");
    expect(estimateSessionCost({ ...row, modelProvider: "local" })).toBe("Free");
    expect(estimateSessionCost({ ...row, modelProvider: "local:mac" })).toBe("Free");
  });

  it("calculates cost for known models", () => {
    const row: GatewaySessionRow = {
      key: "test",
      kind: "direct",
      updatedAt: 0,
      modelProvider: "openai",
      model: "gpt-4o",
      inputTokens: 1000,
      outputTokens: 1000,
    };
    // Input: 1000 * 2.5 / 1M = 0.0025
    // Output: 1000 * 10.0 / 1M = 0.01
    // Total: 0.0125 -> $0.01 (rounded to 2 decimals? No, fixed to 2 decimals)
    // 0.0125.toFixed(2) is "0.01"

    expect(estimateSessionCost(row)).toBe("$0.01");

    // Test exact zero
    expect(estimateSessionCost({ ...row, inputTokens: 0, outputTokens: 0 })).toBe("$0.00");

    // Test tiny amount
    // Input: 1 * 2.5 / 1M = 0.0000025
    // Output: 1 * 10.0 / 1M = 0.00001
    // Total: < 0.01
    expect(estimateSessionCost({ ...row, inputTokens: 1, outputTokens: 1 })).toBe("<$0.01");
  });

  it("handles fuzzy model matching", () => {
    const row: GatewaySessionRow = {
      key: "test",
      kind: "direct",
      updatedAt: 0,
      modelProvider: "openai",
      model: "gpt-4o-2024-08-06", // Should match gpt-4o
      inputTokens: 1000000,
      outputTokens: 1000000,
    };
    // Input: 1M * 2.5 / 1M = 2.5
    // Output: 1M * 10.0 / 1M = 10.0
    // Total: 12.50
    expect(estimateSessionCost(row)).toBe("$12.50");
  });

  it("returns '-' for unknown models", () => {
    const row: GatewaySessionRow = {
      key: "test",
      kind: "direct",
      updatedAt: 0,
      modelProvider: "unknown",
      model: "super-secret-model",
      inputTokens: 1000,
      outputTokens: 1000,
    };
    expect(estimateSessionCost(row)).toBe("-");
  });

  it("returns '-' if tokens are missing", () => {
    const row: GatewaySessionRow = {
      key: "test",
      kind: "direct",
      updatedAt: 0,
      modelProvider: "openai",
      model: "gpt-4o",
      // No input/output tokens
    };
    expect(estimateSessionCost(row)).toBe("-");
  });

  it("returns 'Free' for free models (if any)", () => {
      // Assuming gemini-2.0-flash-exp is free
      const row: GatewaySessionRow = {
        key: "test",
        kind: "direct",
        updatedAt: 0,
        modelProvider: "google",
        model: "gemini-2.0-flash-exp",
        inputTokens: 1000,
        outputTokens: 1000,
      };
      expect(estimateSessionCost(row)).toBe("Free");
  });
});

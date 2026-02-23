import { describe, it, expect } from "vitest";
import type { GatewaySessionRow } from "./types";
import { formatSessionTokens } from "./presenter";

describe("formatSessionTokens", () => {
  const baseRow: GatewaySessionRow = {
    key: "test",
    kind: "direct",
    updatedAt: 0,
  };

  it("formats tokens only when no cost config available", () => {
    const row: GatewaySessionRow = {
      ...baseRow,
      totalTokens: 1500,
      contextTokens: 500,
      model: "unknown-model",
      modelProvider: "unknown",
    };
    expect(formatSessionTokens(row)).toBe("1500 / 500");
  });

  it("formats tokens and cost for known model", () => {
    const row: GatewaySessionRow = {
      ...baseRow,
      totalTokens: 2000,
      contextTokens: 0,
      inputTokens: 1000,
      outputTokens: 1000,
      model: "gpt-4o", // $2.5 in, $10 out => $2.5 + $10 = $12.5 per M => 0.0025 + 0.01 = $0.0125
      modelProvider: "openai",
    };
    // 1000/1M * 2.5 + 1000/1M * 10 = 0.0025 + 0.01 = 0.0125 -> $0.01
    expect(formatSessionTokens(row)).toBe("2000 ($0.01)");
  });

  it("formats tokens and $0.00 for local provider", () => {
    const row: GatewaySessionRow = {
      ...baseRow,
      totalTokens: 2000,
      contextTokens: 0,
      inputTokens: 1000,
      outputTokens: 1000,
      model: "llama3",
      modelProvider: "ollama",
    };
    expect(formatSessionTokens(row)).toBe("2000 ($0.00)");
  });

  it("handles missing token breakdown", () => {
    const row: GatewaySessionRow = {
      ...baseRow,
      totalTokens: 2000,
      model: "gpt-4o",
      // input/output missing
    };
    expect(formatSessionTokens(row)).toBe("2000");
  });
});

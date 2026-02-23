import { describe, it, expect } from "vitest";
import { resolveModelCostConfig, estimateUsageCost, formatUsd } from "./cost-estimator";

describe("resolveModelCostConfig", () => {
  it("resolves exact matches", () => {
    const config = resolveModelCostConfig("gpt-4o");
    expect(config).toEqual({ input: 2.5, output: 10.0 });
  });

  it("resolves prefix matches", () => {
    const config = resolveModelCostConfig("gpt-4o-2024-05-13");
    expect(config).toEqual({ input: 5.0, output: 15.0 });
  });

  it("resolves partial matches", () => {
    // "gpt-4o-random-suffix" -> startsWith("gpt-4o") -> gpt-4o price
    const config = resolveModelCostConfig("gpt-4o-custom");
    expect(config).toEqual({ input: 2.5, output: 10.0 });
  });

  it("resolves local providers as free", () => {
    const config = resolveModelCostConfig("llama3", "ollama");
    expect(config).toEqual({ input: 0, output: 0 });
  });

  it("returns undefined for unknown models", () => {
    const config = resolveModelCostConfig("unknown-model");
    expect(config).toBeUndefined();
  });
});

describe("estimateUsageCost", () => {
  it("calculates cost correctly", () => {
    const cost = { input: 10, output: 30 }; // $10/M input, $30/M output
    // 1M input, 1M output => $10 + $30 = $40
    expect(estimateUsageCost(1_000_000, 1_000_000, cost)).toBe(40);
    // 500k input, 0 output => $5
    expect(estimateUsageCost(500_000, 0, cost)).toBe(5);
  });
});

describe("formatUsd", () => {
  it("formats zero cost", () => {
    expect(formatUsd(0)).toBe("$0.00");
  });

  it("formats small cost", () => {
    expect(formatUsd(0.005)).toBe("<$0.01");
  });

  it("formats regular cost", () => {
    expect(formatUsd(0.05)).toBe("$0.05");
    expect(formatUsd(1.23)).toBe("$1.23");
  });
});

import { describe, it, expect } from "vitest";
import { formatCost } from "./usage-metrics.ts";

describe("formatCost", () => {
  it("formats positive numbers with decimals", () => {
    expect(formatCost(12.345)).toBe("$12.35");
  });

  it("formats zero as Free", () => {
    expect(formatCost(0)).toBe("Free");
  });
});

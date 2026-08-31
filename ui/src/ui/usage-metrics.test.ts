import { describe, it, expect } from "vitest";
import { formatCost } from "./views/usage-metrics.ts";

describe("formatCost", () => {
  it("formats positive numbers", () => {
    expect(formatCost(1.234)).toBe("$1.23");
  });

  it("formats zero as Free", () => {
    expect(formatCost(0)).toBe("Free");
  });
});

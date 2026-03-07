import { describe, expect, it } from "vitest";
import { formatSessionTokens } from "./presenter";

describe("formatSessionTokens", () => {
  it("formats token counts properly", () => {
    expect(formatSessionTokens({ totalTokens: 100 } as any)).toBe("100");
    expect(formatSessionTokens({ totalTokens: 1234 } as any)).toBe("1.2k");
    expect(formatSessionTokens({ totalTokens: 1234, contextTokens: 2500 } as any)).toBe("1.2k / 2.5k");
    expect(formatSessionTokens({ totalTokens: 2_000_000, contextTokens: 4_500_000 } as any)).toBe("2.0m / 4.5m");
  });
});

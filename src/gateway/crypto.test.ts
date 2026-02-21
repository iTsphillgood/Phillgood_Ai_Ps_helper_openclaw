import { describe, expect, test } from "vitest";
import { secureCompare } from "./crypto.js";

describe("secureCompare", () => {
  test("returns true for identical strings", () => {
    expect(secureCompare("secret-token", "secret-token")).toBe(true);
    expect(secureCompare("", "")).toBe(true);
  });

  test("returns false for different strings of same length", () => {
    expect(secureCompare("secret-token", "secret-tokan")).toBe(false);
    expect(secureCompare("a", "b")).toBe(false);
  });

  test("returns false for strings of different length", () => {
    expect(secureCompare("secret", "secret1")).toBe(false);
    expect(secureCompare("secret", "")).toBe(false);
  });

  test("handles special characters", () => {
    expect(secureCompare("🔥", "🔥")).toBe(true);
    expect(secureCompare("🔥", "❄️")).toBe(false);
  });
});

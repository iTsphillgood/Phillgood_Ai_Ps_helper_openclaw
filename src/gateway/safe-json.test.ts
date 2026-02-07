import { describe, expect, test } from "vitest";
import { safeJsonStringify } from "./safe-json.js";

describe("safeJsonStringify", () => {
  test("escapes <, >, /, \\u2028, \\u2029", () => {
    expect(safeJsonStringify("</script>")).toBe(`"\\u003c\\u002fscript\\u003e"`);
    expect(safeJsonStringify("<script>")).toBe(`"\\u003cscript\\u003e"`);
    expect(safeJsonStringify("\u2028")).toBe(`"\\u2028"`);
    expect(safeJsonStringify("\u2029")).toBe(`"\\u2029"`);
  });

  test("escapes dangerous characters in objects", () => {
    const input = {
      html: "<img src=x onerror=alert(1)>",
      separator: "\u2028",
    };
    const expected = `{"html":"\\u003cimg src=x onerror=alert(1)\\u003e","separator":"\\u2028"}`;
    expect(safeJsonStringify(input)).toBe(expected);
  });

  test("handles undefined", () => {
    expect(safeJsonStringify(undefined)).toBe("undefined");
  });

  test("handles normal strings", () => {
    expect(safeJsonStringify("hello")).toBe(`"hello"`);
  });
});

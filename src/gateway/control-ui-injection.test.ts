import { describe, expect, it } from "vitest";
import { injectControlUiConfig, safeJsonStringify } from "./control-ui.js";

describe("safeJsonStringify", () => {
  it("escapes HTML characters", () => {
    expect(safeJsonStringify("</script>")).toBe(`"\\u003c\\u002fscript\\u003e"`);
  });

  it("handles undefined", () => {
    expect(safeJsonStringify(undefined)).toBe("undefined");
  });
});

describe("injectControlUiConfig", () => {
  it("prevents XSS via assistantName", () => {
    const html = "<html><head></head><body></body></html>";
    const maliciousName = "</script><script>alert(1)</script>";
    const result = injectControlUiConfig(html, {
      basePath: "",
      assistantName: maliciousName,
    });

    // Check for the fix: The closing script tag should be escaped
    expect(result).not.toContain(`"${maliciousName}"`);
    // Unicode escape sequence for </script>
    // JSON.stringify adds quotes, and safeJsonStringify escapes internal chars.
    // The output should be: "\u003c\u002fscript\u003e\u003cscript\u003ealert(1)\u003c\u002fscript\u003e"
    const safeName = "\\u003c\\u002fscript\\u003e\\u003cscript\\u003ealert(1)\\u003c\\u002fscript\\u003e";
    expect(result).toContain(`window.__OPENCLAW_ASSISTANT_NAME__="${safeName}"`);
  });
});

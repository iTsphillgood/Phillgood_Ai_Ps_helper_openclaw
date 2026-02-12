import { describe, expect, it } from "vitest";
import { injectControlUiConfig } from "./control-ui.js";

describe("injectControlUiConfig", () => {
  it("prevents XSS by escaping HTML tags in injected config", () => {
    const html = "<html><head></head><body></body></html>";
    const maliciousName = "</script><script>alert('XSS')</script>";

    const result = injectControlUiConfig(html, {
      basePath: "/ui",
      assistantName: maliciousName,
    });

    // Verify fix: The raw closing script tag should NOT be present
    expect(result).not.toContain(maliciousName);

    // The escaped version should be present
    // < becomes \u003c, > becomes \u003e, / becomes \u002f
    // So "</script><script>alert('XSS')</script>" becomes:
    // "\u003c\u002fscript\u003e\u003cscript\u003ealert('XSS')\u003c\u002fscript\u003e"
    const expectedEscaped = "\\u003c\\u002fscript\\u003e\\u003cscript\\u003ealert('XSS')\\u003c\\u002fscript\\u003e";
    expect(result).toContain(expectedEscaped);
  });
});

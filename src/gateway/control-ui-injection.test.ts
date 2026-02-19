import { describe, expect, it } from "vitest";
import { injectControlUiConfig } from "./control-ui.js";

describe("injectControlUiConfig", () => {
  it("prevents XSS injection via assistantName", () => {
    const html = "<html><head></head><body></body></html>";
    // Using single quotes inside the script to avoid JSON escaping issues in the assertion
    const maliciousName = "</script><script>alert('XSS')</script>";

    const injected = injectControlUiConfig(html, {
      basePath: "/ui",
      assistantName: maliciousName,
    });

    // The output should NOT contain the raw malicious script tag
    expect(injected).not.toContain(maliciousName);

    // It should contain the escaped version
    // < becomes \u003c, > becomes \u003e
    const expectedEscaped = "\\u003c/script\\u003e\\u003cscript\\u003ealert('XSS')\\u003c/script\\u003e";
    expect(injected).toContain(expectedEscaped);
  });
});

import { describe, expect, it } from "vitest";
import { _injectControlUiConfig } from "./control-ui.js";

describe("injectControlUiConfig security", () => {
  it("prevents XSS injection in assistant name", () => {
    const html = "<html><head></head><body></body></html>";
    const maliciousName = '</script><script>alert("XSS")</script>';

    const output = _injectControlUiConfig(html, {
      basePath: "/ui",
      assistantName: maliciousName,
    });

    // The raw closing script tag should not be present in the output
    expect(output).not.toContain('</script><script>alert("XSS")</script>');

    // Ideally it should be escaped
    expect(output).toContain('\\u003c/script\\u003e\\u003cscript\\u003ealert(\\"XSS\\")\\u003c/script\\u003e');
  });

  it("prevents XSS injection in assistant avatar", () => {
    const html = "<html><head></head><body></body></html>";
    const maliciousAvatar = '"><img src=x onerror=alert(1)>';

    const output = _injectControlUiConfig(html, {
      basePath: "/ui",
      assistantAvatar: maliciousAvatar,
    });

    expect(output).not.toContain('"><img src=x onerror=alert(1)>');
  });

  it("handles U+2028 and U+2029 line separators correctly", () => {
    const html = "<html><head></head><body></body></html>";
    const trickyName = "Line\u2028Separator";

    const output = _injectControlUiConfig(html, {
      basePath: "/ui",
      assistantName: trickyName,
    });

    // JSON.stringify leaves these raw, which is invalid in JS string literals
    // We want them escaped
    expect(output).not.toContain('\u2028');
    expect(output).toContain('\\u2028');
  });
});

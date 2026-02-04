import { describe, expect, it } from "vitest";
import { injectControlUiConfig } from "./control-ui.js";

describe("injectControlUiConfig XSS Prevention", () => {
  it("escapes HTML tags in assistant name", () => {
    const malicious = '</script><script>alert("XSS")</script>';
    const html = "<html><head></head><body></body></html>";
    const result = injectControlUiConfig(html, {
      basePath: "/ui",
      assistantName: malicious,
    });

    // The output should NOT contain the raw closing script tag which allows breaking out of the JS string.
    expect(result).not.toContain("</script><script>");

    // It should contain the escaped version (note: forward slash is also escaped)
    expect(result).toContain("\\u003c\\u002fscript\\u003e");
  });

  it("escapes HTML tags in assistant avatar", () => {
    const malicious = '"><img src=x onerror=alert(1)>';
    const html = "<html><head></head><body></body></html>";
    const result = injectControlUiConfig(html, {
      basePath: "/ui",
      assistantAvatar: malicious,
    });

    // Should be escaped
    expect(result).toContain("\\u003e");
    expect(result).not.toContain("\">");
  });
});

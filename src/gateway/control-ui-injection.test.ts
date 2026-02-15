import { describe, expect, it } from "vitest";
import { injectControlUiConfig } from "./control-ui.js";

describe("injectControlUiConfig", () => {
  const htmlTemplate = "<html><head></head><body></body></html>";

  it("should prevent XSS in assistantName", () => {
    const maliciousName = '</script><script>alert("xss")</script>';
    const result = injectControlUiConfig(htmlTemplate, {
      basePath: "/ui",
      assistantName: maliciousName,
    });

    // The script tag should be closed properly
    expect(result).toContain(
      'window.__OPENCLAW_ASSISTANT_NAME__="\\u003c/script\\u003e\\u003cscript\\u003ealert(\\"xss\\")\\u003c/script\\u003e"',
    );
    // It should NOT contain the raw malicious script
    expect(result).not.toContain(maliciousName);
  });

  it("should prevent XSS in assistantAvatar", () => {
    const maliciousAvatar = '"><img src=x onerror=alert(1)>';
    const result = injectControlUiConfig(htmlTemplate, {
      basePath: "/ui",
      assistantAvatar: maliciousAvatar,
    });

    // Expecting quotes to be escaped by JSON.stringify (\") and > to be escaped by safeJsonStringify (\u003e)
    expect(result).toContain(
      'window.__OPENCLAW_ASSISTANT_AVATAR__="\\"\\u003e\\u003cimg src=x onerror=alert(1)\\u003e"',
    );
    expect(result).not.toContain(maliciousAvatar);
  });

  it("should prevent XSS in basePath", () => {
    const maliciousBasePath = '"; alert(1); "';
    const result = injectControlUiConfig(htmlTemplate, {
      basePath: maliciousBasePath,
    });

    expect(result).toContain(
      'window.__OPENCLAW_CONTROL_UI_BASE_PATH__="\\"; alert(1); \\""',
    );
    expect(result).not.toContain(maliciousBasePath);
  });
});

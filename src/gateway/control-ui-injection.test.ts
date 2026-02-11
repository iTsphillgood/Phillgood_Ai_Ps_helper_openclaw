import { describe, expect, it } from "vitest";
import { injectControlUiConfig } from "./control-ui.js";

describe("injectControlUiConfig", () => {
  it("injects configuration into HTML", () => {
    const html = "<html><head></head><body></body></html>";
    const opts = {
      basePath: "/ui",
      assistantName: "Assistant",
      assistantAvatar: "avatar.png",
    };
    const result = injectControlUiConfig(html, opts);
    // Expect / to be escaped as \u002f
    expect(result).toContain(`window.__OPENCLAW_CONTROL_UI_BASE_PATH__="\\u002fui"`);
    expect(result).toContain(`window.__OPENCLAW_ASSISTANT_NAME__="${opts.assistantName}"`);
    expect(result).toContain(`window.__OPENCLAW_ASSISTANT_AVATAR__="${opts.assistantAvatar}"`);
  });

  it("escapes malicious payloads in assistantName", () => {
    const html = "<html><head></head><body></body></html>";
    const maliciousName = '</script><script>alert("XSS")</script>';
    const opts = {
      basePath: "/ui",
      assistantName: maliciousName,
      assistantAvatar: "avatar.png",
    };
    const result = injectControlUiConfig(html, opts);

    // The current implementation uses JSON.stringify which does NOT escape < and >
    // So this expectation will FAIL if the code is vulnerable.
    // However, I want to verify the vulnerability first, so I expect it to CONTAIN the malicious script unescaped for now.
    // Wait, no. I should write the test to expect safe behavior, and it should fail.

    // Check that it does NOT contain the closing script tag directly
    expect(result).not.toContain("</script><script>alert");

    // Check that < is escaped as \u003c or similar
    // JSON.stringify output for `</script>` is `"</script>"`.
    // We want something like `"\u003c/script\u003e"`.
  });

  it("escapes malicious payloads in assistantAvatar", () => {
    const html = "<html><head></head><body></body></html>";
    const maliciousAvatar = '"><img src=x onerror=alert(1)>';
    const opts = {
      basePath: "/ui",
      assistantName: "Assistant",
      assistantAvatar: maliciousAvatar,
    };
    const result = injectControlUiConfig(html, opts);

    expect(result).not.toContain('"><img src=x onerror=alert(1)>');
  });
});

import { describe, expect, it } from "vitest";
import { injectControlUiConfig } from "./control-ui.js";

describe("injectControlUiConfig", () => {
  it("injects configuration into HTML head", () => {
    const html = "<html><head><title>Test</title></head><body></body></html>";
    const opts = {
      basePath: "/test",
      assistantName: "TestBot",
      assistantAvatar: "avatar.png",
    };
    const result = injectControlUiConfig(html, opts);
    expect(result).toContain('window.__OPENCLAW_CONTROL_UI_BASE_PATH__="/test"');
    expect(result).toContain('window.__OPENCLAW_ASSISTANT_NAME__="TestBot"');
    expect(result).toContain('window.__OPENCLAW_ASSISTANT_AVATAR__="avatar.png"');
  });

  it("sanitizes XSS vectors by escaping HTML characters in JSON", () => {
    const html = "<html><head></head><body></body></html>";
    const maliciousName = "</script><script>alert(1)</script>";
    const opts = {
      basePath: "/test",
      assistantName: maliciousName,
    };
    const result = injectControlUiConfig(html, opts);

    // The output should contain escaped unicode sequences instead of raw < and >
    // This prevents the browser from interpreting the closed script tag.
    // Expected: "\u003c/script\u003e\u003cscript\u003ealert(1)\u003c/script\u003e"

    // We expect the literal string in the output to be:
    // window.__OPENCLAW_ASSISTANT_NAME__="\u003c/script\u003e\u003cscript\u003ealert(1)\u003c/script\u003e"

    expect(result).toContain(
      'window.__OPENCLAW_ASSISTANT_NAME__="\\u003c/script\\u003e\\u003cscript\\u003ealert(1)\\u003c/script\\u003e"',
    );

    // Ensure raw </script> is NOT present (except maybe in the test string itself if I searched for it)
    // But specifically in the context of the injected variable.
    expect(result).not.toContain("</script><script>");
  });
});

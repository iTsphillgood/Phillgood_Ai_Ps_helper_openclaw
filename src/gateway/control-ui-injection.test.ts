import { describe, expect, it } from "vitest";
import { injectControlUiConfig } from "./control-ui.js";

describe("injectControlUiConfig", () => {
  it("sanitizes XSS vectors in assistantName", () => {
    const html = "<html><head></head><body></body></html>";
    const malicious = '</script><script>alert(1)</script>';
    const injected = injectControlUiConfig(html, {
      basePath: "/",
      assistantName: malicious,
    });

    // The raw string "</script>" must not appear in the output because it closes the script tag.
    // JSON.stringify emits it as-is, which allows the browser to interpret it as a tag closer.
    expect(injected).not.toContain(`"${malicious}"`);
  });

  it("sanitizes XSS vectors in assistantAvatar", () => {
    const html = "<html><head></head><body></body></html>";
    const malicious = '</script><script>alert(1)</script>';
    const injected = injectControlUiConfig(html, {
      basePath: "/",
      assistantAvatar: malicious,
    });

    expect(injected).not.toContain(`"${malicious}"`);
  });
});

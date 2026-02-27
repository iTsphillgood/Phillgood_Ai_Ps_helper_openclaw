import { describe, expect, it } from "vitest";
import { _injectControlUiConfig } from "./control-ui.js";

describe("control-ui security", () => {
  describe("injectControlUiConfig", () => {
    it("escapes malicious scripts in assistant name", () => {
      const maliciousName = '</script><script>alert("XSS")</script>';
      const html = "<html><head></head><body></body></html>";

      const injected = _injectControlUiConfig(html, {
        basePath: "/ui",
        assistantName: maliciousName,
        assistantAvatar: "default.png",
      });

      // The raw script tag should NOT be present
      expect(injected).not.toContain(maliciousName);

      // The characters should be escaped
      // The actual implementation outputs lower case unicode escapes: \u003c/script\u003e
      // We need to match exactly what safeJsonStringify produces.
      expect(injected).toContain('\\u003c\\u002fscript\\u003e');
    });

    it("escapes malicious scripts in avatar URL", () => {
      const maliciousAvatar = '"><script>alert(1)</script>';
      const html = "<html><head></head><body></body></html>";

      const injected = _injectControlUiConfig(html, {
        basePath: "/ui",
        assistantName: "Bot",
        assistantAvatar: maliciousAvatar,
      });

      expect(injected).not.toContain(maliciousAvatar);
      // Double quote should be escaped or effectively neutralized in JSON context,
      // but strictly speaking JSON.stringify handles quotes.
      // The critical part for XSS in <script> context is preventing breaking out of the script tag.
      // So let's check for script tag breaking.
      const breakOut = '</script><script>alert(1)</script>';
      const injectedBreak = _injectControlUiConfig(html, {
        basePath: "/ui",
        assistantName: "Bot",
        assistantAvatar: breakOut,
      });

      expect(injectedBreak).not.toContain(breakOut);
      expect(injectedBreak).toContain('\\u003c\\u002fscript\\u003e');
    });
  });
});

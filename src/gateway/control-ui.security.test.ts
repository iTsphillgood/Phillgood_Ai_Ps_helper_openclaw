import { describe, expect, it } from "vitest";
import { _injectControlUiConfig } from "./control-ui.js";

describe("Control UI XSS Prevention", () => {
  it("escapes HTML-sensitive characters in injected JSON", () => {
    const maliciousName = "Assistant </script><script>alert('XSS')</script>";
    const html = "<html><head></head><body></body></html>";
    const injected = _injectControlUiConfig(html, {
      basePath: "",
      assistantName: maliciousName,
    });

    expect(injected).not.toContain("</script><script>alert('XSS')</script>");
    expect(injected).toContain("\\u003c/script\\u003e\\u003cscript\\u003ealert('XSS')\\u003c/script\\u003e");
  });
});

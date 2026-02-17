import { describe, expect, it } from "vitest";
import { injectControlUiConfig } from "./control-ui.js";

describe("Control UI Injection", () => {
  it("prevents XSS vulnerability with safe JSON stringify", () => {
    const html = "<html><head></head><body></body></html>";
    const maliciousName = '</script><script>alert(1)</script>';
    const opts = {
      basePath: "/ui",
      assistantName: maliciousName,
    };

    const result = injectControlUiConfig(html, opts);

    // The malicious payload </script><script> should NOT be present in raw form.
    expect(result).not.toContain('</script><script>');

    // The malicious characters should be escaped.
    expect(result).toContain('\\u003c/script\\u003e');
    expect(result).toContain('\\u003cscript\\u003ealert(1)\\u003c/script\\u003e');
  });
});

import { describe, expect, it } from "vitest";
import { injectControlUiConfig } from "./control-ui.js";

describe("injectControlUiConfig", () => {
  it("escapes XSS vectors in assistantName", () => {
    const html = "<head></head><body></body>";
    const maliciousName = "</script><script>alert(1)</script>";
    const result = injectControlUiConfig(html, {
      basePath: "/ui",
      assistantName: maliciousName,
    });

    // We expect the script tag to be escaped so that the browser does not interpret it as closing the script block
    expect(result).not.toContain("</script><script>alert(1)</script>");
    expect(result).toContain("\\u003c\\u002fscript\\u003e\\u003cscript\\u003ealert(1)\\u003c\\u002fscript\\u003e");
  });
});

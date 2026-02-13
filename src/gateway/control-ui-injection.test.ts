import { describe, expect, it } from "vitest";
import { injectControlUiConfig } from "./control-ui.js";

describe("injectControlUiConfig", () => {
  it("prevents XSS via assistant name", () => {
    // Malicious payload that attempts to close the script tag and execute code
    const maliciousName = '</script><script>alert("XSS")</script>';
    const html = "<html><head></head><body></body></html>";

    const result = injectControlUiConfig(html, {
      basePath: "/ui",
      assistantName: maliciousName,
    });

    // The result should NOT contain the raw unescaped closing script tag
    // inside the string literal assignment.
    // If vulnerable, JSON.stringify produces "</script>..." which closes the script block.
    // We want to ensure that the output is safe.

    // Check that we don't have the sequence that breaks out of the script tag
    // Specifically, </script> should be escaped.
    expect(result).not.toContain("</script><script>");

    // Check that we DO have the escaped version (approximate check)
    // We expect < to be escaped as \u003c and / as \u002f
    expect(result).toContain("\\u003c\\u002fscript\\u003e");
  });

  it("prevents XSS via assistant avatar", () => {
    const maliciousAvatar = '"><img src=x onerror=alert(1)>';
    const html = "<html><head></head><body></body></html>";

    const result = injectControlUiConfig(html, {
      basePath: "/ui",
      assistantAvatar: maliciousAvatar,
    });

    // Check that double quotes are escaped (JSON.stringify does this by default,
    // but < and > should also be escaped for defense in depth in HTML context)
    expect(result).toContain("\\u003e");
    expect(result).toContain("\\u003c");
  });
});

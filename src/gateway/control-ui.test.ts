import { describe, expect, it } from "vitest";
import { injectControlUiConfig, safeJsonStringify } from "./control-ui.js";
import {
  buildControlUiAvatarUrl,
  normalizeControlUiBasePath,
  resolveAssistantAvatarUrl,
} from "./control-ui-shared.js";

describe("resolveAssistantAvatarUrl", () => {
  it("normalizes base paths", () => {
    expect(normalizeControlUiBasePath()).toBe("");
    expect(normalizeControlUiBasePath("")).toBe("");
    expect(normalizeControlUiBasePath(" ")).toBe("");
    expect(normalizeControlUiBasePath("/")).toBe("");
    expect(normalizeControlUiBasePath("ui")).toBe("/ui");
    expect(normalizeControlUiBasePath("/ui/")).toBe("/ui");
  });

  it("builds avatar URLs", () => {
    expect(buildControlUiAvatarUrl("", "main")).toBe("/avatar/main");
    expect(buildControlUiAvatarUrl("/ui", "main")).toBe("/ui/avatar/main");
  });

  it("keeps remote and data URLs", () => {
    expect(
      resolveAssistantAvatarUrl({
        avatar: "https://example.com/avatar.png",
        agentId: "main",
        basePath: "/ui",
      }),
    ).toBe("https://example.com/avatar.png");
    expect(
      resolveAssistantAvatarUrl({
        avatar: "data:image/png;base64,abc",
        agentId: "main",
        basePath: "/ui",
      }),
    ).toBe("data:image/png;base64,abc");
  });

  it("prefixes basePath for /avatar endpoints", () => {
    expect(
      resolveAssistantAvatarUrl({
        avatar: "/avatar/main",
        agentId: "main",
        basePath: "/ui",
      }),
    ).toBe("/ui/avatar/main");
    expect(
      resolveAssistantAvatarUrl({
        avatar: "/ui/avatar/main",
        agentId: "main",
        basePath: "/ui",
      }),
    ).toBe("/ui/avatar/main");
  });

  it("maps local avatar paths to the avatar endpoint", () => {
    expect(
      resolveAssistantAvatarUrl({
        avatar: "avatars/me.png",
        agentId: "main",
        basePath: "/ui",
      }),
    ).toBe("/ui/avatar/main");
    expect(
      resolveAssistantAvatarUrl({
        avatar: "avatars/profile",
        agentId: "main",
        basePath: "/ui",
      }),
    ).toBe("/ui/avatar/main");
  });

  it("leaves local paths untouched when agentId is missing", () => {
    expect(
      resolveAssistantAvatarUrl({
        avatar: "avatars/me.png",
        basePath: "/ui",
      }),
    ).toBe("avatars/me.png");
  });

  it("keeps short text avatars", () => {
    expect(
      resolveAssistantAvatarUrl({
        avatar: "PS",
        agentId: "main",
        basePath: "/ui",
      }),
    ).toBe("PS");
  });
});

describe("safeJsonStringify", () => {
  it("escapes HTML characters", () => {
    // Note: backslashes in expect string are for JS string escaping.
    // The actual output string should contain literal \u003c etc.
    // JSON.stringify("</script>") -> "</script>"
    // safe -> "\u003c\u002fscript\u003e"
    expect(safeJsonStringify("</script>")).toBe('"\\u003c\\u002fscript\\u003e"');
    expect(safeJsonStringify("< > /")).toBe('"\\u003c \\u003e \\u002f"');
  });

  it("escapes line separators", () => {
    expect(safeJsonStringify("\u2028")).toBe('"\\u2028"');
    expect(safeJsonStringify("\u2029")).toBe('"\\u2029"');
  });

  it("handles objects", () => {
    expect(safeJsonStringify({ a: "<" })).toBe('{"a":"\\u003c"}');
  });
});

describe("injectControlUiConfig", () => {
  it("injects config safely", () => {
    const html = "<html><head></head><body></body></html>";
    const opts = {
      basePath: "/ui",
      assistantName: "</script><script>alert(1)</script>",
    };
    const result = injectControlUiConfig(html, opts);
    // The injected script block should contain the escaped string
    expect(result).toContain(
      'window.__OPENCLAW_ASSISTANT_NAME__="\\u003c\\u002fscript\\u003e\\u003cscript\\u003ealert(1)\\u003c\\u002fscript\\u003e"',
    );
    // It should NOT contain the raw closing script tag which would break out of the script block
    expect(result).not.toContain('window.__OPENCLAW_ASSISTANT_NAME__="</script>');
  });
});

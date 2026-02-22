import { describe, expect, it } from "vitest";
import { _injectControlUiConfig } from "./control-ui.js";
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

describe("injectControlUiConfig", () => {
  it("injects configuration safely", () => {
    const html = "<html><head></head><body></body></html>";
    const result = _injectControlUiConfig(html, {
      basePath: "/ui",
      assistantName: "My Assistant",
      assistantAvatar: "avatar.png",
    });
    expect(result).toContain('window.__OPENCLAW_CONTROL_UI_BASE_PATH__="/ui"');
    expect(result).toContain('window.__OPENCLAW_ASSISTANT_NAME__="My Assistant"');
    expect(result).toContain('window.__OPENCLAW_ASSISTANT_AVATAR__="avatar.png"');
  });

  it("escapes XSS payloads in assistant name", () => {
    const html = "<html><head></head><body></body></html>";
    const maliciousName = '</script><script>alert("XSS")</script>';
    const result = _injectControlUiConfig(html, {
      basePath: "/ui",
      assistantName: maliciousName,
    });
    // Should NOT contain the raw malicious payload
    expect(result).not.toContain(maliciousName);
    // Should contain escaped version
    expect(result).toContain(
      'window.__OPENCLAW_ASSISTANT_NAME__="\\u003c/script\\u003e\\u003cscript\\u003ealert(\\"XSS\\")\\u003c/script\\u003e"',
    );
  });
});

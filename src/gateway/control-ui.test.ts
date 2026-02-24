import { describe, expect, it } from "vitest";
import { _injectControlUiConfig, handleControlUiHttpRequest } from "./control-ui.js";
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

describe("control-ui XSS", () => {
  it("prevents script injection in assistantName", () => {
    const maliciousPayload = "</script><script>alert('XSS')</script>";
    const html = "<html><head></head><body></body></html>";
    const result = _injectControlUiConfig(html, {
      basePath: "/",
      assistantName: maliciousPayload,
    });

    // The malicious payload should be escaped so it doesn't break out of the script tag.
    // If it's not escaped, the exact string will be present in the HTML, terminating the script block early.
    expect(result).not.toContain(maliciousPayload);
  });

  it("prevents script injection in assistantAvatar", () => {
    const maliciousPayload = "</script><script>alert('XSS')</script>";
    const html = "<html><head></head><body></body></html>";
    const result = _injectControlUiConfig(html, {
      basePath: "/",
      assistantAvatar: maliciousPayload,
    });

    expect(result).not.toContain(maliciousPayload);
  });

  it("adds security headers to responses", () => {
    const req = {
      url: "/ui/",
      method: "GET",
      headers: {},
    } as any;

    const headers: Record<string, string> = {};
    const res = {
      statusCode: 200,
      setHeader: (name: string, value: string) => {
        headers[name.toLowerCase()] = value;
      },
      end: () => {},
    } as any;

    // We expect it to try to serve index.html or 404, but in either case it should add headers.
    // However, handleControlUiHttpRequest might fail to find files and return 404 or 503.
    // Even then, it should add headers.
    handleControlUiHttpRequest(req, res, { basePath: "/ui" });

    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["referrer-policy"]).toBe("no-referrer");
  });
});

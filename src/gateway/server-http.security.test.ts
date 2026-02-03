import { AddressInfo } from "node:net";
import { fetch } from "undici";
import { describe, it, expect, afterEach, vi } from "vitest";
import { createGatewayHttpServer } from "./server-http.js";

// Mock loadConfig to avoid filesystem access and shell execution
vi.mock("../config/config.js", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../config/config.js")>();
  return {
    ...actual,
    loadConfig: () => {
      return {
        gateway: { trustedProxies: [] },
      };
    },
  };
});

describe("createGatewayHttpServer Security Headers", () => {
  let server: any;

  afterEach(() => {
    if (server) {
      server.close();
    }
  });

  it("should set security headers on response", async () => {
    server = createGatewayHttpServer({
      canvasHost: null,
      controlUiEnabled: false,
      controlUiBasePath: "",
      openAiChatCompletionsEnabled: false,
      openResponsesEnabled: false,
      handleHooksRequest: async () => false,
      handlePluginRequest: async () => false,
      resolvedAuth: { mode: "token", token: "test", allowTailscale: false },
    });

    await new Promise<void>((resolve) => server.listen(0, resolve));
    const port = (server.address() as AddressInfo).port;
    const url = `http://localhost:${port}/`;

    const response = await fetch(url);

    expect(response.headers.get("x-content-type-options")).toBe("nosniff");
    expect(response.headers.get("x-frame-options")).toBe("SAMEORIGIN");
    expect(response.headers.get("referrer-policy")).toBe("strict-origin-when-cross-origin");

    const csp = response.headers.get("content-security-policy");
    expect(csp).not.toBeNull();
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("script-src 'self' 'unsafe-inline'");
    expect(csp).toContain("style-src 'self' 'unsafe-inline'");
    expect(csp).toContain("img-src 'self' data: https:");
    expect(csp).toContain("connect-src 'self' ws: wss:");
  });
});

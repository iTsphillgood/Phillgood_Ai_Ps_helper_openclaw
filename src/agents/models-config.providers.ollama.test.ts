import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi, afterEach } from "vitest";
import { resolveImplicitProviders } from "./models-config.providers.js";

describe("Ollama provider", () => {
  const originalVitest = process.env.VITEST;
  const originalNodeEnv = process.env.NODE_ENV;

  afterEach(() => {
    vi.restoreAllMocks();
    process.env.VITEST = originalVitest;
    process.env.NODE_ENV = originalNodeEnv;
  });

  it("should auto-discover ollama when no API key is configured but local instance is reachable", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));

    // Temporarily disable VITEST/NODE_ENV env vars to allow discovery logic to run
    delete process.env.VITEST;
    process.env.NODE_ENV = "development";

    // Mock successful Ollama discovery
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        models: [
          {
            name: "llama2",
            modified_at: "2023-01-01T00:00:00.0000000Z",
            size: 1000,
            digest: "sha256:123",
          },
        ],
      }),
    });
    global.fetch = mockFetch;

    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeDefined();
    expect(providers?.ollama?.apiKey).toBe("ollama");
    expect(providers?.ollama?.models).toHaveLength(1);
    expect(providers?.ollama?.models?.[0].id).toBe("llama2");
  });

  it("should not include ollama when no API key is configured and discovery fails", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));

    // Temporarily disable VITEST/NODE_ENV env vars to allow discovery logic to run
    delete process.env.VITEST;
    process.env.NODE_ENV = "development";

    // Mock failed Ollama discovery
    const mockFetch = vi.fn().mockRejectedValue(new Error("Connection refused"));
    global.fetch = mockFetch;

    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeUndefined();
  });
});

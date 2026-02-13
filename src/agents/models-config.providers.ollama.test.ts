import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi, afterEach } from "vitest";
import { resolveImplicitProviders } from "./models-config.providers.js";

const originalEnv = process.env;

describe("Ollama provider", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    process.env = originalEnv;
  });

  it("should include ollama with dummy key when models are discovered locally", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));

    // Bypass the test guard in discoverOllamaModels
    process.env = { ...originalEnv, NODE_ENV: "development" };
    delete process.env.VITEST;

    // Mock fetch
    const mockResponse = {
      ok: true,
      json: async () => ({
        models: [
          { name: "llama3:latest", size: 123, digest: "abc", modified_at: "2024-01-01" },
          { name: "deepseek-coder:latest", size: 456, digest: "def", modified_at: "2024-01-01" }
        ]
      })
    };
    global.fetch = vi.fn().mockResolvedValue(mockResponse);

    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeDefined();
    expect(providers?.ollama.apiKey).toBe("ollama");
    expect(providers?.ollama.models).toHaveLength(2);
    expect(providers?.ollama.models[0].id).toBe("llama3:latest");
  });

  it("should not include ollama when no models found and no key", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));

    // Bypass the test guard
    process.env = { ...originalEnv, NODE_ENV: "development" };
    delete process.env.VITEST;

    // Mock fetch to return empty models
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ models: [] })
    });

    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeUndefined();
  });
});

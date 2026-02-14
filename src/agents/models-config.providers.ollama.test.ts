import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi, afterEach } from "vitest";
import { resolveImplicitProviders } from "./models-config.providers.js";

describe("Ollama provider", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("should include ollama when models are discovered, even without API key", async () => {
    // Bypass test skip in discoverOllamaModels
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("VITEST", "");

    // Mock fetch to return successful model discovery
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        models: [
          {
            name: "llama3:latest",
            modified_at: "2024-01-01T00:00:00.000Z",
            size: 1000,
            digest: "sha256:123",
          },
        ],
      }),
    });

    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeDefined();
    expect(providers?.ollama?.apiKey).toBe("ollama");
    expect(providers?.ollama?.models).toHaveLength(1);
    expect(providers?.ollama?.models[0].id).toBe("llama3:latest");
  });

  it("should not include ollama when no models discovered and no API key", async () => {
    // Bypass test skip in discoverOllamaModels
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("VITEST", "");

    // Mock fetch to return empty models
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ models: [] }),
    });

    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeUndefined();
  });
});

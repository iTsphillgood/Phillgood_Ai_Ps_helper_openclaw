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

  it("should not include ollama when no API key is configured and no models found", async () => {
    // In test env, discovery is skipped, so models are empty
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });

    // Ollama requires explicit configuration via OLLAMA_API_KEY env var or profile
    expect(providers?.ollama).toBeUndefined();
  });

  it("should include ollama when models are discovered locally", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));

    // Mock fetch to return Ollama models
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        models: [
          { name: "llama3", modified_at: "2024-01-01", size: 1000, digest: "123" }
        ]
      })
    });

    // Bypass the test env check in discoverOllamaModels
    vi.stubEnv("VITEST", "");
    vi.stubEnv("NODE_ENV", "development");

    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeDefined();
    expect(providers?.ollama?.apiKey).toBe("ollama");
    expect(providers?.ollama?.models).toHaveLength(1);
    expect(providers?.ollama?.models?.[0].id).toBe("llama3");
  });
});

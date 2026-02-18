import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { resolveImplicitProviders } from "./models-config.providers.js";

const originalFetch = global.fetch;

describe("Ollama provider", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    global.fetch = originalFetch;
  });

  it("should not include ollama when no API key is configured and discovery is skipped", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });

    // Ollama requires explicit configuration via OLLAMA_API_KEY env var or profile
    // OR discovery. In test env, discovery is skipped, so it should be undefined.
    expect(providers?.ollama).toBeUndefined();
  });

  it("should include ollama when discovery succeeds even without API key", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));

    // Mock environment to allow discovery
    vi.stubEnv("VITEST", "");
    vi.stubEnv("NODE_ENV", "development");

    // Mock fetch to return models
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        models: [{ name: "llama3:latest" }],
      }),
    } as Response);
    global.fetch = mockFetch;

    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeDefined();
    expect(providers?.ollama?.apiKey).toBe("ollama");
    expect(providers?.ollama?.models).toHaveLength(1);
    expect(providers?.ollama?.models?.[0].id).toBe("llama3:latest");
  });
});

import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi, afterEach } from "vitest";
import { resolveImplicitProviders } from "./models-config.providers.js";

const originalVitest = process.env.VITEST;
const originalNodeEnv = process.env.NODE_ENV;

describe("Ollama provider", () => {
  afterEach(() => {
    if (originalVitest !== undefined) {
      process.env.VITEST = originalVitest;
    } else {
      delete process.env.VITEST;
    }
    if (originalNodeEnv !== undefined) {
      process.env.NODE_ENV = originalNodeEnv;
    } else {
      delete process.env.NODE_ENV;
    }
    vi.restoreAllMocks();
  });

  it("should not include ollama when no API key is configured AND no models discovered (default test env)", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-1"));
    // In test env, discovery returns [] due to process.env.VITEST check in discoverOllamaModels
    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeUndefined();
  });

  it("should include ollama when models are discovered even without API key", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-2"));

    // Simulate non-test environment to enable discovery
    delete process.env.VITEST;
    process.env.NODE_ENV = 'development';

    // Mock fetch to return models
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ models: [{ name: "llama3:latest" }] }),
    });

    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeDefined();
    expect(providers?.ollama?.apiKey).toBe("ollama"); // Check dummy key injection
    expect(providers?.ollama?.models).toHaveLength(1);
    expect(providers?.ollama?.models[0].id).toBe("llama3:latest");
  });
});

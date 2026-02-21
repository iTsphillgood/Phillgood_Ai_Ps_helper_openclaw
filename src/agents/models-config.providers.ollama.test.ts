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

  it("should not include ollama when no API key is configured and no models discovered", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });

    // No API key + no models found (due to test env skipping discovery)
    expect(providers?.ollama).toBeUndefined();
  });

  it("should auto-discover ollama models and assign dummy API key", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));

    // Simulate non-test environment to enable discovery logic
    // We must ensure process.env.VITEST is falsy to pass the check in discoverOllamaModels
    vi.stubEnv("VITEST", "");
    vi.stubEnv("NODE_ENV", "development");

    // Mock fetch to return a model
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        models: [
          {
            name: "llama2",
            modified_at: "2023-01-01T00:00:00Z",
            size: 1000,
            digest: "sha256:...",
          },
        ],
      }),
    });

    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeDefined();
    expect(providers?.ollama?.apiKey).toBe("ollama");
    expect(providers?.ollama?.models).toHaveLength(1);
    expect(providers?.ollama?.models?.[0]?.id).toBe("llama2");
  });
});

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

  it("should not include ollama when no models are discovered (default test env)", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });

    // In test env, discovery is skipped, so it returns [], and thus provider remains undefined
    expect(providers?.ollama).toBeUndefined();
  });

  it("should include ollama with dummy key when models are discovered", async () => {
    // Enable Ollama discovery by bypassing test environment checks
    vi.stubEnv("VITEST", "");
    vi.stubEnv("NODE_ENV", "development");

    // Mock fetch to return a successful Ollama tags response
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        models: [
          { name: "llama3", modified_at: "2024-01-01", size: 1000, digest: "sha256:..." },
        ],
      }),
    });
    vi.stubGlobal("fetch", mockFetch);

    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeDefined();
    expect(providers?.ollama?.apiKey).toBe("ollama");
    expect(providers?.ollama?.models).toHaveLength(1);
    expect(providers?.ollama?.models[0].id).toBe("llama3");
  });
});

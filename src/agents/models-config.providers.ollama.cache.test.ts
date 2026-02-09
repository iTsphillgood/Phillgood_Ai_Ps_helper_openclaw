import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi, afterEach } from "vitest";
import { resolveImplicitProviders } from "./models-config.providers.js";
import { ensureAuthProfileStore, saveAuthProfileStore } from "./auth-profiles.js";

describe("Ollama provider caching", () => {
  const originalFetch = global.fetch;
  const originalEnv = process.env;

  afterEach(() => {
    global.fetch = originalFetch;
    process.env = originalEnv;
    vi.restoreAllMocks();
  });

  it("should cache discovery results", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-ollama-"));

    // Add a dummy profile to enable Ollama
    const store = ensureAuthProfileStore(agentDir);
    store.profiles["ollama-local"] = {
      type: "api_key",
      provider: "ollama",
      key: "ollama",
      label: "Local Ollama",
      created: new Date().toISOString(),
    };
    saveAuthProfileStore(store, agentDir);

    // Mock fetch
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        models: [
          { name: "llama3:latest", modified_at: "2024-01-01T00:00:00Z", size: 1000, digest: "abc" }
        ]
      })
    });
    global.fetch = mockFetch;

    // Temporarily unset VITEST to allow discovery to run
    process.env = { ...originalEnv };
    delete process.env.VITEST;
    delete process.env.NODE_ENV;

    // First call
    await resolveImplicitProviders({ agentDir });
    expect(mockFetch).toHaveBeenCalledTimes(1);

    // Second call - should use cache
    await resolveImplicitProviders({ agentDir });
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });
});

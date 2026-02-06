import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi, afterEach } from "vitest";
import { resolveImplicitProviders } from "./models-config.providers.js";
import { ensureAuthProfileStore, saveAuthProfileStore } from "./auth-profiles.js";

describe("Ollama provider", () => {
  const originalEnv = process.env;

  afterEach(() => {
    process.env = originalEnv;
    vi.restoreAllMocks();
  });

  it("should not include ollama when no API key is configured", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });
    expect(providers?.ollama).toBeUndefined();
  });

  it("should cache discovery results", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));

    // Configure a profile to enable Ollama
    const store = ensureAuthProfileStore(agentDir);
    store.profiles["ollama-test"] = {
      id: "ollama-test",
      name: "Ollama Test",
      provider: "ollama",
      type: "api_key",
      key: "dummy",
      created: Date.now(),
    };
    saveAuthProfileStore(store, agentDir);

    // Bypass test guards
    delete process.env.VITEST;
    process.env.NODE_ENV = "development";

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        models: [{ name: "llama3", modified_at: "", size: 0, digest: "" }]
      })
    });
    global.fetch = fetchMock;

    // First call
    await resolveImplicitProviders({ agentDir });

    // Second call
    await resolveImplicitProviders({ agentDir });

    // Should only have fetched once due to caching
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});

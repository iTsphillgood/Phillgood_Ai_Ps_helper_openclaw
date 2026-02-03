import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi, afterEach, beforeEach } from "vitest";
import { resolveImplicitProviders } from "./models-config.providers.js";

describe("Ollama provider", () => {
  const originalEnv = process.env;
  let currentTime = 1700000000000;

  beforeEach(() => {
    vi.useFakeTimers();
    // Advance time monotonically to ensure cache expiration across tests
    currentTime += 100000000;
    vi.setSystemTime(currentTime);
  });

  afterEach(() => {
    process.env = originalEnv;
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it("should not include ollama when no API key is configured and no models found", async () => {
    process.env = { ...originalEnv, TEST_OLLAMA_DISCOVERY: "true" };

    // Mock fetch to fail (e.g. connection refused or 404)
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
    });

    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeUndefined();
  });

  it("should include ollama when models are discovered (auto-discovery) and cache result", async () => {
    process.env = { ...originalEnv, TEST_OLLAMA_DISCOVERY: "true" };

    const mockModels = {
      models: [
        { name: "llama3", modified_at: "2024-01-01", size: 1000, digest: "abc" },
      ]
    };

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockModels),
    });
    global.fetch = fetchMock;

    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));

    // First call
    const providers1 = await resolveImplicitProviders({ agentDir });
    expect(providers1?.ollama).toBeDefined();
    expect(providers1?.ollama?.models).toHaveLength(1);
    expect(providers1?.ollama?.models[0].id).toBe("llama3");
    expect(providers1?.ollama?.apiKey).toBeUndefined();
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // Second call - should use cache
    const providers2 = await resolveImplicitProviders({ agentDir });
    expect(providers2?.ollama).toBeDefined();
    expect(fetchMock).toHaveBeenCalledTimes(1); // Still 1, cache hit
  });

  it("should use explicit API key if provided, even if discovery fails", async () => {
     // If user provides a key, we might or might not want discovery.
     // Current logic: we TRY discovery, but we always return the provider if key is present.
     process.env = { ...originalEnv, TEST_OLLAMA_DISCOVERY: "true", OLLAMA_API_KEY: "test-key" };

    // Mock fetch to fail
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    });

    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeDefined();
    expect(providers?.ollama?.apiKey).toBe("OLLAMA_API_KEY");
    // Models might be empty if discovery failed
    expect(providers?.ollama?.models).toHaveLength(0);
  });
});

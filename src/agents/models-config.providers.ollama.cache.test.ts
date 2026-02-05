import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resolveImplicitProviders } from "./models-config.providers.js";
import * as modelAuth from "./model-auth.js";

describe("Ollama provider caching", () => {
  const originalEnv = process.env;
  let fetchMock: any;

  beforeEach(() => {
    process.env = { ...originalEnv };
    // Unset test flags to allow discoverOllamaModels to run
    delete process.env.VITEST;
    delete process.env.NODE_ENV;

    vi.useFakeTimers();

    fetchMock = vi.fn();
    global.fetch = fetchMock;

    // Spy on resolveEnvApiKey
    // We need to spy on the export.
    // Note: If resolveEnvApiKey is used internally by other functions in model-auth, this spy might not work for those calls.
    // But here it is called by models-config.providers.ts which imports it.
    // Vitest (and Jest) generally support spying on module exports if imported as * or named.
    vi.spyOn(modelAuth, "resolveEnvApiKey").mockImplementation((provider: string) => {
      if (provider === "ollama") {
        return { apiKey: "mock-key", source: "env: OLLAMA_API_KEY" };
      }
      return null; // Return null for others to avoid side effects
    });
  });

  afterEach(() => {
    process.env = originalEnv;
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("should cache discovery results for 30 seconds", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-ollama-cache-"));

    // Mock successful Ollama response
    const mockResponse = {
      ok: true,
      json: async () => ({
        models: [
          { name: "llama3", modified_at: "2023-01-01", size: 1000, digest: "abc" }
        ]
      })
    };
    fetchMock.mockResolvedValue(mockResponse);

    // First call - should trigger fetch
    const providers1 = await resolveImplicitProviders({ agentDir });
    expect(providers1.ollama).toBeDefined();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(providers1.ollama?.models).toHaveLength(1);
    expect(providers1.ollama?.models?.[0].id).toBe("llama3");

    // Second call immediately after - should use cache (no new fetch)
    const providers2 = await resolveImplicitProviders({ agentDir });
    expect(providers2.ollama).toBeDefined();
    expect(fetchMock).toHaveBeenCalledTimes(1); // Still 1

    // Advance time by 29 seconds - should still use cache
    vi.advanceTimersByTime(29000);
    const providers3 = await resolveImplicitProviders({ agentDir });
    expect(providers3.ollama).toBeDefined();
    expect(fetchMock).toHaveBeenCalledTimes(1); // Still 1

    // Advance time by 2 seconds (total 31s) - should expire cache and fetch again
    vi.advanceTimersByTime(2000);

    // Mock response for second fetch (maybe different model to prove it's new)
    const mockResponse2 = {
      ok: true,
      json: async () => ({
        models: [
          { name: "llama3-new", modified_at: "2023-01-02", size: 1000, digest: "def" }
        ]
      })
    };
    fetchMock.mockResolvedValue(mockResponse2);

    const providers4 = await resolveImplicitProviders({ agentDir });
    expect(providers4.ollama).toBeDefined();
    expect(fetchMock).toHaveBeenCalledTimes(2); // Now 2
    expect(providers4.ollama?.models?.[0].id).toBe("llama3-new");
  });
});

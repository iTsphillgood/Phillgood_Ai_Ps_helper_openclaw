import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { resolveImplicitProviders } from "./models-config.providers.js";

// Mock global fetch
const fetchSpy = vi.fn();
global.fetch = fetchSpy;

describe("Ollama provider performance & discovery", () => {
  let agentDir: string;
  let originalEnv: NodeJS.ProcessEnv;

  beforeEach(() => {
    agentDir = mkdtempSync(join(tmpdir(), "openclaw-perf-test-"));
    originalEnv = process.env;
    process.env = { ...originalEnv };
    // Temporarily unset VITEST to allow discovery logic to run
    delete process.env.VITEST;
    delete process.env.NODE_ENV;

    fetchSpy.mockReset();
    fetchSpy.mockResolvedValue({
      ok: true,
      json: async () => ({
        models: [
          {
            name: "llama3:latest",
          },
        ],
      }),
    });
  });

  afterEach(() => {
    process.env = originalEnv;
    vi.restoreAllMocks();
  });

  it("should cache discovery results and auto-enable without key", async () => {
    // 1. Force key presence to trigger discovery path initially (or just rely on auto-discovery)
    process.env.OLLAMA_API_KEY = "test-key";

    console.log("Starting test run 1");
    const p1 = await resolveImplicitProviders({ agentDir });
    console.log("Fetch calls:", fetchSpy.mock.calls.length);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(p1?.ollama).toBeDefined();

    console.log("Starting test run 2 (should hit cache)");
    const p2 = await resolveImplicitProviders({ agentDir });
    expect(fetchSpy).toHaveBeenCalledTimes(1); // Still 1! Cache hit.
    expect(p2?.ollama).toBeDefined();

    // 2. Test auto-discovery (remove key)
    // Note: cache is still valid (30s TTL). So it won't fetch.
    delete process.env.OLLAMA_API_KEY;
    fetchSpy.mockClear(); // Reset count for clarity, though it shouldn't increase

    console.log("Starting test run 3 (auto-discovery, cache hit)");
    const providersNoKey = await resolveImplicitProviders({ agentDir });
    expect(fetchSpy).toHaveBeenCalledTimes(0); // Still using cache
    expect(providersNoKey?.ollama).toBeDefined();
    expect(providersNoKey?.ollama?.apiKey).toBe("ollama"); // Dummy key
  });
});

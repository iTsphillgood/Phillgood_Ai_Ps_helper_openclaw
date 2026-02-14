import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

// Initial global mock for the first test (default behavior: returns undefined)
vi.mock("./model-auth.js", async () => {
  const actual = await vi.importActual("./model-auth.js");
  return {
    ...actual,
    resolveEnvApiKey: vi.fn(),
  };
});

describe("Ollama provider", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it("should not include ollama when no API key is configured", async () => {
    const { resolveImplicitProviders } = await import("./models-config.providers.js");
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });
    expect(providers?.ollama).toBeUndefined();
  });

  it("should cache discovery results", async () => {
    // Setup environment
    vi.stubEnv("VITEST", undefined);
    vi.stubEnv("NODE_ENV", "development");
    vi.useFakeTimers();

    // Mock global.fetch
    const fetchMock = vi.fn();
    global.fetch = fetchMock;

    // Reset modules to reload dependencies with new mocks
    vi.resetModules();

    // Mock auth specifically for this test
    vi.doMock("./model-auth.js", async () => {
      const actual = await vi.importActual("./model-auth.js");
      return {
        ...actual,
        resolveEnvApiKey: vi.fn().mockReturnValue({ apiKey: "dummy", source: "env: OLLAMA_API_KEY" }),
      };
    });

    // Mock fetch response
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        models: [{ name: "llama3", modified_at: "2023-01-01", size: 100, digest: "abc" }],
      }),
    });

    const { resolveImplicitProviders } = await import("./models-config.providers.js");

    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));

    // First call
    const providers1 = await resolveImplicitProviders({ agentDir });
    expect(providers1?.ollama).toBeDefined();
    expect(fetchMock.mock.calls.filter(([url]) => String(url).includes("11434/api/tags"))).toHaveLength(1);

    // Second call within TTL
    const providers2 = await resolveImplicitProviders({ agentDir });
    expect(providers2?.ollama).toBeDefined();
    expect(fetchMock.mock.calls.filter(([url]) => String(url).includes("11434/api/tags"))).toHaveLength(1);

    // Advance time beyond TTL
    await vi.advanceTimersByTimeAsync(31000);

    // Third call after TTL
    const providers3 = await resolveImplicitProviders({ agentDir });
    expect(providers3?.ollama).toBeDefined();
    expect(fetchMock.mock.calls.filter(([url]) => String(url).includes("11434/api/tags"))).toHaveLength(2);
  });
});

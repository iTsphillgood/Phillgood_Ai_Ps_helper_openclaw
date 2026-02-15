import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { resolveImplicitProviders } from "./models-config.providers.js";

// Mock fetch globally
const fetchMock = vi.fn();
global.fetch = fetchMock;

describe("Ollama provider caching", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    vi.resetModules();
    fetchMock.mockReset();
    // Setup environment to allow discovery
    vi.stubEnv("VITEST", "");
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("OLLAMA_API_KEY", "ollama");
  });

  afterEach(() => {
    process.env = originalEnv;
    vi.restoreAllMocks();
  });

  it("should cache discovered models for a short duration", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-cache-"));

    // Mock successful Ollama response
    const mockResponse = {
      ok: true,
      json: async () => ({
        models: [
          {
            name: "llama3",
            modified_at: "2023-10-01T00:00:00Z",
            size: 1000,
            digest: "sha256:...",
          },
        ],
      }),
    };
    fetchMock.mockResolvedValue(mockResponse);

    // First call
    await resolveImplicitProviders({ agentDir });
    expect(fetchMock).toHaveBeenCalledTimes(1);

    // Second call immediately after
    await resolveImplicitProviders({ agentDir });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});

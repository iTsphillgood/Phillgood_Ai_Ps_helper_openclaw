import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi, beforeEach } from "vitest";

const MOCK_OLLAMA_BASE_URL = "http://mock-url";

describe("Ollama provider", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it("should not include ollama when no API key is configured AND no models found", async () => {
    vi.doMock("./ollama-discovery.js", () => ({
      discoverOllamaModels: vi.fn().mockResolvedValue([]),
      OLLAMA_BASE_URL: MOCK_OLLAMA_BASE_URL,
    }));

    const { resolveImplicitProviders } = await import("./models-config.providers.js");
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeUndefined();
  });

  it("should include ollama when models are discovered even if no API key is configured", async () => {
    vi.doMock("./ollama-discovery.js", () => ({
      discoverOllamaModels: vi.fn().mockResolvedValue([
        {
          id: "llama3",
          name: "llama3",
          reasoning: false,
          input: ["text"],
          cost: {
            input: 0,
            output: 0,
            cacheRead: 0,
            cacheWrite: 0,
          },
          contextWindow: 123,
          maxTokens: 456,
        },
      ]),
      OLLAMA_BASE_URL: MOCK_OLLAMA_BASE_URL,
    }));

    const { resolveImplicitProviders } = await import("./models-config.providers.js");
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeDefined();
    expect(providers?.ollama.apiKey).toBe("ollama");
    expect(providers?.ollama.models).toHaveLength(1);
    expect(providers?.ollama.models[0].id).toBe("llama3");
  });
});

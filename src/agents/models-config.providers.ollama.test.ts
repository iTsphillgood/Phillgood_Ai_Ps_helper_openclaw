import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi, afterEach } from "vitest";

describe("Ollama provider", () => {
  afterEach(() => {
    vi.resetModules();
    vi.resetAllMocks();
  });

  it("should not include ollama when no models are discovered and no API key is configured", async () => {
    vi.doMock("./ollama-discovery.js", () => ({
        discoverOllamaModels: vi.fn(async () => []),
        OLLAMA_BASE_URL: "http://mock-url"
    }));

    const { resolveImplicitProviders } = await import("./models-config.providers.js");
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeUndefined();
  });

  it("should include ollama when models are discovered even without API key", async () => {
    vi.doMock("./ollama-discovery.js", () => ({
        discoverOllamaModels: vi.fn(async () => [{
            id: "llama2",
            name: "llama2",
            input: ["text"],
            reasoning: false,
            cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
            contextWindow: 4096,
            maxTokens: 4096,
        }]),
        OLLAMA_BASE_URL: "http://mock-url"
    }));

    const { resolveImplicitProviders } = await import("./models-config.providers.js");
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeDefined();
    expect(providers?.ollama?.apiKey).toBe("ollama");
    expect(providers?.ollama?.models).toHaveLength(1);
    expect(providers?.ollama?.models?.[0].id).toBe("llama2");
  });
});

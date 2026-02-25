import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi, beforeEach } from "vitest";

describe("Ollama provider", () => {
  beforeEach(() => {
    vi.resetModules();
  });

  it("should include ollama when models are discovered locally (even without explicit API key)", async () => {
    // Use doMock to mock the dependency for this test
    vi.doMock("./ollama-discovery.js", () => ({
      discoverOllamaModels: vi.fn().mockResolvedValue([
        {
          id: "llama3",
          name: "llama3",
          reasoning: false,
          input: ["text"],
          cost: { input: 0, output: 0, cacheRead: 0, cacheWrite: 0 },
          contextWindow: 128000,
          maxTokens: 8192,
        },
      ]),
      OLLAMA_BASE_URL: "http://mock-ollama:11434/v1",
    }));

    // Dynamic import of the module under test
    const { resolveImplicitProviders } = await import("./models-config.providers.js");

    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });

    // Expect ollama provider to be present due to auto-discovery
    expect(providers?.ollama).toBeDefined();
    expect(providers?.ollama?.apiKey).toBe("ollama");
    expect(providers?.ollama?.models?.length).toBe(1);
    expect(providers?.ollama?.models?.[0].id).toBe("llama3");
  });
});

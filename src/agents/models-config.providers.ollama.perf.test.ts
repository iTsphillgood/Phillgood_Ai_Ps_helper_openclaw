import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
// @ts-ignore - discoverOllamaModels might not be exported yet
import { discoverOllamaModels, resolveImplicitProviders } from "./models-config.providers.js";

const OLLAMA_RESPONSE = {
  models: [
    {
      name: "llama3:latest",
      model: "llama3:latest",
      modified_at: "2024-04-18T12:00:00.0000000Z",
      size: 4700000000,
      digest: "sha256:1234567890abcdef",
      details: {
        parent_model: "",
        format: "gguf",
        family: "llama",
        families: ["llama"],
        parameter_size: "8B",
        quantization_level: "Q4_0"
      }
    }
  ]
};

describe("Ollama provider performance", () => {
  const originalVitest = process.env.VITEST;
  const originalNodeEnv = process.env.NODE_ENV;

  beforeEach(() => {
    vi.resetModules();
    // Temporarily unset VITEST/NODE_ENV to allow discoverOllamaModels logic to run
    delete process.env.VITEST;
    process.env.NODE_ENV = "development";
    vi.restoreAllMocks();
  });

  afterEach(() => {
    process.env.VITEST = originalVitest;
    process.env.NODE_ENV = originalNodeEnv;
  });

  it("should cache discovery results and only fetch once within TTL", async () => {
    const fetchSpy = vi.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => OLLAMA_RESPONSE,
    } as Response);

    // First call - should trigger fetch
    await discoverOllamaModels();
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    // Second call - should use cache
    await discoverOllamaModels();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it("should auto-discover local models and inject dummy key if missing", async () => {
    const fetchSpy = vi.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => OLLAMA_RESPONSE,
    } as Response);

    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-perf-"));

    // Ensure no API key is present (environment clean)
    delete process.env.OLLAMA_API_KEY;

    const providers = await resolveImplicitProviders({ agentDir });

    expect(fetchSpy).toHaveBeenCalled();

    // Expect ollama provider to be present and configured with discovered models
    expect(providers?.ollama).toBeDefined();
    expect(providers?.ollama?.apiKey).toBe("ollama"); // Dummy key
    expect(providers?.ollama?.models).toHaveLength(1);
    expect(providers?.ollama?.models?.[0].id).toBe("llama3:latest");
  });
});

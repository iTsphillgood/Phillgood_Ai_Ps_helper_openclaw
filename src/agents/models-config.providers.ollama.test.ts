import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi, afterEach } from "vitest";
import { resolveImplicitProviders } from "./models-config.providers.js";

describe("Ollama provider", () => {
  const originalVitest = process.env.VITEST;
  const originalNodeEnv = process.env.NODE_ENV;

  afterEach(() => {
    vi.restoreAllMocks();
    process.env.VITEST = originalVitest;
    process.env.NODE_ENV = originalNodeEnv;
  });

  it("should include ollama when models are discovered, even without API key", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));

    // Mock fetch to return some models
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        models: [{ name: "llama3" }, { name: "mistral" }],
      }),
    });

    // Temporarily unset VITEST/NODE_ENV to allow discovery
    delete process.env.VITEST;
    process.env.NODE_ENV = "development";

    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeDefined();
    expect(providers?.ollama?.apiKey).toBe("ollama");
    expect(providers?.ollama?.models).toHaveLength(2);
    expect(providers?.ollama?.models?.[0].id).toBe("llama3");
  });

  it("should not include ollama when no models found and no API key", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));

    // Mock fetch to return no models
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ models: [] }),
    });

    delete process.env.VITEST;
    process.env.NODE_ENV = "development";

    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeUndefined();
  });
});

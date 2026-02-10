import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi, afterEach } from "vitest";
import { resolveImplicitProviders } from "./models-config.providers.js";

describe("Ollama provider autodiscovery", () => {
  const originalVitest = process.env.VITEST;
  const originalNodeEnv = process.env.NODE_ENV;

  afterEach(() => {
    process.env.VITEST = originalVitest;
    process.env.NODE_ENV = originalNodeEnv;
    vi.restoreAllMocks();
  });

  it("should auto-discover ollama and inject dummy key when models exist locally", async () => {
    // Unset VITEST and NODE_ENV to allow discovery to run
    delete process.env.VITEST;
    process.env.NODE_ENV = "development"; // Change to non-test env

    // Mock fetch to return valid models
    global.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        models: [
          {
            name: "llama3",
            modified_at: "2023-01-01",
            size: 1000,
            digest: "abc",
          },
        ],
      }),
    });

    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-ollama-"));
    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeDefined();
    expect(providers?.ollama?.apiKey).toBe("ollama");
    expect(providers?.ollama?.models).toHaveLength(1);
    expect(providers?.ollama?.models?.[0].id).toBe("llama3");
  });

  it("should not inject ollama if discovery fails (no models)", async () => {
    // Unset VITEST and NODE_ENV to allow discovery to run
    delete process.env.VITEST;
    process.env.NODE_ENV = "development";

    // Mock fetch to return error or empty
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
    });

    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-ollama-fail-"));
    const providers = await resolveImplicitProviders({ agentDir });

    expect(providers?.ollama).toBeUndefined();
  });
});

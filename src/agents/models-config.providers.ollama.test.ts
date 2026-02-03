import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";
import { resolveImplicitProviders } from "./models-config.providers.js";

describe("Ollama provider", () => {
  it("should not include ollama when no API key is configured", async () => {
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });

    // Ollama requires explicit configuration via OLLAMA_API_KEY env var or profile
    expect(providers?.ollama).toBeUndefined();
  });

  it("should include ollama when no API key is configured but models are discovered", async () => {
    process.env.FORCE_OLLAMA_DISCOVERY = "true";
    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));

    const fetchSpy = vi.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({
        models: [
          { name: "llama3", modified_at: "2024-01-01", size: 123, digest: "abc" },
        ],
      }),
    } as Response);

    try {
      const providers = await resolveImplicitProviders({ agentDir });
      expect(providers?.ollama).toBeDefined();
      expect(providers?.ollama?.models).toHaveLength(1);
      expect(providers?.ollama?.models?.[0].id).toBe("llama3");
    } finally {
      fetchSpy.mockRestore();
      delete process.env.FORCE_OLLAMA_DISCOVERY;
    }
  });
});

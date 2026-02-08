import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { resolveImplicitProviders } from "./models-config.providers.js";
import { ensureAuthProfileStore, listProfilesForProvider } from "./auth-profiles.js";

vi.mock("./auth-profiles.js");

describe("resolveImplicitProviders - Ollama Discovery", () => {
  const originalVitest = process.env.VITEST;
  const originalNodeEnv = process.env.NODE_ENV;

  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(ensureAuthProfileStore).mockReturnValue({ profiles: {} } as any);
    vi.mocked(listProfilesForProvider).mockReturnValue([]);
    global.fetch = vi.fn();

    // Enable discovery
    delete process.env.VITEST;
    delete process.env.NODE_ENV;
  });

  afterEach(() => {
    process.env.VITEST = originalVitest;
    process.env.NODE_ENV = originalNodeEnv;
  });

  it("should discover Ollama models in local mode without explicit key", async () => {
    const mockModels = {
      models: [{ name: "llama2", modified_at: "2023-01-01", size: 1000, digest: "abc" }],
    };
    (global.fetch as any).mockResolvedValue({
      ok: true,
      json: async () => mockModels,
    });

    const providers = await resolveImplicitProviders({
      agentDir: "/tmp",
      config: { gateway: { mode: "local" } } as any,
    });

    expect(providers.ollama).toBeDefined();
    expect(providers.ollama.apiKey).toBe("ollama");
    expect(providers.ollama.models).toHaveLength(1);
    expect(providers.ollama.models[0].id).toBe("llama2");
  });

  it("should NOT discover Ollama models in remote mode without explicit key", async () => {
     const mockModels = {
      models: [{ name: "llama2", modified_at: "2023-01-01", size: 1000, digest: "abc" }],
    };
    (global.fetch as any).mockResolvedValue({
      ok: true,
      json: async () => mockModels,
    });

    const providers = await resolveImplicitProviders({
      agentDir: "/tmp",
      config: { gateway: { mode: "remote" } } as any,
    });

    expect(providers.ollama).toBeUndefined();
  });
});


import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";

describe("Ollama provider", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllEnvs();
  });

  it("should not include ollama when no API key is configured", async () => {
    // Dynamic import to avoid module state pollution
    const { resolveImplicitProviders } = await import("./models-config.providers.js");

    const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));
    const providers = await resolveImplicitProviders({ agentDir });

    // Ollama requires explicit configuration via OLLAMA_API_KEY env var or profile
    expect(providers?.ollama).toBeUndefined();
  });

  describe("Discovery Caching", () => {
    beforeEach(() => {
      vi.resetModules();
      delete process.env.VITEST;
      process.env.NODE_ENV = 'development';

      // Mock global fetch
      global.fetch = vi.fn().mockImplementation(async (url) => {
        if (url.toString().includes('11434')) {
          return {
            ok: true,
            json: async () => ({ models: [{ name: 'llama3' }] }),
          };
        }
        return { ok: false };
      });

      // Mock dependencies
      vi.doMock('./auth-profiles.js', () => ({
        ensureAuthProfileStore: () => ({ profiles: {} }),
        listProfilesForProvider: () => [],
        resolveApiKeyForProfile: () => undefined,
        resolveAuthProfileOrder: () => [],
        resolveAuthStorePathForDisplay: () => '/tmp/auth-store.json',
      }));

      vi.doMock('./model-auth.js', () => ({
        resolveEnvApiKey: (provider: string) => {
          if (provider === 'ollama') {
            return { apiKey: 'dummy', source: 'env: OLLAMA_KEY' };
          }
          return null;
        },
        resolveAwsSdkEnvVarName: () => undefined,
        getEnvApiKey: () => undefined,
      }));
    });

    afterEach(() => {
      vi.restoreAllMocks();
      process.env.VITEST = 'true';
      vi.doUnmock('./auth-profiles.js');
      vi.doUnmock('./model-auth.js');
    });

    it("should cache discovered models", async () => {
      const { resolveImplicitProviders } = await import("./models-config.providers.js");
      const agentDir = mkdtempSync(join(tmpdir(), "openclaw-test-"));

      // First call - should fetch
      await resolveImplicitProviders({ agentDir });

      // Second call - should use cache
      await resolveImplicitProviders({ agentDir });

      const calls = (global.fetch as any).mock.calls.filter((call: any[]) =>
        call[0].toString().includes('11434')
      );

      expect(calls.length).toBe(1);
    });
  });
});

import { describe, expect, it } from "vitest";
import { getModelCostHint, isModelPath } from "./config-form.shared";

describe("config-form.shared", () => {
  describe("isModelPath", () => {
    it("identifies model paths", () => {
      expect(isModelPath(["agent", "model"])).toBe(true);
      expect(isModelPath(["agents", "list", 0, "model"])).toBe(true);
      expect(isModelPath(["model"])).toBe(true);
      // models.providers.ollama.models.0.id -> models.providers.ollama.models.id
      expect(isModelPath(["models", "providers", "ollama", "models", 0, "id"])).toBe(true);
    });

    it("rejects non-model paths", () => {
      expect(isModelPath(["gateway", "port"])).toBe(false);
      expect(isModelPath(["agents", "list", 0, "name"])).toBe(false);
      expect(isModelPath(["some", "other", "value"])).toBe(false);
    });
  });

  describe("getModelCostHint", () => {
    it("identifies local models", () => {
      expect(getModelCostHint("ollama/llama3")).toEqual({ text: "Local (Free)", type: "local" });
      expect(getModelCostHint("local/my-model")).toEqual({ text: "Local (Free)", type: "local" });
      expect(getModelCostHint("test/mock")).toEqual({ text: "Local (Free)", type: "local" });
    });

    it("identifies cloud models", () => {
      expect(getModelCostHint("anthropic/claude-3-opus")).toEqual({ text: "Cloud (Paid)", type: "cloud" });
      expect(getModelCostHint("openai/gpt-4")).toEqual({ text: "Cloud (Paid)", type: "cloud" });
      expect(getModelCostHint("google/gemini-pro")).toEqual({ text: "Cloud (Paid)", type: "cloud" });
      expect(getModelCostHint("github-copilot/gpt-4")).toEqual({ text: "Cloud (Paid)", type: "cloud" });
      expect(getModelCostHint("mistral/medium")).toEqual({ text: "Cloud (Paid)", type: "cloud" });
      expect(getModelCostHint("deepseek/coder")).toEqual({ text: "Cloud (Paid)", type: "cloud" });
    });

    it("returns undefined for unknown models", () => {
      expect(getModelCostHint("unknown/model")).toBeUndefined();
      expect(getModelCostHint(123)).toBeUndefined();
      expect(getModelCostHint(null)).toBeUndefined();
    });
  });
});

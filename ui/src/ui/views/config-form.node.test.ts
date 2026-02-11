import { render } from "lit";
import { describe, expect, it, vi } from "vitest";
import type { JsonSchema } from "./config-form.shared";
import { decorateModelOption, renderNode } from "./config-form.node";

describe("decorateModelOption", () => {
  it("decorates local models with house emoji and free tag", () => {
    expect(decorateModelOption("ollama:llama3")).toBe("🏠 ollama:llama3 (Free)");
    expect(decorateModelOption("local:mistral")).toBe("🏠 local:mistral (Free)");
    expect(decorateModelOption("lmstudio:qwen")).toBe("🏠 lmstudio:qwen (Free)");
    expect(decorateModelOption("llamafile:server")).toBe("🏠 llamafile:server (Free)");
  });

  it("decorates cloud models with cloud emoji", () => {
    expect(decorateModelOption("openai:gpt-4")).toBe("☁️ openai:gpt-4");
    expect(decorateModelOption("anthropic:claude-3")).toBe("☁️ anthropic:claude-3");
    expect(decorateModelOption("google:gemini")).toBe("☁️ google:gemini");
    expect(decorateModelOption("mistral:large")).toBe("☁️ mistral:large");
    expect(decorateModelOption("groq:llama3")).toBe("☁️ groq:llama3");
    expect(decorateModelOption("bedrock:titan")).toBe("☁️ bedrock:titan");
    expect(decorateModelOption("cohere:command")).toBe("☁️ cohere:command");
  });

  it("returns other options as is", () => {
    expect(decorateModelOption("unknown-provider:model")).toBe("unknown-provider:model");
    expect(decorateModelOption("random")).toBe("random");
    expect(decorateModelOption("")).toBe("");
  });

  it("handles non-string inputs gracefully", () => {
    expect(decorateModelOption(123)).toBe("123");
    expect(decorateModelOption(null)).toBe("null");
    expect(decorateModelOption(undefined)).toBe("undefined");
  });
});

describe("renderNode with models", () => {
  it("renders decorated options for model fields", () => {
    const container = document.createElement("div");
    // Needs > 5 options to render as Select, otherwise it renders as segmented buttons
    const schema: JsonSchema = {
      type: "string",
      enum: ["ollama:llama3", "openai:gpt-4", "unknown:model", "opt4", "opt5", "opt6"],
    };
    const onPatch = vi.fn();

    render(
      renderNode({
        schema,
        value: "ollama:llama3",
        path: ["models", "providers", "ollama", "model"], // Path contains "model"
        hints: {},
        unsupported: new Set(),
        disabled: false,
        onPatch,
      }),
      container,
    );

    const options = Array.from(container.querySelectorAll("option"));
    // Select... + 6 options = 7
    expect(options.length).toBe(7);

    // Check option texts (index 1 matches first enum value)
    expect(options[1].textContent).toBe("🏠 ollama:llama3 (Free)");
    expect(options[2].textContent).toBe("☁️ openai:gpt-4");
    expect(options[3].textContent).toBe("unknown:model");
  });

  it("does not decorate options for non-model fields", () => {
    const container = document.createElement("div");
    // Needs > 5 options to render as Select
    const schema: JsonSchema = {
      type: "string",
      enum: ["ollama:llama3", "openai:gpt-4", "opt3", "opt4", "opt5", "opt6"],
    };
    const onPatch = vi.fn();

    render(
      renderNode({
        schema,
        value: "ollama:llama3",
        path: ["some", "other", "field"], // Path does NOT contain "model"
        hints: {},
        unsupported: new Set(),
        disabled: false,
        onPatch,
      }),
      container,
    );

    const options = Array.from(container.querySelectorAll("option"));
    expect(options.length).toBe(7);
    expect(options[1].textContent).toBe("ollama:llama3");
    expect(options[2].textContent).toBe("openai:gpt-4");
  });
});

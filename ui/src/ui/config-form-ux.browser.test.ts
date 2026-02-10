import { render } from "lit";
import { describe, expect, it, vi } from "vitest";
import { analyzeConfigSchema, renderConfigForm } from "./views/config-form";

describe("config form UX enhancements", () => {
  it("decorates local and cloud models in dropdown", () => {
    const onPatch = vi.fn();
    const container = document.createElement("div");
    const schema = {
      type: "object",
      properties: {
        agent: {
          type: "object",
          properties: {
            model: {
              type: "string",
              enum: [
                "ollama:llama3",
                "openai:gpt-4o",
                "other:custom",
                "model:4",
                "model:5",
                "model:6",
              ],
            },
          },
        },
      },
    };
    const analysis = analyzeConfigSchema(schema);
    render(
      renderConfigForm({
        schema: analysis.schema,
        uiHints: {},
        unsupportedPaths: analysis.unsupportedPaths,
        value: { agent: { model: "ollama:llama3" } },
        onPatch,
      }),
      container,
    );

    const options = Array.from(container.querySelectorAll("option"));
    const texts = options.map((o) => o.textContent?.trim());

    expect(texts).toContain("🏠 ollama:llama3 (Local)");
    expect(texts).toContain("☁️ openai:gpt-4o (Cloud)");
    expect(texts).toContain("other:custom"); // Should remain unchanged
  });

  it("adds aria-labels to icon-only buttons", () => {
    const onPatch = vi.fn();
    const container = document.createElement("div");
    const schema = {
      type: "object",
      properties: {
        list: {
          type: "array",
          items: { type: "string" },
        },
        map: {
            type: "object",
            additionalProperties: { type: "string" }
        },
        count: { type: "integer" },
        text: { type: "string", default: "reset" }
      },
    };
    const analysis = analyzeConfigSchema(schema);
    render(
      renderConfigForm({
        schema: analysis.schema,
        uiHints: {},
        unsupportedPaths: analysis.unsupportedPaths,
        value: {
            list: ["item1"],
            map: { key: "val" },
            count: 10,
            text: "changed"
        },
        onPatch,
      }),
      container,
    );

    // Array remove
    const arrayRemove = container.querySelector(".cfg-array__item-remove");
    expect(arrayRemove?.getAttribute("aria-label")).toBe("Remove item");

    // Map remove
    const mapRemove = container.querySelector(".cfg-map__item-remove");
    expect(mapRemove?.getAttribute("aria-label")).toBe("Remove entry");

    // Number decrement
    const numBtns = container.querySelectorAll(".cfg-number__btn");
    expect(numBtns[0].getAttribute("aria-label")).toBe("Decrease value");
    expect(numBtns[1].getAttribute("aria-label")).toBe("Increase value");

    // Text reset
    const resetBtn = container.querySelector(".cfg-input__reset");
    expect(resetBtn?.getAttribute("aria-label")).toBe("Reset to default");
  });
});

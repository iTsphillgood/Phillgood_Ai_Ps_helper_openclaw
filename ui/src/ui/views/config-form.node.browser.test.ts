import { render } from "lit";
import { describe, expect, it, vi } from "vitest";
import { renderNode } from "./config-form.node";

describe("config-form.node accessibility", () => {
  const baseProps = () => ({
    path: ["test"],
    hints: {},
    unsupported: new Set<string>(),
    disabled: false,
    onPatch: vi.fn(),
  });

  it("adds aria-label to array item remove button", () => {
    const container = document.createElement("div");
    render(
      renderNode({
        ...baseProps(),
        schema: {
          type: "array",
          items: { type: "string" },
        },
        value: ["item1"],
      }),
      container,
    );

    const removeBtn = container.querySelector(".cfg-array__item-remove");
    expect(removeBtn).not.toBeNull();
    expect(removeBtn?.getAttribute("aria-label")).toBe("Remove item");
  });

  it("adds aria-label to map entry remove button", () => {
    const container = document.createElement("div");
    render(
      renderNode({
        ...baseProps(),
        schema: {
          type: "object",
          additionalProperties: { type: "string" },
        },
        value: { key1: "value1" },
      }),
      container,
    );

    const removeBtn = container.querySelector(".cfg-map__item-remove");
    expect(removeBtn).not.toBeNull();
    expect(removeBtn?.getAttribute("aria-label")).toBe("Remove entry");
  });

  it("adds aria-label to number input buttons", () => {
    const container = document.createElement("div");
    render(
      renderNode({
        ...baseProps(),
        schema: { type: "number" },
        value: 10,
      }),
      container,
    );

    const buttons = container.querySelectorAll(".cfg-number__btn");
    expect(buttons.length).toBe(2);
    expect(buttons[0].getAttribute("aria-label")).toBe("Decrease value");
    expect(buttons[1].getAttribute("aria-label")).toBe("Increase value");
  });

  it("adds aria-label to reset button", () => {
    const container = document.createElement("div");
    render(
      renderNode({
        ...baseProps(),
        schema: { type: "string", default: "default" },
        value: "current",
      }),
      container,
    );

    const resetBtn = container.querySelector(".cfg-input__reset");
    expect(resetBtn).not.toBeNull();
    expect(resetBtn?.getAttribute("aria-label")).toBe("Reset to default");
  });
});

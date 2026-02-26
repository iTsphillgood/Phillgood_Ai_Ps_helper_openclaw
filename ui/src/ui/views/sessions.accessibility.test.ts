import { html } from "lit";
import { describe, it, expect, vi } from "vitest";
import type { GatewaySessionRow } from "../types";
import { renderRow } from "./sessions";

describe("sessions accessibility", () => {
  it("renders inputs with aria-labels", () => {
    const row: GatewaySessionRow = {
      key: "test-session",
      kind: "direct",
      updatedAt: Date.now(),
      modelProvider: "openai",
      thinkingLevel: null,
      verboseLevel: null,
      reasoningLevel: null,
      inputTokens: 0,
      outputTokens: 0,
      totalTokens: 0,
      contextTokens: 0,
    };

    const result = renderRow(row, "/", vi.fn(), vi.fn(), false);

    // Lit's TemplateResult has `strings` array which contains the HTML parts.
    // We check if the strings contain the aria-label attributes.
    // Since values are interpolated, the attributes should be part of the static strings
    // if they are static strings, or we might need to check if they are constructed dynamically.
    // In our implementation plan, we are adding static attributes like aria-label="...".

    const htmlString = result.strings.join("");

    // We expect these to be present after implementation
    // For now, this test will FAIL, which is good (TDD).
    expect(htmlString).toContain('aria-label="Session label"');
    expect(htmlString).toContain('aria-label="Thinking level"');
    expect(htmlString).toContain('aria-label="Verbose level"');
    expect(htmlString).toContain('aria-label="Reasoning level"');
  });
});

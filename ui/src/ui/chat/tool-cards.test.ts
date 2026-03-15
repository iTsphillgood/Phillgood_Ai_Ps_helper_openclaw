import { describe, expect, it } from "vitest";
import { extractToolCards, extractToolCardsCached } from "./tool-cards.ts";

describe("extractToolCardsCached", () => {
  it("should return identical results to extractToolCards on first call", () => {
    const message = {
      role: "assistant",
      content: [
        {
          type: "tool_call",
          name: "weather",
          arguments: '{"location":"London"}',
        },
      ],
    };

    const cached = extractToolCardsCached(message);
    const regular = extractToolCards(message);

    expect(cached).toEqual(regular);
  });

  it("should return cached reference on subsequent calls", () => {
    const message = {
      role: "assistant",
      content: [
        {
          type: "tool_call",
          name: "calculator",
          arguments: '{"expr":"2+2"}',
        },
      ],
    };

    const first = extractToolCardsCached(message);
    const second = extractToolCardsCached(message);

    expect(first).toBe(second);
  });

  it("should handle null or non-object safely", () => {
    expect(extractToolCardsCached(null)).toEqual([]);
    expect(extractToolCardsCached("not-an-object")).toEqual([]);
  });
});

import { describe, it, expect } from "vitest";
import { extractToolCards, extractToolCardsCached } from "./tool-cards";

describe("tool-cards", () => {
  describe("extractToolCards", () => {
    it("extracts tool calls from message content", () => {
      const message = {
        role: "assistant",
        content: [
          {
            type: "tool_call",
            name: "get_weather",
            arguments: '{"location": "San Francisco"}',
          },
        ],
      };
      const cards = extractToolCards(message);
      expect(cards).toHaveLength(1);
      expect(cards[0]).toEqual({
        kind: "call",
        name: "get_weather",
        args: { location: "San Francisco" },
      });
    });

    it("coerces string arguments to JSON if possible", () => {
      const message = {
        role: "assistant",
        content: [
          {
            type: "tool_use",
            name: "calculator",
            args: "[1, 2, 3]",
          },
        ],
      };
      const cards = extractToolCards(message);
      expect(cards[0].args).toEqual([1, 2, 3]);
    });

    it("leaves string arguments as string if invalid JSON", () => {
      const message = {
        role: "assistant",
        content: [
          {
            type: "tool_use",
            name: "search",
            args: "invalid json",
          },
        ],
      };
      const cards = extractToolCards(message);
      expect(cards[0].args).toBe("invalid json");
    });

    it("extracts tool results from content", () => {
      const message = {
        role: "tool",
        content: [
          {
            type: "tool_result",
            name: "get_weather",
            content: "Sunny",
          },
        ],
      };
      const cards = extractToolCards(message);
      expect(cards).toHaveLength(1);
      expect(cards[0]).toEqual({
        kind: "result",
        name: "get_weather",
        text: "Sunny",
      });
    });

    it("extracts tool results from message properties (legacy/fallback)", () => {
      const message = {
        role: "tool_result",
        toolName: "legacy_tool",
        content: "Legacy output",
      };
      const cards = extractToolCards(message);
      expect(cards).toHaveLength(1);
      expect(cards[0]).toEqual({
        kind: "result",
        name: "legacy_tool",
        text: "Legacy output",
      });
    });

    it("returns empty array for text-only messages", () => {
      const message = {
        role: "user",
        content: "Hello world",
      };
      const cards = extractToolCards(message);
      expect(cards).toHaveLength(0);
    });

    it("returns empty array for non-tool content array", () => {
      const message = {
        role: "assistant",
        content: [{ type: "text", text: "Hello" }],
      };
      const cards = extractToolCards(message);
      expect(cards).toHaveLength(0);
    });
  });

  describe("extractToolCardsCached", () => {
    it("returns same result as extractToolCards", () => {
      const message = {
        role: "assistant",
        content: [
          {
            type: "tool_call",
            name: "test",
            arguments: "{}",
          },
        ],
      };
      const fresh = extractToolCards(message);
      const cached = extractToolCardsCached(message);
      expect(cached).toEqual(fresh);
    });

    it("returns stable reference for same object", () => {
      const message = {
        role: "assistant",
        content: [
          {
            type: "tool_call",
            name: "test",
            arguments: "{}",
          },
        ],
      };
      const first = extractToolCardsCached(message);
      const second = extractToolCardsCached(message);
      expect(first).toBe(second); // Same array instance
    });

    it("recomputes for different objects with same content", () => {
      const content = [
        {
          type: "tool_call",
          name: "test",
          arguments: "{}",
        },
      ];
      const msg1 = { role: "assistant", content };
      const msg2 = { role: "assistant", content };
      const res1 = extractToolCardsCached(msg1);
      const res2 = extractToolCardsCached(msg2);
      expect(res1).toEqual(res2);
      expect(res1).not.toBe(res2); // Different array instances
    });

    it("handles non-object inputs gracefully", () => {
      expect(extractToolCardsCached(null)).toEqual([]);
      expect(extractToolCardsCached("string")).toEqual([]);
    });
  });
});

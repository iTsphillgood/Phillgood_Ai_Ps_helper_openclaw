import { describe, expect, it } from "vitest";
import { extractImagesCached } from "./grouped-render.ts";

describe("extractImagesCached", () => {
  it("should handle image extracting and caching", () => {
    const message = {
      role: "user",
      content: [
        {
          type: "image",
          url: "https://example.com/image.png",
        },
      ],
    };

    const first = extractImagesCached(message);
    expect(first).toEqual([{ url: "https://example.com/image.png" }]);

    const second = extractImagesCached(message);
    expect(first).toBe(second);
  });

  it("should handle null or non-object safely", () => {
    expect(extractImagesCached(null)).toEqual([]);
    expect(extractImagesCached("not-an-object")).toEqual([]);
  });
});

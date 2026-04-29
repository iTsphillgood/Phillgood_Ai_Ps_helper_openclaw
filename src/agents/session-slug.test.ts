import crypto from "node:crypto";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createSessionSlug } from "./session-slug.js";

vi.mock("node:crypto", () => ({
  default: {
    randomInt: vi.fn().mockReturnValue(0),
    randomBytes: vi.fn().mockReturnValue({ toString: () => "000000" }),
  },
}));

describe("session slug", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.mocked(crypto.randomInt).mockReturnValue(0);
  });

  it("generates a two-word slug by default", () => {
    const slug = createSessionSlug();
    expect(slug).toBe("amber-atlas");
  });

  it("adds a numeric suffix when the base slug is taken", () => {
    const slug = createSessionSlug((id) => id === "amber-atlas");
    expect(slug).toBe("amber-atlas-2");
  });

  it("falls back to three words when collisions persist", () => {
    const slug = createSessionSlug((id) => /^amber-atlas(-\d+)?$/.test(id));
    expect(slug).toBe("amber-atlas-atlas");
  });
});

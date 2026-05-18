import { afterEach, describe, expect, it, vi } from "vitest";
import { createSessionSlug } from "./session-slug.js";

describe("session slug", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("generates a two-word slug by default", () => {
    const slug = createSessionSlug();
    expect(slug.split("-").length).toBe(2);
  });

  it("adds a numeric suffix when the base slug is taken", () => {
    let callCount = 0;
    const slug = createSessionSlug((_id) => {
      if (callCount === 0) {
        callCount++;
        return true; // Take the base word
      }
      return false; // Free the 2 suffix
    });
    expect(slug).toMatch(/^[a-z]+-[a-z]+-2$/);
  });

  it("falls back to three words when collisions persist", () => {
    const slug = createSessionSlug((id) => /^[a-z]+-[a-z]+(-\d+)?$/.test(id));
    expect(slug.split("-").length).toBe(3);
  });
});

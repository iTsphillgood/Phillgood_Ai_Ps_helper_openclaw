import { describe, expect, it } from "vitest";
import { generateUUID } from "./uuid.ts";

describe("generateUUID", () => {
  it("uses crypto.randomUUID when available", () => {
    const id = generateUUID({
      randomUUID: () => "randomuuid",
      getRandomValues: () => {
        throw new Error("should not be called");
      },
    });

    expect(id).toBe("randomuuid");
  });

  it("falls back to crypto.getRandomValues", () => {
    const id = generateUUID({
      getRandomValues: (bytes) => {
        // @ts-expect-error
        for (let i = 0; i < bytes.length; i++) {
          // @ts-expect-error
          bytes[i] = i;
        }
        return bytes;
      },
    });

    expect(id).toBe("00010203-0405-4607-8809-0a0b0c0d0e0f");
  });

  it("throws an error when crypto is missing to avoid insecure UUIDs", () => {
    expect(() => generateUUID(null)).toThrow("Crypto API missing. Cannot securely generate UUID.");
  });
});

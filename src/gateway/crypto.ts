import { createHash, timingSafeEqual } from "node:crypto";

/**
 * Compares two strings using constant-time comparison to prevent timing attacks.
 * It hashes both strings using SHA-256 and compares the digests.
 * This avoids leaking the length of the strings.
 */
export function secureCompare(a: string, b: string): boolean {
  const hashA = createHash("sha256").update(a).digest();
  const hashB = createHash("sha256").update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

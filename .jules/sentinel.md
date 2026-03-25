## 2025-02-18 - Fix Timing Attacks in Secret Comparison

**Vulnerability:** Found multiple instances where string lengths were compared before performing `crypto.timingSafeEqual` or where a dummy buffer `Buffer.alloc(1)` was used if length didn't match.

**Learning:** Returning early on length mismatch or using a dummy buffer still leaks timing information (either $O(1)$ fast return or distinct timing profile vs identical lengths), enabling length-based side channel attacks on secrets.

**Prevention:** Always hash both inputs to a fixed length (e.g., using `createHash("sha256")`) before passing them to `timingSafeEqual`, guaranteeing uniform operation time regardless of input length.

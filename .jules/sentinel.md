## 2025-03-09 - Fix timing attack vulnerability in webhook signature verification
**Vulnerability:** Timing attack via early-return buffer comparison in webhook signature verification (`timingSafeEqual` padded buffers and dummy comparisons).
**Learning:** Even if `crypto.timingSafeEqual` is used, unequal strings or differently padded buffers can still leak timing data if length checks shortcut early or involve varying iteration times.
**Prevention:** Always hash input strings with a constant-time hashing algorithm (e.g. SHA-256) before passing them to `crypto.timingSafeEqual`.

## 2025-04-01 - Insecure Usage of crypto.timingSafeEqual
**Vulnerability:** Multiple webhooks used early-length return or dummy buffers (`Buffer.alloc`) with `crypto.timingSafeEqual`. This exposes $O(1)$ fast-paths for mismatched lengths, re-introducing timing vulnerabilities.
**Learning:** Developers attempted to prevent timing attacks using `timingSafeEqual`, but circumvented its protections by manually short-circuiting on length mismatches (as `timingSafeEqual` natively throws on unequal buffer lengths).
**Prevention:** Always normalize input lengths via a cryptographic hash (e.g., SHA-256) prior to using `timingSafeEqual`, as correctly implemented by the internal `safeEqualSecret` utility.

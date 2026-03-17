## 2024-05-24 - Node.js timingSafeEqual Length Leak
**Vulnerability:** `crypto.timingSafeEqual` throws on length mismatch, leading to early returns that leak the secret length.
**Learning:** Checking lengths before `timingSafeEqual` creates a timing side-channel that allows an attacker to discover the expected length of a secret/signature by brute-forcing lengths.
**Prevention:** Use a Hash-and-Compare approach (e.g. hash both strings with SHA-256 before `timingSafeEqual`) to normalize lengths perfectly, or add a dummy comparison `crypto.timingSafeEqual(dummyBuffer, dummyBuffer)` inside the mismatch condition to ensure constant execution time.

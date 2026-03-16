## 2025-03-16 - Timing Attack Length Leak
**Vulnerability:** Length checks before `crypto.timingSafeEqual` were returning `false` early, allowing attackers to leak the expected string/buffer length via timing attack.
**Learning:** `crypto.timingSafeEqual` requires equal length buffers. Developers were returning early on length mismatches to avoid errors, inadvertently leaking expected lengths.
**Prevention:** Always perform a dummy comparison `crypto.timingSafeEqual(dummyBuffer, dummyBuffer)` before returning `false` on a length mismatch to ensure constant time execution.

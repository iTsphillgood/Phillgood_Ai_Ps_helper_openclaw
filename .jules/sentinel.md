## 2024-05-18 - [Prevent timing attacks leaking buffer lengths in timingSafeEqual calls]

**Vulnerability:** Several places in the codebase were using `timingSafeEqual` directly on buffers/strings but returning early if the lengths didn't match. An attacker could measure the timing of the early return to determine the length of the expected secret.
**Learning:** Early length checks defeat the purpose of `timingSafeEqual`. While `timingSafeEqual` throws if lengths are different (which is why the length check is there), an early return reveals the length via timing.
**Prevention:** When lengths differ, still call `timingSafeEqual(dummy, dummy)` (where dummy is one of the buffers) before returning false, to ensure the operation takes a similar amount of time regardless of length mismatch.

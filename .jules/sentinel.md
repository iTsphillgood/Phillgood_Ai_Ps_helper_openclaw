## 2025-05-19 - Timing Attack Vulnerability in length mismatch checks
**Vulnerability:** In `timingSafeEqual`, unequal length buffers were compared using `dummy` compared to `dummy` to simulate constant time execution before returning false.
**Learning:** Checking lengths beforehand and executing a `dummy` buffer comparison is an $O(1)$ operation which executes faster than comparing the actual full strings ($O(N)$). This leaks timing information, allowing attackers to guess the correct length of a token/secret.
**Prevention:** Do not check lengths and exit early or use dummy buffers with `crypto.timingSafeEqual`. Instead, hash both inputs to a fixed length (e.g. using SHA-256) before passing them to `timingSafeEqual`.

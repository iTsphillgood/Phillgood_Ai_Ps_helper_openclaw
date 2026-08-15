## 2024-03-09 - [Webhook Timing Side-Channel]
**Vulnerability:** Multiple extensions used vulnerable custom implementations of `timingSafeEqual` that either failed early on length mismatch (leaking length) or used dummy allocations that still left minor timing differences.
**Learning:** `crypto.timingSafeEqual` throws if buffer lengths do not match, tempting developers to write insecure wrappers that exit early.
**Prevention:** Always hash the inputs to a fixed length (e.g., using SHA-256) before passing them to `crypto.timingSafeEqual` to guarantee constant length and zero timing leakage.

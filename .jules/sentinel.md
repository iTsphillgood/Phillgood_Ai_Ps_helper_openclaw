## 2024-05-18 - Prevent timing attacks with `crypto.timingSafeEqual` length mismatch handling

**Vulnerability:** Usage of `crypto.timingSafeEqual` returned early or used a dummy buffer comparison when checking token lengths that mismatched, leaking timing information (O(1) compared to O(N)).
**Learning:** Checking string lengths before doing `timingSafeEqual` defeats the purpose of constant-time checking, because different length inputs will return earlier than same length inputs that then go through `timingSafeEqual` checking.
**Prevention:** Hash the strings using `crypto.createHash('sha256')` and `crypto.timingSafeEqual` on the resulting hashes instead of strings to ensure the inputs are always same length strings for comparison, thus always constant time.

## 2024-06-05 - Timing attack in length comparison before timingSafeEqual
**Vulnerability:** Comparing the length of a token/secret and returning early before `crypto.timingSafeEqual` leaks the expected token length via timing attack.
**Learning:** Early length checks expose exactly how long the expected string is, enabling attackers to narrow down the search space for brute force attacks. Even if `timingSafeEqual` is used later, the early return defeats the purpose for length discovery.
**Prevention:** If strings might be different lengths, either use a dummy `crypto.timingSafeEqual(dummy, dummy)` comparison before returning false, or hash both strings with SHA256 before comparison (which guarantees uniform length and masks the original length).

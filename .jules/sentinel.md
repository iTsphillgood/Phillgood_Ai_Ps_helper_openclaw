## 2024-05-24 - Format local execution costs correctly

**Vulnerability:** Cost values of $0.00 are confusing to users running models locally, leading to uncertainty about whether they are actually being charged.
**Learning:** Displaying strictly `0` or `$0.00` doesn't explicitly guarantee that the usage is free, causing friction for local model adoption.
**Prevention:** Intercept strict zero values in formatting functions and replace them with 'Free'.

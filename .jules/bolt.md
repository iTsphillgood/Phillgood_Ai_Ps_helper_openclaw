## 2024-04-01 - Avoid repeated map/filter chains in UI hot paths
**Learning:** Chaining `.split()`, `.map()`, `.filter()`, and another `.map()` causes multiple intermediate array allocations and `O(n)` passes. In UI hot paths like chat rendering, this impacts performance.
**Action:** Replace functional array chaining with a single iteration block for string building to bypass intermediate array overhead.

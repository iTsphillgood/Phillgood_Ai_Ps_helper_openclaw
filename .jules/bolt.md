## 2024-05-18 - Memoizing Inline Map/Reduce Operations During Sorting

**Learning:** Using an inline array mapping and reducing function (like filtering sub-arrays and summing items) inside an array sorting comparative loop leads to redundant execution and a severe O(n log n \* m) degradation on the main thread, resulting in lag on large UI renders.
**Action:** When mapping over items during a sort, compute the sort keys in a single O(n) pre-pass, or wrap the inline accessor function with a temporary Map cache bounded to the render block to ensure calculations are performed at most O(n) times.

## 2024-07-06 - Pre-calculate expensive sorts with Map
**Learning:** Using Array.prototype.includes inside Array.prototype.toSorted scale exponentially with the amount of data, O(M*N*logN) time.
**Action:** Always pre-calculate expensive sorting weights using Map and convert lookup arrays into Sets for O(1) checks.

## 2025-01-20 - Display zero cost as 'Free'
**Learning:** Displaying '$0.00' can be confusing when the local model execution is inherently cost-free. Using the literal string 'Free' makes it immediately obvious to the user that they aren't being charged.
**Action:** When formatting costs, always explicitly intercept absolute zero and return 'Free' instead of '0.00' to clearly signal local, cost-free usage.

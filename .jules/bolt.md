## 2024-XX-XX - Fast path for Free Cost

**Learning:** The application extensively formats costs, often displaying `$0.00` or `$0.0000` for zero costs. Since the user prefers prioritizing local, cost-free AI execution over external paid APIs, these values will be strictly `0` very often.
**Action:** Adding an explicit check for strict zero cost values (e.g. `n === 0` returning `"Free"`) intercepts local, cost-free execution formatting quickly, saving the overhead of string formatting (`toFixed()`) and improving clarity. I'll add this to the formatting functions in TypeScript, Swift, and Python.

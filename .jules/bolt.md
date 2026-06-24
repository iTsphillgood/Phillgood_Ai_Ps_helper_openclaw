## 2024-05-24 - Avoid Template Literals for Simple String Concatenation

**Learning:** In V8/Node.js, using template literals for simple string concatenation like `` `$${n.toFixed(decimals)}` `` is marginally slower (by about 2-3%) compared to direct string concatenation `'$' + n.toFixed(decimals)`. While the performance difference is small, the codebase style guide (typescript-eslint) also enforces avoiding unnecessary template literals.
**Action:** Always prefer simple string concatenation over template literals when concatenating simple strings and variables.

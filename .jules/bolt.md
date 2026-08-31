## 2025-03-29 - Code Region Regex Optimization
**Learning:** In high-frequency text processing paths (like message parsing and rendering), running complex markdown `matchAll` regexes on strings that contain no code blocks causes unnecessary performance overhead.
**Action:** Use a fast-path condition like `if (text.indexOf("\`") === -1 && text.indexOf("~") === -1)` to bypass expensive operations entirely when no markdown code block markers are present.

## 2025-03-09 - [UI Chat Rendering Performance]
**Learning:** Functional array chaining like `.map().filter().map()` causes significant intermediate array allocation overhead in hot paths like `ui/src/ui/chat/message-extract.ts`.
**Action:** Always refactor these to use single iteration blocks (e.g., `for...of` loops) with string concatenation to bypass intermediate array allocation overhead and improve GC performance.

## 2024-05-24 - [Optimize chat message text extraction]
**Learning:** High-frequency rendering paths (like message extraction in UI layers) were using functional array operations (`.map().filter().join()`) and heavy regular expressions, slowing down chat rendering.
**Action:** Replaced functional array operations with traditional `for` loops in `extractText` and `extractRawText`, and added fast-path static string checks (`.startsWith("[")`, `.indexOf("<")`) before applying regex patterns in `stripEnvelope` and `extractThinking` respectively to speed up parsing messages.

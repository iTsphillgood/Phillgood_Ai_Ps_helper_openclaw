import { stripInboundMetadata } from "../../../../src/auto-reply/reply/strip-inbound-meta.js";
import { stripEnvelope } from "../../../../src/shared/chat-envelope.js";
import { stripThinkingTags } from "../format.ts";

const textCache = new WeakMap<object, string | null>();
const thinkingCache = new WeakMap<object, string | null>();

function processMessageText(text: string, role: string): string {
  const shouldStripInboundMetadata = role.toLowerCase() === "user";
  if (role === "assistant") {
    return stripThinkingTags(text);
  }
  return shouldStripInboundMetadata
    ? stripInboundMetadata(stripEnvelope(text))
    : stripEnvelope(text);
}

export function extractText(message: unknown): string | null {
  const m = message as Record<string, unknown>;
  const role = typeof m.role === "string" ? m.role : "";
  const raw = extractRawText(message);
  if (!raw) {
    return null;
  }
  return processMessageText(raw, role);
}

export function extractTextCached(message: unknown): string | null {
  if (!message || typeof message !== "object") {
    return extractText(message);
  }
  const obj = message;
  if (textCache.has(obj)) {
    return textCache.get(obj) ?? null;
  }
  const value = extractText(message);
  textCache.set(obj, value);
  return value;
}

export function extractThinking(message: unknown): string | null {
  const m = message as Record<string, unknown>;
  const content = m.content;

  // ⚡ Bolt: Use a single-pass loop with string concatenation instead of .map().filter().join()
  // to avoid intermediate array allocations and reduce GC overhead during message streaming.
  let hasThinkingParts = false;
  let thinkingPartsStr = "";

  if (Array.isArray(content)) {
    for (let i = 0; i < content.length; i++) {
      const item = content[i] as Record<string, unknown>;
      if (item && item.type === "thinking" && typeof item.thinking === "string") {
        const cleaned = item.thinking.trim();
        if (cleaned) {
          if (hasThinkingParts) {
            thinkingPartsStr += "\n" + cleaned;
          } else {
            thinkingPartsStr = cleaned;
            hasThinkingParts = true;
          }
        }
      }
    }
  }

  if (hasThinkingParts) {
    return thinkingPartsStr;
  }

  // Back-compat: older logs may still have <think> tags inside text blocks.
  const rawText = extractRawText(message);

  // ⚡ Bolt: Fast-path string check to bypass expensive regex when text doesn't contain `<think>` tags.
  if (!rawText || rawText.indexOf("<") === -1 || rawText.search(/<\s*think/i) === -1) {
    return null;
  }
  const matches = [
    ...rawText.matchAll(/<\s*think(?:ing)?\s*>([\s\S]*?)<\s*\/\s*think(?:ing)?\s*>/gi),
  ];
  const extracted = matches.map((m) => (m[1] ?? "").trim()).filter(Boolean);
  return extracted.length > 0 ? extracted.join("\n") : null;
}

export function extractThinkingCached(message: unknown): string | null {
  if (!message || typeof message !== "object") {
    return extractThinking(message);
  }
  const obj = message;
  if (thinkingCache.has(obj)) {
    return thinkingCache.get(obj) ?? null;
  }
  const value = extractThinking(message);
  thinkingCache.set(obj, value);
  return value;
}

export function extractRawText(message: unknown): string | null {
  const m = message as Record<string, unknown>;
  const content = m.content;
  if (typeof content === "string") {
    return content;
  }
  if (Array.isArray(content)) {
    // ⚡ Bolt: Use a single-pass loop with string concatenation instead of .map().filter().join()
    // to avoid intermediate array allocations and reduce GC overhead during message streaming.
    let hasParts = false;
    let partsStr = "";
    for (let i = 0; i < content.length; i++) {
      const item = content[i] as Record<string, unknown>;
      if (item && item.type === "text" && typeof item.text === "string") {
        if (hasParts) {
          partsStr += "\n" + item.text;
        } else {
          partsStr = item.text;
          hasParts = true;
        }
      }
    }
    if (hasParts) {
      return partsStr;
    }
  }
  if (typeof m.text === "string") {
    return m.text;
  }
  return null;
}

export function formatReasoningMarkdown(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) {
    return "";
  }
  const lines = trimmed
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => `_${line}_`);
  return lines.length ? ["_Reasoning:_", ...lines].join("\n") : "";
}

import { stripThinkingTags } from "../format";

const ENVELOPE_PREFIX = /^\[([^\]]+)\]\s*/;
const ENVELOPE_CHANNELS = [
  "WebChat",
  "WhatsApp",
  "Telegram",
  "Signal",
  "Slack",
  "Discord",
  "iMessage",
  "Teams",
  "Matrix",
  "Zalo",
  "Zalo Personal",
  "BlueBubbles",
];

const ENVELOPE_CHANNELS_PREFIXES = ENVELOPE_CHANNELS.map((c) => `${c} `);
const DATE_REGEX_1 = /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}Z\b/;
const DATE_REGEX_2 = /\d{4}-\d{2}-\d{2} \d{2}:\d{2}\b/;

const textCache = new WeakMap<object, string | null>();
const thinkingCache = new WeakMap<object, string | null>();

function looksLikeEnvelopeHeader(header: string): boolean {
  for (let i = 0; i < ENVELOPE_CHANNELS_PREFIXES.length; i++) {
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    if (header.startsWith(ENVELOPE_CHANNELS_PREFIXES[i]!)) return true;
  }

  if (DATE_REGEX_1.test(header) || DATE_REGEX_2.test(header)) return true;

  return false;
}

export function stripEnvelope(text: string): string {
  // fast path for non-envelope text
  if (!text.startsWith("[")) return text;

  const match = text.match(ENVELOPE_PREFIX);
  if (!match) return text;
  const header = match[1] ?? "";
  if (!looksLikeEnvelopeHeader(header)) return text;
  return text.slice(match[0].length);
}

export function extractText(message: unknown): string | null {
  const m = message as Record<string, unknown>;
  const role = typeof m.role === "string" ? m.role : "";
  const content = m.content;
  if (typeof content === "string") {
    const processed = role === "assistant" ? stripThinkingTags(content) : stripEnvelope(content);
    return processed;
  }
  if (Array.isArray(content)) {
    let result = "";
    let first = true;
    for (let i = 0; i < content.length; i++) {
      const item = content[i] as Record<string, unknown>;
      if (item && item.type === "text" && typeof item.text === "string") {
        if (!first) {
          result += "\n";
        }
        result += item.text;
        first = false;
      }
    }
    if (!first) {
      const processed = role === "assistant" ? stripThinkingTags(result) : stripEnvelope(result);
      return processed;
    }
  }
  if (typeof m.text === "string") {
    const processed = role === "assistant" ? stripThinkingTags(m.text) : stripEnvelope(m.text);
    return processed;
  }
  return null;
}

export function extractTextCached(message: unknown): string | null {
  if (!message || typeof message !== "object") return extractText(message);
  const obj = message as object;
  if (textCache.has(obj)) return textCache.get(obj) ?? null;
  const value = extractText(message);
  textCache.set(obj, value);
  return value;
}

export function extractThinking(message: unknown): string | null {
  const m = message as Record<string, unknown>;
  const content = m.content;

  if (Array.isArray(content)) {
    let result = "";
    let first = true;
    for (let i = 0; i < content.length; i++) {
      const item = content[i] as Record<string, unknown>;
      if (item && item.type === "thinking" && typeof item.thinking === "string") {
        const cleaned = item.thinking.trim();
        if (cleaned) {
          if (!first) result += "\n";
          result += cleaned;
          first = false;
        }
      }
    }
    if (!first) return result;
  }

  // Back-compat: older logs may still have <think> tags inside text blocks.
  const rawText = extractRawText(message);
  if (!rawText) return null;

  const matches = [
    ...rawText.matchAll(/<\s*think(?:ing)?\s*>([\s\S]*?)<\s*\/\s*think(?:ing)?\s*>/gi),
  ];
  let result = "";
  let first = true;
  for (let i = 0; i < matches.length; i++) {
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    const cleaned = (matches[i]![1] ?? "").trim();
    if (cleaned) {
      if (!first) result += "\n";
      result += cleaned;
      first = false;
    }
  }

  return first ? null : result;
}

export function extractThinkingCached(message: unknown): string | null {
  if (!message || typeof message !== "object") return extractThinking(message);
  const obj = message as object;
  if (thinkingCache.has(obj)) return thinkingCache.get(obj) ?? null;
  const value = extractThinking(message);
  thinkingCache.set(obj, value);
  return value;
}

export function extractRawText(message: unknown): string | null {
  const m = message as Record<string, unknown>;
  const content = m.content;
  if (typeof content === "string") return content;

  if (Array.isArray(content)) {
    let result = "";
    let first = true;
    for (let i = 0; i < content.length; i++) {
      const item = content[i] as Record<string, unknown>;
      if (item && item.type === "text" && typeof item.text === "string") {
        if (!first) result += "\n";
        result += item.text;
        first = false;
      }
    }
    if (!first) return result;
  }

  if (typeof m.text === "string") return m.text;
  return null;
}

export function formatReasoningMarkdown(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return "";
  const lines = trimmed
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => `_${line}_`);
  return lines.length ? ["_Reasoning:_", ...lines].join("\n") : "";
}

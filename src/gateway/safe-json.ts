export function safeJsonStringify(value: unknown): string {
  const json = JSON.stringify(value);
  if (typeof json !== "string") {
    return "undefined";
  }
  return json.replace(/[<>/\u2028\u2029]/g, (char) => {
    switch (char) {
      case "<":
        return "\\u003c";
      case ">":
        return "\\u003e";
      case "/":
        return "\\u002f";
      case "\u2028":
        return "\\u2028";
      case "\u2029":
        return "\\u2029";
      default:
        return char;
    }
  });
}

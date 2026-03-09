import crypto from "node:crypto";

export function validateLineSignature(
  body: string,
  signature: string,
  channelSecret: string,
): boolean {
  const hash = crypto.createHmac("SHA256", channelSecret).update(body).digest("base64");
  const hA = crypto.createHash("sha256").update(hash).digest();
  const hB = crypto.createHash("sha256").update(signature).digest();
  return crypto.timingSafeEqual(hA, hB);
}

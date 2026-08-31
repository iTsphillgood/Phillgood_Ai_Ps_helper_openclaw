import crypto from "node:crypto";

export function validateLineSignature(
  body: string,
  signature: string,
  channelSecret: string,
): boolean {
  const hash = crypto.createHmac("SHA256", channelSecret).update(body).digest("base64");
  const hashA = crypto.createHash("sha256").update(hash).digest();
  const hashB = crypto.createHash("sha256").update(signature).digest();

  // Use constant-time comparison to prevent timing attacks.
  return crypto.timingSafeEqual(hashA, hashB);
}

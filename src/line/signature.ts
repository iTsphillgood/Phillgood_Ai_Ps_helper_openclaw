import crypto from "node:crypto";

export function validateLineSignature(
  body: string,
  signature: string,
  channelSecret: string,
): boolean {
  const hash = crypto.createHmac("SHA256", channelSecret).update(body).digest("base64");
  const hashBuffer = crypto.createHash("sha256").update(Buffer.from(hash)).digest();
  const signatureBuffer = crypto.createHash("sha256").update(Buffer.from(signature)).digest();

  // Use constant-time comparison to prevent timing attacks.
  return crypto.timingSafeEqual(hashBuffer, signatureBuffer);
}

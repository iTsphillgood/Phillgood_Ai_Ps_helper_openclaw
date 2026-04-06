import crypto from "node:crypto";

export function validateLineSignature(
  body: string,
  signature: string,
  channelSecret: string,
): boolean {
  const hash = crypto.createHmac("SHA256", channelSecret).update(body).digest("base64");
  const hashBuffer = Buffer.from(hash);
  const signatureBuffer = Buffer.from(signature);

  // Hash inputs first to ensure constant length for comparison
  const secureHash = (buf: Buffer) => crypto.createHash("sha256").update(buf).digest();

  return crypto.timingSafeEqual(secureHash(hashBuffer), secureHash(signatureBuffer));
}

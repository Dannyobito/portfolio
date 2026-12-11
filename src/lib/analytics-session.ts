import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { ANALYTICS_SESSION_MAX_AGE_SECONDS } from "./analytics-config.ts";

function safeEqual(left: string, right: string): boolean {
  const leftDigest = createHash("sha256").update(left).digest();
  const rightDigest = createHash("sha256").update(right).digest();
  return timingSafeEqual(leftDigest, rightDigest);
}

export function verifyAnalyticsPassword(
  provided: string,
  expected: string,
): boolean {
  return safeEqual(provided, expected);
}

export function createAnalyticsSession(
  secret: string,
  now = Date.now(),
): string {
  const expiresAt = Math.floor(now / 1000) + ANALYTICS_SESSION_MAX_AGE_SECONDS;
  const signature = createHmac("sha256", secret)
    .update(`analytics-session:${expiresAt}`)
    .digest("hex");
  return `${expiresAt}.${signature}`;
}

export function verifyAnalyticsSession(
  token: string,
  secret: string,
  now = Date.now(),
): boolean {
  const [expiresAtText, signature, extra] = token.split(".");
  if (!expiresAtText || !signature || extra) return false;

  const expiresAt = Number(expiresAtText);
  if (!Number.isInteger(expiresAt) || expiresAt <= Math.floor(now / 1000))
    return false;

  const expected = createHmac("sha256", secret)
    .update(`analytics-session:${expiresAt}`)
    .digest("hex");
  return safeEqual(signature, expected);
}

import { createHmac } from "node:crypto";

export function createDailyVisitorHash(
  ipAddress: string,
  userAgent: string,
  day: string,
  secret: string,
): string {
  const dailyKey = createHmac("sha256", secret)
    .update(`analytics:${day}`)
    .digest();
  return createHmac("sha256", dailyKey)
    .update(`${ipAddress.trim()}\n${userAgent.trim()}`)
    .digest("hex");
}

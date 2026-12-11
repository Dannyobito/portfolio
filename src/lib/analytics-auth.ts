import { cookies } from "next/headers";
import { ANALYTICS_SESSION_COOKIE } from "./analytics-config";
import { verifyAnalyticsSession } from "./analytics-session";

export async function hasAnalyticsSession(): Promise<boolean> {
  const secret = process.env.ANALYTICS_SESSION_SECRET;
  if (!secret) return false;

  const cookieStore = await cookies();
  const token = cookieStore.get(ANALYTICS_SESSION_COOKIE)?.value;
  return token ? verifyAnalyticsSession(token, secret) : false;
}

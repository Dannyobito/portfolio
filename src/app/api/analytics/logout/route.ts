import { cookies } from "next/headers";
import { ANALYTICS_SESSION_COOKIE } from "@/lib/analytics-config";

export async function POST(): Promise<Response> {
  const cookieStore = await cookies();
  cookieStore.delete(ANALYTICS_SESSION_COOKIE);
  return Response.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
}

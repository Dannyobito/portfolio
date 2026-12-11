import { cookies } from "next/headers";
import {
  ANALYTICS_SESSION_COOKIE,
  ANALYTICS_SESSION_MAX_AGE_SECONDS,
} from "@/lib/analytics-config";
import {
  createAnalyticsSession,
  verifyAnalyticsPassword,
} from "@/lib/analytics-session";

export async function POST(request: Request): Promise<Response> {
  const expectedPassword = process.env.ANALYTICS_ADMIN_PASSWORD;
  const sessionSecret = process.env.ANALYTICS_SESSION_SECRET;
  if (!expectedPassword || !sessionSecret) {
    return Response.json(
      { error: "Analytics login is not configured." },
      { status: 503 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const password =
    body && typeof body === "object"
      ? (body as Record<string, unknown>).password
      : null;
  if (
    typeof password !== "string" ||
    password.length > 1024 ||
    !verifyAnalyticsPassword(password, expectedPassword)
  ) {
    return Response.json({ error: "Incorrect password." }, { status: 401 });
  }

  const cookieStore = await cookies();
  cookieStore.set(
    ANALYTICS_SESSION_COOKIE,
    createAnalyticsSession(sessionSecret),
    {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: ANALYTICS_SESSION_MAX_AGE_SECONDS,
    },
  );

  return Response.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } },
  );
}

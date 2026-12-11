import { deleteExpiredAnalytics } from "@/lib/analytics-store";

export async function GET(request: Request): Promise<Response> {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    const deleted = await deleteExpiredAnalytics();
    return Response.json(
      { deleted },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return Response.json(
      { error: "Analytics cleanup failed." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}

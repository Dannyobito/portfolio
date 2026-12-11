import { hasAnalyticsSession } from "@/lib/analytics-auth";
import { getAnalyticsReport } from "@/lib/analytics-store";

export async function GET(request: Request): Promise<Response> {
  if (!(await hasAnalyticsSession())) {
    return Response.json(
      { error: "Unauthorized" },
      { status: 401, headers: { "Cache-Control": "no-store" } },
    );
  }

  const requestedDays = Number(
    new URL(request.url).searchParams.get("days") ?? "30",
  );
  const days = [7, 30, 90].includes(requestedDays) ? requestedDays : 30;

  try {
    const report = await getAnalyticsReport(days);
    return Response.json(report, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json(
      { error: "Analytics storage is unavailable." },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}

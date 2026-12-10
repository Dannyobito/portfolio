import { isIP } from "node:net";
import { ANALYTICS_COLLECTION } from "@/lib/analytics-config";
import {
  parseTrackingEvent,
} from "@/lib/analytics-core";
import { createDailyVisitorHash } from "@/lib/analytics-hash";
import {
  insertAnalyticsEvent,
  type AnalyticsRequestMetadata,
} from "@/lib/analytics-store";

export const runtime = "nodejs";

function headerValue(
  request: Request,
  name: string,
  maxLength: number,
): string | null {
  const value = request.headers.get(name)?.trim();
  return value && value.length <= maxLength ? value : null;
}

function decodeLocation(value: string | null): string | null {
  if (!value) return null;
  try {
    return (
      decodeURIComponent(value)
        .replace(/[\u0000-\u001f\u007f]/g, "")
        .slice(0, 100) || null
    );
  } catch {
    return value.replace(/[\u0000-\u001f\u007f]/g, "").slice(0, 100) || null;
  }
}

function classifyClient(
  userAgent: string,
): Pick<
  AnalyticsRequestMetadata,
  "deviceType" | "browser" | "operatingSystem"
> {
  const deviceType = /ipad|tablet|kindle|silk/i.test(userAgent)
    ? "tablet"
    : /mobile|iphone|ipod|android/i.test(userAgent)
      ? "mobile"
      : "desktop";
  const browser = /edg\//i.test(userAgent)
    ? "Edge"
    : /opr\//i.test(userAgent)
      ? "Opera"
      : /firefox\//i.test(userAgent)
        ? "Firefox"
        : /chrome\//i.test(userAgent)
          ? "Chrome"
          : /safari\//i.test(userAgent)
            ? "Safari"
            : "Other";
  const operatingSystem = /windows/i.test(userAgent)
    ? "Windows"
    : /android/i.test(userAgent)
      ? "Android"
      : /iphone|ipad|ipod/i.test(userAgent)
        ? "iOS"
        : /macintosh|mac os/i.test(userAgent)
          ? "macOS"
          : /linux/i.test(userAgent)
            ? "Linux"
            : "Other";

  return { deviceType, browser, operatingSystem };
}

export async function POST(request: Request): Promise<Response> {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 4096) return new Response(null, { status: 413 });

  const body = await request.text();
  if (body.length > 4096) return new Response(null, { status: 413 });

  let input: unknown;
  try {
    input = JSON.parse(body);
  } catch {
    return new Response(null, { status: 400 });
  }

  const event = parseTrackingEvent(input);
  if (!event) return new Response(null, { status: 400 });

  const userAgent = headerValue(request, "user-agent", 512) ?? "";
  if (/bot|crawler|spider|slurp|headless|preview/i.test(userAgent)) {
    return new Response(null, { status: 204 });
  }

  const forwardedIp =
    request.headers.get("x-forwarded-for")?.split(",", 1)[0].trim() ?? "";
  const visitorHash =
    ANALYTICS_COLLECTION.uniqueVisitorEstimate &&
    process.env.ANALYTICS_SALT &&
    isIP(forwardedIp)
      ? createDailyVisitorHash(
          forwardedIp,
          userAgent,
          new Date().toISOString().slice(0, 10),
          process.env.ANALYTICS_SALT,
        )
      : null;
  const isVercel = process.env.VERCEL === "1";
  const client = classifyClient(userAgent);
  const metadata: AnalyticsRequestMetadata = {
    visitorHash,
    country:
      ANALYTICS_COLLECTION.country && isVercel
        ? headerValue(request, "x-vercel-ip-country", 2)
        : null,
    region:
      ANALYTICS_COLLECTION.region && isVercel
        ? headerValue(request, "x-vercel-ip-country-region", 8)
        : null,
    city:
      ANALYTICS_COLLECTION.city && isVercel
        ? decodeLocation(headerValue(request, "x-vercel-ip-city", 300))
        : null,
    timezone:
      ANALYTICS_COLLECTION.timezone && isVercel
        ? headerValue(request, "x-vercel-ip-timezone", 64)
        : null,
    deviceType: ANALYTICS_COLLECTION.device ? client.deviceType : "disabled",
    browser: ANALYTICS_COLLECTION.browser ? client.browser : "disabled",
    operatingSystem: ANALYTICS_COLLECTION.operatingSystem
      ? client.operatingSystem
      : "disabled",
  };

  const viewport = ANALYTICS_COLLECTION.viewport ? event.viewport : null;
  try {
    await insertAnalyticsEvent({ ...event, viewport }, metadata);
  } catch {
    return new Response(null, {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  }
  return new Response(null, {
    status: 204,
    headers: { "Cache-Control": "no-store" },
  });
}

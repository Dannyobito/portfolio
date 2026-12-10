import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import type { TrackingEvent } from "./analytics-core";
import { ANALYTICS_RETENTION_DAYS } from "./analytics-config";

export interface AnalyticsRequestMetadata {
  visitorHash: string | null;
  country: string | null;
  region: string | null;
  city: string | null;
  timezone: string | null;
  deviceType: string;
  browser: string;
  operatingSystem: string;
}

export interface AnalyticsReport {
  pageViews: number;
  estimatedUniqueToday: number;
  averagePageDwellMs: number;
  daily: { day: string; views: number; visitors: number }[];
  pages: { path: string; views: number }[];
  landingPages: { path: string; sessions: number }[];
  sources: { source: string; sessions: number }[];
  latestSources: { source: string; touches: number }[];
  referrers: { host: string; sessions: number }[];
  locations: {
    city: string | null;
    region: string | null;
    country: string | null;
    sessions: number;
  }[];
  devices: { device: string; sessions: number }[];
  browsers: { browser: string; sessions: number }[];
  operatingSystems: { operatingSystem: string; sessions: number }[];
  timezones: { timezone: string; sessions: number }[];
  viewports: { viewport: string; sessions: number }[];
  scrollDepth: { milestone: number; events: number }[];
  sections: { section: string; views: number; averageDwellMs: number }[];
  interactions: { eventType: string; target: string | null; count: number }[];
}

let database: NeonQueryFunction<false, false> | undefined;

function getDatabase(): NeonQueryFunction<false, false> {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is not configured");
  database ??= neon(connectionString);
  return database;
}

export async function insertAnalyticsEvent(
  event: TrackingEvent,
  metadata: AnalyticsRequestMetadata,
): Promise<void> {
  const sql = getDatabase();
  await sql`
    INSERT INTO analytics_events (
      event_type, path, target, duration_ms, scroll_depth, visitor_hash,
      first_source, last_source, referrer_host, country, region, city,
      timezone, device_type, browser, operating_system, viewport
    ) VALUES (
      ${event.eventType}, ${event.path}, ${event.target}, ${event.durationMs},
      ${event.scrollDepth}, ${metadata.visitorHash}, ${event.firstSource},
      ${event.lastSource}, ${event.referrerHost}, ${metadata.country},
      ${metadata.region}, ${metadata.city}, ${metadata.timezone},
      ${metadata.deviceType}, ${metadata.browser}, ${metadata.operatingSystem},
      ${event.viewport}
    )
  `;
}

function parseJsonArray<T>(value: unknown): T[] {
  if (Array.isArray(value)) return value as T[];
  if (typeof value !== "string") return [];

  try {
    const parsed: unknown = JSON.parse(value);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export async function getAnalyticsReport(
  days: number,
): Promise<AnalyticsReport> {
  const sql = getDatabase();
  const rows = await sql`
    WITH filtered AS MATERIALIZED (
      SELECT *
      FROM analytics_events
      WHERE created_at >= NOW() - make_interval(days => ${days})
    )
    SELECT
      (SELECT COUNT(*)::int FROM filtered WHERE event_type = 'page_view') AS page_views,
      (
        SELECT COUNT(DISTINCT visitor_hash)::int
        FROM filtered
        WHERE event_type = 'page_view'
          AND created_at >= date_trunc('day', NOW())
      ) AS estimated_unique_today,
      COALESCE((
        SELECT AVG(duration_ms)::int
        FROM filtered
        WHERE event_type = 'page_dwell'
      ), 0) AS average_page_dwell_ms,
      COALESCE((
        SELECT JSON_AGG(day_rows ORDER BY day_rows.day)
        FROM (
          SELECT
            to_char(date_trunc('day', created_at AT TIME ZONE 'UTC'), 'YYYY-MM-DD') AS day,
            COUNT(*) FILTER (WHERE event_type = 'page_view')::int AS views,
            COUNT(DISTINCT visitor_hash) FILTER (WHERE event_type = 'page_view')::int AS visitors
          FROM filtered
          GROUP BY date_trunc('day', created_at AT TIME ZONE 'UTC')
        ) AS day_rows
      ), '[]'::json) AS daily,
      COALESCE((
        SELECT JSON_AGG(page_rows ORDER BY page_rows.views DESC)
        FROM (
          SELECT path, COUNT(*)::int AS views
          FROM filtered
          WHERE event_type = 'page_view'
          GROUP BY path
          ORDER BY views DESC
          LIMIT 10
        ) AS page_rows
      ), '[]'::json) AS pages,
      COALESCE((
        SELECT JSON_AGG(landing_rows ORDER BY landing_rows.sessions DESC)
        FROM (
          SELECT path, COUNT(*)::int AS sessions
          FROM filtered
          WHERE event_type = 'session_start'
          GROUP BY path
          ORDER BY sessions DESC
          LIMIT 10
        ) AS landing_rows
      ), '[]'::json) AS landing_pages,
      COALESCE((
        SELECT JSON_AGG(source_rows ORDER BY source_rows.sessions DESC)
        FROM (
          SELECT first_source AS source, COUNT(*)::int AS sessions
          FROM filtered
          WHERE event_type = 'session_start'
          GROUP BY first_source
          ORDER BY sessions DESC
          LIMIT 12
        ) AS source_rows
      ), '[]'::json) AS sources,
      COALESCE((
        SELECT JSON_AGG(source_rows ORDER BY source_rows.touches DESC)
        FROM (
          SELECT last_source AS source, COUNT(*)::int AS touches
          FROM filtered
          WHERE event_type = 'source_touch'
          GROUP BY last_source
          ORDER BY touches DESC
          LIMIT 12
        ) AS source_rows
      ), '[]'::json) AS latest_sources,
      COALESCE((
        SELECT JSON_AGG(referrer_rows ORDER BY referrer_rows.sessions DESC)
        FROM (
          SELECT COALESCE(referrer_host, 'direct / unknown') AS host, COUNT(*)::int AS sessions
          FROM filtered
          WHERE event_type = 'session_start'
          GROUP BY referrer_host
          ORDER BY sessions DESC
          LIMIT 15
        ) AS referrer_rows
      ), '[]'::json) AS referrers,
      COALESCE((
        SELECT JSON_AGG(location_rows ORDER BY location_rows.sessions DESC)
        FROM (
          SELECT city, region, country, COUNT(*)::int AS sessions
          FROM filtered
          WHERE event_type = 'session_start'
          GROUP BY city, region, country
          HAVING COUNT(*) >= 3
          ORDER BY sessions DESC
          LIMIT 20
        ) AS location_rows
      ), '[]'::json) AS locations,
      COALESCE((
        SELECT JSON_AGG(device_rows ORDER BY device_rows.sessions DESC)
        FROM (
          SELECT device_type AS device, COUNT(*)::int AS sessions
          FROM filtered
          WHERE event_type = 'session_start'
          GROUP BY device_type
          ORDER BY sessions DESC
        ) AS device_rows
      ), '[]'::json) AS devices,
      COALESCE((
        SELECT JSON_AGG(browser_rows ORDER BY browser_rows.sessions DESC)
        FROM (
          SELECT browser, COUNT(*)::int AS sessions
          FROM filtered
          WHERE event_type = 'session_start'
          GROUP BY browser
          ORDER BY sessions DESC
          LIMIT 10
        ) AS browser_rows
      ), '[]'::json) AS browsers,
      COALESCE((
        SELECT JSON_AGG(os_rows ORDER BY os_rows.sessions DESC)
        FROM (
          SELECT operating_system AS "operatingSystem", COUNT(*)::int AS sessions
          FROM filtered
          WHERE event_type = 'session_start'
          GROUP BY operating_system
          ORDER BY sessions DESC
        ) AS os_rows
      ), '[]'::json) AS operating_systems,
      COALESCE((
        SELECT JSON_AGG(timezone_rows ORDER BY timezone_rows.sessions DESC)
        FROM (
          SELECT timezone, COUNT(*)::int AS sessions
          FROM filtered
          WHERE event_type = 'session_start'
          GROUP BY timezone
          ORDER BY sessions DESC
          LIMIT 15
        ) AS timezone_rows
      ), '[]'::json) AS timezones,
      COALESCE((
        SELECT JSON_AGG(viewport_rows ORDER BY viewport_rows.sessions DESC)
        FROM (
          SELECT viewport, COUNT(*)::int AS sessions
          FROM filtered
          WHERE event_type = 'session_start'
          GROUP BY viewport
          ORDER BY sessions DESC
        ) AS viewport_rows
      ), '[]'::json) AS viewports,
      COALESCE((
        SELECT JSON_AGG(scroll_rows ORDER BY scroll_rows.milestone)
        FROM (
          SELECT scroll_depth AS milestone, COUNT(*)::int AS events
          FROM filtered
          WHERE event_type = 'scroll_depth' AND scroll_depth IS NOT NULL
          GROUP BY scroll_depth
        ) AS scroll_rows
      ), '[]'::json) AS scroll_depth,
      COALESCE((
        SELECT JSON_AGG(section_rows ORDER BY section_rows.views DESC)
        FROM (
          SELECT target AS section, COUNT(*)::int AS views, AVG(duration_ms)::int AS "averageDwellMs"
          FROM filtered
          WHERE event_type = 'section_dwell' AND target IS NOT NULL
          GROUP BY target
          ORDER BY views DESC
          LIMIT 12
        ) AS section_rows
      ), '[]'::json) AS sections,
      COALESCE((
        SELECT JSON_AGG(interaction_rows ORDER BY interaction_rows.count DESC)
        FROM (
          SELECT event_type AS "eventType", target, COUNT(*)::int AS count
          FROM filtered
          WHERE event_type IN ('outbound_click', 'resume_download', 'contact_start', 'contact_submit')
          GROUP BY event_type, target
          ORDER BY count DESC
          LIMIT 20
        ) AS interaction_rows
      ), '[]'::json) AS interactions
  `;

  const row = rows[0] as Record<string, unknown> | undefined;
  if (!row) throw new Error("Analytics report query returned no result");

  return {
    pageViews: Number(row.page_views ?? 0),
    estimatedUniqueToday: Number(row.estimated_unique_today ?? 0),
    averagePageDwellMs: Number(row.average_page_dwell_ms ?? 0),
    daily: parseJsonArray(row.daily),
    pages: parseJsonArray(row.pages),
    landingPages: parseJsonArray(row.landing_pages),
    sources: parseJsonArray(row.sources),
    latestSources: parseJsonArray(row.latest_sources),
    referrers: parseJsonArray(row.referrers),
    locations: parseJsonArray(row.locations),
    devices: parseJsonArray(row.devices),
    browsers: parseJsonArray(row.browsers),
    operatingSystems: parseJsonArray(row.operating_systems),
    timezones: parseJsonArray(row.timezones),
    viewports: parseJsonArray(row.viewports),
    scrollDepth: parseJsonArray(row.scroll_depth),
    sections: parseJsonArray(row.sections),
    interactions: parseJsonArray(row.interactions),
  };
}

export async function deleteExpiredAnalytics(): Promise<number> {
  const sql = getDatabase();
  const rows = await sql`
    DELETE FROM analytics_events
    WHERE created_at < NOW() - make_interval(days => ${ANALYTICS_RETENTION_DAYS})
    RETURNING id
  `;
  return rows.length;
}

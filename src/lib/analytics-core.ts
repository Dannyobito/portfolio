export const ANALYTICS_SOURCES = {
  wa: { label: "WhatsApp", hosts: ["wa.me", "whatsapp.com"] },
  x: { label: "X", hosts: ["x.com", "twitter.com", "t.co"] },
  chatgpt: { label: "ChatGPT", hosts: ["chatgpt.com", "chat.openai.com"] },
  li: { label: "LinkedIn", hosts: ["linkedin.com", "lnkd.in"] },
  ig: { label: "Instagram", hosts: ["instagram.com"] },
  sc: { label: "Snapchat", hosts: ["snapchat.com", "t.snapchat.com"] },
  gh: { label: "GitHub", hosts: ["github.com"] },
  wf: { label: "Wellfound", hosts: ["wellfound.com", "angel.co"] },
  em: { label: "Email", hosts: [] },
  cv: { label: "Résumé / CV", hosts: [] },
} as const;

export type AnalyticsSourceCode = keyof typeof ANALYTICS_SOURCES;
export type AnalyticsSource = AnalyticsSourceCode | "direct" | "other";
export const ANALYTICS_EVENT_TYPES = [
  "session_start",
  "source_touch",
  "page_view",
  "page_dwell",
  "scroll_depth",
  "section_dwell",
  "outbound_click",
  "resume_download",
  "contact_start",
  "contact_submit",
] as const;

export type AnalyticsEventType = (typeof ANALYTICS_EVENT_TYPES)[number];

export interface SessionAttribution {
  firstSource: AnalyticsSource;
  lastSource: AnalyticsSource;
  firstSeenAt: number;
  referrerHost: string | null;
}

export interface AttributionCapture {
  attribution: SessionAttribution;
  cleanedUrl: string;
  isNewSession: boolean;
  sourceChanged: boolean;
}

export interface TrackingEvent {
  eventType: AnalyticsEventType;
  path: string;
  target: string | null;
  durationMs: number | null;
  scrollDepth: number | null;
  firstSource: AnalyticsSource;
  lastSource: AnalyticsSource;
  referrerHost: string | null;
  viewport: "small" | "medium" | "large" | null;
}

function parseSourceCode(value: string | null): AnalyticsSourceCode | null {
  if (!value) return null;
  return Object.hasOwn(ANALYTICS_SOURCES, value)
    ? (value as AnalyticsSourceCode)
    : null;
}

function getExternalReferrer(
  referrer: string | null,
  siteHostname: string,
): {
  source: AnalyticsSource;
  hostname: string;
} | null {
  if (!referrer) return null;

  let hostname: string;
  try {
    hostname = new URL(referrer).hostname.toLowerCase();
  } catch {
    return null;
  }

  const siteHost = siteHostname.toLowerCase();
  if (hostname === siteHost || hostname.endsWith(`.${siteHost}`)) return null;

  for (const [code, source] of Object.entries(ANALYTICS_SOURCES)) {
    if (
      source.hosts.some(
        (host) => hostname === host || hostname.endsWith(`.${host}`),
      )
    ) {
      return { source: code as AnalyticsSourceCode, hostname };
    }
  }

  return { source: "other", hostname };
}

export function stripSourceParameter(value: string): string {
  const url = new URL(value);
  url.searchParams.delete("s");
  return url.toString();
}

export function captureAttribution(
  currentUrl: string,
  referrer: string | null,
  existing: SessionAttribution | null,
  siteHostname: string,
  now: number,
): AttributionCapture {
  const url = new URL(currentUrl);
  const taggedSource = parseSourceCode(url.searchParams.get("s"));
  const externalReferrer = getExternalReferrer(referrer, siteHostname);
  const incomingSource = taggedSource ?? externalReferrer?.source ?? null;
  const isNewSession =
    !existing || now - existing.firstSeenAt > 24 * 60 * 60 * 1000;
  const priorAttribution = isNewSession ? null : existing;
  const currentSource =
    incomingSource ?? priorAttribution?.lastSource ?? "direct";
  const sourceChanged =
    !isNewSession &&
    incomingSource !== null &&
    incomingSource !== priorAttribution?.lastSource;

  return {
    attribution: {
      firstSource: priorAttribution?.firstSource ?? currentSource,
      lastSource: currentSource,
      firstSeenAt: priorAttribution?.firstSeenAt ?? now,
      referrerHost:
        priorAttribution?.referrerHost ?? externalReferrer?.hostname ?? null,
    },
    cleanedUrl: stripSourceParameter(currentUrl),
    isNewSession,
    sourceChanged,
  };
}

function parseAnalyticsSource(value: unknown): AnalyticsSource {
  if (value === "direct" || value === "other") return value;
  return parseSourceCode(typeof value === "string" ? value : null) ?? "other";
}

function parseTarget(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const target = value.trim().slice(0, 80);
  return /^[a-zA-Z0-9][a-zA-Z0-9 _-]*$/.test(target) ? target : null;
}

function parseReferrerHost(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 253) return null;

  try {
    const url = new URL(`https://${value}`);
    if (
      url.username ||
      url.password ||
      url.port ||
      url.pathname !== "/" ||
      url.search ||
      url.hash
    )
      return null;
    return url.hostname.toLowerCase();
  } catch {
    return null;
  }
}

export function parseTrackingEvent(value: unknown): TrackingEvent | null {
  if (!value || typeof value !== "object") return null;

  const candidate = value as Record<string, unknown>;
  if (
    !ANALYTICS_EVENT_TYPES.includes(candidate.eventType as AnalyticsEventType)
  )
    return null;
  if (typeof candidate.path !== "string") return null;

  const path = candidate.path.split(/[?#]/, 1)[0].trim();
  if (!path.startsWith("/") || path.startsWith("//") || path.length > 240)
    return null;
  if (
    path === "/analytics" ||
    path.startsWith("/analytics/") ||
    path.startsWith("/api/")
  )
    return null;

  const durationMs = Number(candidate.durationMs);
  const scrollDepth = Number(candidate.scrollDepth);
  const viewport = candidate.viewport;

  return {
    eventType: candidate.eventType as AnalyticsEventType,
    path,
    target: parseTarget(candidate.target),
    durationMs: Number.isFinite(durationMs)
      ? Math.min(Math.max(0, Math.round(durationMs)), 600_000)
      : null,
    scrollDepth: [25, 50, 75, 90].includes(scrollDepth) ? scrollDepth : null,
    firstSource: parseAnalyticsSource(candidate.firstSource),
    lastSource: parseAnalyticsSource(candidate.lastSource),
    referrerHost: parseReferrerHost(candidate.referrerHost),
    viewport:
      viewport === "small" || viewport === "medium" || viewport === "large"
        ? viewport
        : null,
  };
}

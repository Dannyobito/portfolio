"use client";

import { useEffect, useState } from "react";
import { ANALYTICS_SOURCES } from "@/lib/analytics-core";
import { ANALYTICS_DASHBOARD } from "@/lib/analytics-config";
import type { AnalyticsReport } from "@/lib/analytics-store";

const numberFormat = new Intl.NumberFormat("en-US");

function formatDuration(milliseconds: number): string {
  const seconds = Math.round(milliseconds / 1000);
  if (seconds < 60) return `${seconds}s`;
  return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
}

function sourceLabel(code: string): string {
  if (code === "direct") return "Direct / unknown";
  if (code === "other") return "Other referral";
  return (
    ANALYTICS_SOURCES[code as keyof typeof ANALYTICS_SOURCES]?.label ?? code
  );
}

function eventLabel(eventType: string): string {
  return (
    {
      outbound_click: "Outbound clicks",
      resume_download: "Résumé downloads",
      contact_start: "Contact form started",
      contact_submit: "Contact form submitted",
    }[eventType] ?? eventType.replaceAll("_", " ")
  );
}

function BarList({
  rows,
  label,
  value,
}: {
  rows: { label: string; value: number }[];
  label: string;
  value: string;
}) {
  const maximum = Math.max(1, ...rows.map((row) => row.value));
  if (rows.length === 0)
    return <p className="py-4 text-sm text-faint">No events in this period.</p>;

  return (
    <ul className="divide-y divide-line">
      {rows.map((row) => (
        <li
          key={row.label}
          className="grid grid-cols-[minmax(0,1fr)_minmax(4rem,0.8fr)_auto] items-center gap-3 py-3"
        >
          <span className="truncate text-sm" title={row.label}>
            {row.label}
          </span>
          <meter
            className="analytics-meter h-2 w-full"
            min="0"
            max={maximum}
            value={row.value}
            aria-label={`${label}: ${row.label}`}
          />
          <span className="font-mono text-xs tabular-nums text-faint">
            {numberFormat.format(row.value)} {value}
          </span>
        </li>
      ))}
    </ul>
  );
}

function ReportSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-line py-7">
      <h2 className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-faint">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function AnalyticsDashboard() {
  const [days, setDays] = useState(30);
  const [report, setReport] = useState<AnalyticsReport | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    void fetch(`/api/analytics/report?days=${days}`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then(async (response) => {
        if (response.status === 401) {
          window.location.reload();
          throw new Error("Your analytics session has expired.");
        }
        if (!response.ok)
          throw new Error(
            "Analytics data could not be loaded. Check the database setup.",
          );
        return (await response.json()) as AnalyticsReport;
      })
      .then(setReport)
      .catch((cause: unknown) => {
        if (cause instanceof Error && cause.name === "AbortError") return;
        setError(
          cause instanceof Error
            ? cause.message
            : "Analytics data could not be loaded.",
        );
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [days]);

  async function logout() {
    await fetch("/api/analytics/logout", { method: "POST" });
    window.location.reload();
  }

  const dailyRows = (report?.daily ?? []).map((row) => ({
    label: new Date(`${row.day}T00:00:00Z`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    }),
    value: row.views,
  }));
  const dailyVisitorRows = (report?.daily ?? []).map((row) => ({
    label: new Date(`${row.day}T00:00:00Z`).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    }),
    value: row.visitors,
  }));
  const cityRows = (report?.locations ?? []).map((row) => ({
    label:
      [row.city, row.region, row.country].filter(Boolean).join(", ") ||
      "Unknown location",
    value: row.sessions,
  }));
  const viewportRows = (report?.viewports ?? []).map((row) => ({
    label: row.viewport ?? "Unknown",
    value: row.sessions,
  }));
  const timezoneRows = (report?.timezones ?? []).map((row) => ({
    label: row.timezone ?? "Unknown",
    value: row.sessions,
  }));
  const operatingSystemRows = (report?.operatingSystems ?? []).map((row) => ({
    label: row.operatingSystem ?? "Unknown",
    value: row.sessions,
  }));

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-36">
      <header className="flex flex-wrap items-end justify-between gap-5 border-b border-line pb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-faint">
            private · portfolio
          </p>
          <h1 className="mt-2 text-3xl font-black">Analytics</h1>
          <p className="mt-2 max-w-2xl text-sm text-faint">
            Estimated daily uniques use a rotating, pseudonymous digest;
            location is IP-derived and approximate.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <label
            htmlFor="analytics-range"
            className="font-mono text-xs uppercase text-faint"
          >
            Range
          </label>
          <select
            id="analytics-range"
            value={days}
            onChange={(event) => {
              setLoading(true);
              setError("");
              setDays(Number(event.target.value));
            }}
            className="rounded-md border border-line-field bg-bg px-3 py-2 text-sm text-ink"
          >
            <option value={7}>7 days</option>
            <option value={30}>30 days</option>
            <option value={90}>90 days</option>
          </select>
          <button
            type="button"
            onClick={logout}
            className="rounded-md border border-line px-3 py-2 text-sm hover:border-crimson hover:text-crimson"
          >
            Sign out
          </button>
        </div>
      </header>

      {error && (
        <p
          role="alert"
          className="mt-6 border-l-2 border-crimson pl-3 text-sm text-crimson"
        >
          {error}
        </p>
      )}
      {loading && <p className="py-8 text-sm text-faint">Loading analytics…</p>}
      {!loading && report && (
        <>
          <div className="grid gap-4 py-6 sm:grid-cols-3">
            {ANALYTICS_DASHBOARD.pageViews && (
              <div className="border-l-2 border-cyan pl-4">
                <p className="font-mono text-xs uppercase text-faint">
                  Page views · {days} days
                </p>
                <p className="mt-1 text-3xl font-black tabular-nums">
                  {numberFormat.format(report.pageViews)}
                </p>
              </div>
            )}
            {ANALYTICS_DASHBOARD.estimatedVisitors && (
              <div className="border-l-2 border-crimson pl-4">
                <p className="font-mono text-xs uppercase text-faint">
                  Estimated unique visitors · today
                </p>
                <p className="mt-1 text-3xl font-black tabular-nums">
                  {numberFormat.format(report.estimatedUniqueToday)}
                </p>
              </div>
            )}
            {ANALYTICS_DASHBOARD.averagePageDwell && (
              <div className="border-l-2 border-ember pl-4">
                <p className="font-mono text-xs uppercase text-faint">
                  Average visible page time · {days} days
                </p>
                <p className="mt-1 text-3xl font-black tabular-nums">
                  {formatDuration(report.averagePageDwellMs)}
                </p>
              </div>
            )}
          </div>

          {ANALYTICS_DASHBOARD.pages && (
            <ReportSection title="Daily page views">
              <BarList rows={dailyRows} label="Views" value="views" />
            </ReportSection>
          )}
          {ANALYTICS_DASHBOARD.estimatedVisitors && (
            <ReportSection title="Daily estimated unique visitors">
              <BarList
                rows={dailyVisitorRows}
                label="Estimated visitors"
                value="est. uniques"
              />
            </ReportSection>
          )}
          {ANALYTICS_DASHBOARD.pages && (
            <ReportSection title="Most viewed pages">
              <BarList
                rows={(report.pages ?? []).map((row) => ({
                  label: row.path,
                  value: row.views,
                }))}
                label="Views"
                value="views"
              />
            </ReportSection>
          )}
          {ANALYTICS_DASHBOARD.landingPages && (
            <ReportSection title="Landing pages">
              <BarList
                rows={(report.landingPages ?? []).map((row) => ({
                  label: row.path,
                  value: row.sessions,
                }))}
                label="Sessions"
                value="sessions"
              />
            </ReportSection>
          )}
          {ANALYTICS_DASHBOARD.sources && (
            <ReportSection title="First-touch sources">
              <BarList
                rows={(report.sources ?? []).map((row) => ({
                  label: sourceLabel(row.source),
                  value: row.sessions,
                }))}
                label="Sessions"
                value="sessions"
              />
            </ReportSection>
          )}
          {ANALYTICS_DASHBOARD.latestSources && (
            <ReportSection title="Later source changes">
              <BarList
                rows={(report.latestSources ?? []).map((row) => ({
                  label: sourceLabel(row.source),
                  value: row.touches,
                }))}
                label="Source touches"
                value="touches"
              />
            </ReportSection>
          )}
          {ANALYTICS_DASHBOARD.referrers && (
            <ReportSection title="Referrer domains">
              <BarList
                rows={(report.referrers ?? []).map((row) => ({
                  label: row.host,
                  value: row.sessions,
                }))}
                label="Sessions"
                value="sessions"
              />
            </ReportSection>
          )}
          {ANALYTICS_DASHBOARD.locations && (
            <ReportSection title="Visitor locations · city estimates">
              <BarList rows={cityRows} label="Sessions" value="sessions" />
              <p className="mt-3 text-xs text-faint">
                Cities shown here have at least three recorded sessions; city is
                inferred from the request IP and may be inaccurate.
              </p>
            </ReportSection>
          )}
          <div className="grid gap-x-10 md:grid-cols-2">
            {ANALYTICS_DASHBOARD.devices && (
              <ReportSection title="Devices">
                <BarList
                  rows={(report.devices ?? []).map((row) => ({
                    label: row.device,
                    value: row.sessions,
                  }))}
                  label="Sessions"
                  value="sessions"
                />
              </ReportSection>
            )}
            {ANALYTICS_DASHBOARD.browsers && (
              <ReportSection title="Browsers">
                <BarList
                  rows={(report.browsers ?? []).map((row) => ({
                    label: row.browser,
                    value: row.sessions,
                  }))}
                  label="Sessions"
                  value="sessions"
                />
              </ReportSection>
            )}
            {ANALYTICS_DASHBOARD.operatingSystems && (
              <ReportSection title="Operating systems">
                <BarList
                  rows={operatingSystemRows}
                  label="Sessions"
                  value="sessions"
                />
              </ReportSection>
            )}
            {ANALYTICS_DASHBOARD.timezones && (
              <ReportSection title="Time zones">
                <BarList
                  rows={timezoneRows}
                  label="Sessions"
                  value="sessions"
                />
              </ReportSection>
            )}
            {ANALYTICS_DASHBOARD.viewports && (
              <ReportSection title="Viewport buckets">
                <BarList
                  rows={viewportRows}
                  label="Sessions"
                  value="sessions"
                />
              </ReportSection>
            )}
          </div>
          {ANALYTICS_DASHBOARD.scrollDepth && (
            <ReportSection title="Scroll milestones">
              <BarList
                rows={(report.scrollDepth ?? []).map((row) => ({
                  label: `${row.milestone}%`,
                  value: row.events,
                }))}
                label="Milestone reaches"
                value="reaches"
              />
            </ReportSection>
          )}
          {ANALYTICS_DASHBOARD.sections && (
            <ReportSection title="Section dwell">
              <ul className="divide-y divide-line">
                {(report.sections ?? []).map((row) => (
                  <li
                    key={row.section}
                    className="flex flex-wrap justify-between gap-3 py-3 text-sm"
                  >
                    <span>{row.section}</span>
                    <span className="font-mono text-xs text-faint">
                      {numberFormat.format(row.views)} views · avg{" "}
                      {formatDuration(row.averageDwellMs)}
                    </span>
                  </li>
                ))}
                {report.sections.length === 0 && (
                  <li className="py-3 text-sm text-faint">
                    No section dwell events in this period.
                  </li>
                )}
              </ul>
            </ReportSection>
          )}
          {ANALYTICS_DASHBOARD.interactions && (
            <ReportSection title="Interactions">
              <ul className="divide-y divide-line">
                {(report.interactions ?? []).map((row) => (
                  <li
                    key={`${row.eventType}-${row.target}`}
                    className="flex flex-wrap justify-between gap-3 py-3 text-sm"
                  >
                    <span>
                      {eventLabel(row.eventType)}
                      {row.target ? ` · ${row.target}` : ""}
                    </span>
                    <span className="font-mono text-xs text-faint">
                      {numberFormat.format(row.count)}
                    </span>
                  </li>
                ))}
                {report.interactions.length === 0 && (
                  <li className="py-3 text-sm text-faint">
                    No tracked interactions in this period.
                  </li>
                )}
              </ul>
            </ReportSection>
          )}
        </>
      )}
    </div>
  );
}

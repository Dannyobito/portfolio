"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { site } from "@/data/site";
import { ANALYTICS_SOURCES, captureAttribution } from "@/lib/analytics-core";
import { ANALYTICS_COLLECTION } from "@/lib/analytics-config";
import type { SessionAttribution, TrackingEvent } from "@/lib/analytics-core";

const ATTRIBUTION_KEY = "obito-analytics-attribution";

function readAttribution(): SessionAttribution | null {
  try {
    const stored = sessionStorage.getItem(ATTRIBUTION_KEY);
    if (!stored) return null;

    const value: unknown = JSON.parse(stored);
    if (!value || typeof value !== "object") return null;

    const candidate = value as Record<string, unknown>;
    if (
      typeof candidate.firstSource !== "string" ||
      typeof candidate.lastSource !== "string" ||
      typeof candidate.firstSeenAt !== "number"
    ) {
      return null;
    }

    return candidate as unknown as SessionAttribution;
  } catch {
    return null;
  }
}

function viewportBucket(): "small" | "medium" | "large" {
  if (window.innerWidth < 640) return "small";
  if (window.innerWidth < 1024) return "medium";
  return "large";
}

function eventTargetForLink(anchor: HTMLAnchorElement): string | null {
  if (anchor.hasAttribute("download") && anchor.pathname === "/resume.pdf")
    return "resume-pdf";

  let destination: URL;
  try {
    destination = new URL(anchor.href);
  } catch {
    return null;
  }

  if (destination.protocol === "mailto:") return "email";
  if (destination.origin === window.location.origin) return null;

  for (const [code, source] of Object.entries(ANALYTICS_SOURCES)) {
    if (
      source.hosts.some(
        (host) =>
          destination.hostname === host ||
          destination.hostname.endsWith(`.${host}`),
      )
    ) {
      return code;
    }
  }

  return "external";
}

function sectionName(section: HTMLElement, index: number): string {
  const explicit = section.dataset.analyticsSection;
  if (explicit && /^[a-z0-9][a-z0-9_-]*$/i.test(explicit))
    return explicit.slice(0, 80);

  const heading =
    section.querySelector("h1, h2, h3")?.textContent?.trim() ?? "";
  const slug = heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 70);
  return slug || `section-${index + 1}`;
}

export function AnalyticsTracker() {
  const pathname = usePathname();
  const router = useRouter();
  const lastPath = useRef<string | null>(null);
  const memoryAttribution = useRef<SessionAttribution | null>(null);

  useEffect(() => {
    if (process.env.NEXT_PUBLIC_ANALYTICS_ENABLED !== "true" || !pathname) {
      return;
    }
    if (pathname === "/analytics" || pathname.startsWith("/analytics/")) return;

    const isInitialPage = lastPath.current === null;
    const isDuplicateEffect = lastPath.current === pathname;
    lastPath.current = pathname;

    const existing = readAttribution() ?? memoryAttribution.current;
    const capture = captureAttribution(
      window.location.href,
      isInitialPage ? document.referrer : null,
      existing,
      new URL(site.url).hostname,
      Date.now(),
    );
    memoryAttribution.current = capture.attribution;

    try {
      sessionStorage.setItem(
        ATTRIBUTION_KEY,
        JSON.stringify(capture.attribution),
      );
    } catch {
      /* Attribution remains in memory for client-side route changes. */
    }

    if (capture.cleanedUrl !== window.location.href) {
      const cleanUrl = new URL(capture.cleanedUrl);
      router.replace(`${cleanUrl.pathname}${cleanUrl.search}${cleanUrl.hash}`, {
        scroll: false,
      });
    }

    const send = (
      eventType: TrackingEvent["eventType"],
      details: Partial<TrackingEvent> = {},
    ) => {
      const payload: TrackingEvent = {
        eventType,
        path: pathname,
        target: null,
        durationMs: null,
        scrollDepth: null,
        firstSource: capture.attribution.firstSource,
        lastSource: capture.attribution.lastSource,
        referrerHost: capture.attribution.referrerHost,
        viewport: ANALYTICS_COLLECTION.viewport ? viewportBucket() : null,
        ...details,
      };
      const body = new Blob([JSON.stringify(payload)], {
        type: "application/json",
      });

      if (navigator.sendBeacon?.("/api/track", body)) return;
      void fetch("/api/track", { method: "POST", body, keepalive: true }).catch(
        () => undefined,
      );
    };

    if (!isDuplicateEffect) {
      if (capture.isNewSession) send("session_start");
      else if (capture.sourceChanged) send("source_touch");
      send("page_view");
    }

    let activeSince: number | null =
      document.visibilityState === "visible" ? Date.now() : null;
    let pageDwell = 0;
    const emitPageDwell = () => {
      if (activeSince !== null) {
        pageDwell += Date.now() - activeSince;
        activeSince = null;
      }
      if (ANALYTICS_COLLECTION.pageDwell && pageDwell >= 1000) {
        send("page_dwell", { durationMs: pageDwell });
      }
      pageDwell = 0;
    };

    const onVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        emitPageDwell();
      } else {
        activeSince = Date.now();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const scrollMilestones = new Set<number>();
    let scrollFrame = 0;
    const onScroll = () => {
      if (!ANALYTICS_COLLECTION.scrollDepth || scrollFrame) return;
      scrollFrame = requestAnimationFrame(() => {
        scrollFrame = 0;
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;
        if (scrollable <= 0) return;
        const percent = Math.floor((window.scrollY / scrollable) * 100);
        for (const milestone of [25, 50, 75, 90]) {
          if (percent >= milestone && !scrollMilestones.has(milestone)) {
            scrollMilestones.add(milestone);
            send("scroll_depth", { scrollDepth: milestone });
          }
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const activeSections = new Map<Element, number>();
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section"),
    );
    let observer: IntersectionObserver | null = null;
    const flushSections = () => {
      const now = Date.now();
      for (const [section, startedAt] of activeSections) {
        const durationMs = now - startedAt;
        if (durationMs >= 1000 && ANALYTICS_COLLECTION.sectionDwell) {
          const index = sections.indexOf(section as HTMLElement);
          send("section_dwell", {
            target: sectionName(section as HTMLElement, index),
            durationMs,
          });
        }
      }
      activeSections.clear();
    };
    const onSectionVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        flushSections();
        observer?.disconnect();
      } else {
        sections.forEach((section) => observer?.observe(section));
      }
    };
    document.addEventListener("visibilitychange", onSectionVisibilityChange);

    if (ANALYTICS_COLLECTION.sectionDwell && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (
              entry.isIntersecting &&
              document.visibilityState === "visible"
            ) {
              activeSections.set(entry.target, Date.now());
            } else {
              const startedAt = activeSections.get(entry.target);
              if (startedAt !== undefined) {
                const durationMs = Date.now() - startedAt;
                if (durationMs >= 1000) {
                  const index = sections.indexOf(entry.target as HTMLElement);
                  send("section_dwell", {
                    target: sectionName(entry.target as HTMLElement, index),
                    durationMs,
                  });
                }
                activeSections.delete(entry.target);
              }
            }
          }
        },
        { threshold: 0.5 },
      );
      sections.forEach((section) => observer?.observe(section));
    }

    const startedForms = new WeakSet<HTMLFormElement>();
    const onFocusIn = (event: FocusEvent) => {
      if (!ANALYTICS_COLLECTION.contactEvents) return;
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const form = target.closest("form");
      if (form && !startedForms.has(form)) {
        startedForms.add(form);
        send("contact_start", { target: "contact-form" });
      }
    };
    const onSubmit = (event: Event) => {
      if (!ANALYTICS_COLLECTION.contactEvents) return;
      const form = event.target;
      if (
        form instanceof HTMLFormElement &&
        form.querySelector("#summon-name, #summon-message")
      ) {
        send("contact_submit", { target: "contact-form" });
      }
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (anchor) {
        const destination = eventTargetForLink(anchor);
        if (destination === "resume-pdf") {
          send("resume_download", { target: destination });
        } else if (destination && ANALYTICS_COLLECTION.outboundClicks) {
          send("outbound_click", { target: destination });
        }
      }

      const analyticsTarget = target.closest<HTMLElement>(
        "[data-analytics-click]",
      )?.dataset.analyticsClick;
      if (analyticsTarget && ANALYTICS_COLLECTION.outboundClicks) {
        send("outbound_click", { target: analyticsTarget });
      }
    };
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("submit", onSubmit, true);
    document.addEventListener("click", onClick);

    const onPageHide = () => {
      emitPageDwell();
      flushSections();
    };
    window.addEventListener("pagehide", onPageHide);

    return () => {
      emitPageDwell();
      flushSections();
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      document.removeEventListener(
        "visibilitychange",
        onSectionVisibilityChange,
      );
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("submit", onSubmit, true);
      document.removeEventListener("click", onClick);
      window.removeEventListener("pagehide", onPageHide);
      window.removeEventListener("scroll", onScroll);
      if (scrollFrame) cancelAnimationFrame(scrollFrame);
    };
  }, [pathname, router]);

  return null;
}

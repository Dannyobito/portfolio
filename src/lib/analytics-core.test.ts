import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  captureAttribution,
  parseTrackingEvent,
  stripSourceParameter,
} from "./analytics-core.ts";
import { createDailyVisitorHash } from "./analytics-hash.ts";

describe("stripSourceParameter", () => {
  it("removes only the source tag and preserves other URL state", () => {
    assert.equal(
      stripSourceParameter(
        "https://dev.dannyobito.com/projects?s=wa&utm_campaign=launch#featured",
      ),
      "https://dev.dannyobito.com/projects?utm_campaign=launch#featured",
    );
  });

  it("removes an unrecognized source tag too", () => {
    assert.equal(
      stripSourceParameter("https://dev.dannyobito.com/?s=unknown"),
      "https://dev.dannyobito.com/",
    );
  });
});

describe("captureAttribution", () => {
  it("uses an explicit source and preserves first and latest touch across refreshes", () => {
    const first = captureAttribution(
      "https://dev.dannyobito.com/?s=wa",
      null,
      null,
      "dev.dannyobito.com",
      100,
    );
    const refreshed = captureAttribution(
      "https://dev.dannyobito.com/projects",
      null,
      first.attribution,
      "dev.dannyobito.com",
      200,
    );

    assert.equal(first.attribution.firstSource, "wa");
    assert.equal(refreshed.attribution.firstSource, "wa");
    assert.equal(refreshed.attribution.lastSource, "wa");
    assert.equal(refreshed.attribution.firstSeenAt, 100);
  });

  it("updates latest source without replacing first source", () => {
    const first = captureAttribution(
      "https://dev.dannyobito.com/?s=wa",
      null,
      null,
      "dev.dannyobito.com",
      100,
    );
    const second = captureAttribution(
      "https://dev.dannyobito.com/?s=li",
      null,
      first.attribution,
      "dev.dannyobito.com",
      200,
    );

    assert.equal(second.attribution.firstSource, "wa");
    assert.equal(second.attribution.lastSource, "li");
  });

  it("captures Snapchat links tagged with sc and infers Snapchat referrers", () => {
    const tagged = captureAttribution(
      "https://dev.dannyobito.com/?s=sc",
      null,
      null,
      "dev.dannyobito.com",
      100,
    );
    const referred = captureAttribution(
      "https://dev.dannyobito.com/",
      "https://www.snapchat.com/",
      null,
      "dev.dannyobito.com",
      100,
    );

    assert.equal(tagged.attribution.firstSource, "sc");
    assert.equal(referred.attribution.firstSource, "sc");
    assert.equal(referred.attribution.referrerHost, "www.snapchat.com");
  });

  it("marks a later source change as a touch event only when it changes the latest source", () => {
    const first = captureAttribution(
      "https://dev.dannyobito.com/?s=wa",
      null,
      null,
      "dev.dannyobito.com",
      100,
    );
    const changed = captureAttribution(
      "https://dev.dannyobito.com/?s=li",
      null,
      first.attribution,
      "dev.dannyobito.com",
      200,
    );
    const repeated = captureAttribution(
      "https://dev.dannyobito.com/?s=li",
      null,
      changed.attribution,
      "dev.dannyobito.com",
      300,
    );

    assert.equal(changed.sourceChanged, true);
    assert.equal(repeated.sourceChanged, false);
  });

  it("starts a fresh attribution after a stored session expires", () => {
    const previous = {
      firstSource: "wa" as const,
      lastSource: "wa" as const,
      firstSeenAt: 100,
      referrerHost: "wa.me",
    };
    const next = captureAttribution(
      "https://dev.dannyobito.com/",
      null,
      previous,
      "dev.dannyobito.com",
      100 + 24 * 60 * 60 * 1000 + 1,
    );

    assert.equal(next.isNewSession, true);
    assert.equal(next.attribution.firstSource, "direct");
    assert.equal(next.attribution.lastSource, "direct");
  });

  it("infers an external referrer but ignores the portfolio's own referrer", () => {
    const linkedIn = captureAttribution(
      "https://dev.dannyobito.com/",
      "https://www.linkedin.com/feed/",
      null,
      "dev.dannyobito.com",
      100,
    );
    const internal = captureAttribution(
      "https://dev.dannyobito.com/projects",
      "https://dev.dannyobito.com/",
      linkedIn.attribution,
      "dev.dannyobito.com",
      200,
    );

    assert.equal(linkedIn.attribution.firstSource, "li");
    assert.equal(internal.attribution.lastSource, "li");
  });
});

describe("createDailyVisitorHash", () => {
  it("is stable for the same visitor on one day and rotates on the next", () => {
    const first = createDailyVisitorHash(
      "203.0.113.10",
      "Mozilla/5.0 Example",
      "2026-12-10",
      "secret",
    );
    const repeated = createDailyVisitorHash(
      "203.0.113.10",
      "Mozilla/5.0 Example",
      "2026-12-10",
      "secret",
    );
    const nextDay = createDailyVisitorHash(
      "203.0.113.10",
      "Mozilla/5.0 Example",
      "2026-12-11",
      "secret",
    );

    assert.equal(first, repeated);
    assert.notEqual(first, nextDay);
    assert.equal(first.length, 64);
  });
});

describe("parseTrackingEvent", () => {
  it("normalizes the path and accepts a hostname-only referrer", () => {
    const event = parseTrackingEvent({
      eventType: "page_view",
      path: "/projects?draft=true#top",
      firstSource: "wa",
      lastSource: "li",
      referrerHost: "www.linkedin.com",
      viewport: "medium",
    });

    assert.equal(event?.path, "/projects");
    assert.equal(event?.firstSource, "wa");
    assert.equal(event?.lastSource, "li");
    assert.equal(event?.referrerHost, "www.linkedin.com");
    assert.equal(event?.viewport, "medium");
  });

  it("rejects dashboard and API events and caps dwell time", () => {
    assert.equal(
      parseTrackingEvent({
        eventType: "page_view",
        path: "/analytics",
        firstSource: "direct",
        lastSource: "direct",
      }),
      null,
    );
    assert.equal(
      parseTrackingEvent({
        eventType: "page_view",
        path: "/api/track",
        firstSource: "direct",
        lastSource: "direct",
      }),
      null,
    );

    const event = parseTrackingEvent({
      eventType: "section_dwell",
      path: "/",
      target: "hero-section",
      durationMs: 900_000,
      firstSource: "direct",
      lastSource: "direct",
    });
    assert.equal(event?.durationMs, 600_000);
  });
});

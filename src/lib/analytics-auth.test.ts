import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  createAnalyticsSession,
  verifyAnalyticsPassword,
  verifyAnalyticsSession,
} from "./analytics-session.ts";

describe("analytics admin authentication", () => {
  it("accepts only the configured password", () => {
    assert.equal(
      verifyAnalyticsPassword("strong-password", "strong-password"),
      true,
    );
    assert.equal(
      verifyAnalyticsPassword("wrong-password", "strong-password"),
      false,
    );
  });

  it("accepts a valid session and rejects tampering, wrong secrets, and expiry", () => {
    const now = Date.parse("2026-12-10T12:00:00.000Z");
    const secret = "session-secret";
    const token = createAnalyticsSession(secret, now);

    assert.equal(verifyAnalyticsSession(token, secret, now), true);
    assert.equal(verifyAnalyticsSession(`${token}x`, secret, now), false);
    assert.equal(verifyAnalyticsSession(token, "different-secret", now), false);
    assert.equal(
      verifyAnalyticsSession(token, secret, now + 7 * 24 * 60 * 60 * 1000),
      false,
    );
  });
});

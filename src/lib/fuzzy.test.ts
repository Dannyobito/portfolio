import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { rankMatches } from "./fuzzy.ts";

const titles = ["Project Nexus", "AcantPay", "TIN Verification Portal", "Projects", "Contact"];

describe("rankMatches", () => {
  it("drops items that don't contain the query's letters in order", () => {
    assert.deepEqual(rankMatches("xyz", titles, (t) => t), []);
  });

  it("ranks a prefix above a word start above a loose subsequence", () => {
    const ranked = rankMatches("port", ["Passport", "TIN Verification Portal", "Portal Admin"], (t) => t);

    assert.deepEqual(ranked, ["Portal Admin", "TIN Verification Portal", "Passport"]);
  });

  it("matches case-insensitively and keeps everything for an empty query", () => {
    assert.deepEqual(rankMatches("ACANT", titles, (t) => t), ["AcantPay"]);
    assert.equal(rankMatches("", titles, (t) => t).length, titles.length);
  });
});

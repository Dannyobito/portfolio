import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createSealMatcher } from "./seal-sequence.ts";

function typeKeys(match: (key: string, at: number) => boolean, keys: string, gapMs = 200) {
  return [...keys].map((key, i) => match(key, i * gapMs));
}

describe("createSealMatcher", () => {
  it("fires once the five seals are typed in order", () => {
    const fired = typeKeys(createSealMatcher(), "tsrmb");

    assert.deepEqual(fired, [false, false, false, false, true]);
  });

  it("recovers when a wrong key interrupts, restarting from a fresh tiger", () => {
    const fired = typeKeys(createSealMatcher(), "tsxtsrmb");

    assert.equal(fired.at(-1), true);
  });

  it("resets when the hands pause too long between seals", () => {
    const fired = typeKeys(createSealMatcher(), "tsrmb", 2000);

    assert.equal(fired.at(-1), false);
  });

  it("ignores case", () => {
    assert.equal(typeKeys(createSealMatcher(), "TSRMB").at(-1), true);
  });
});

/*
 * The hand-seal easter egg: tora → mi → hitsuji → saru → tori (tiger, snake,
 * ram, monkey, bird — the preloader's sequence), typed as t s r m b.
 */

const SEALS = "tsrmb";

/** Longest pause between two seals before the jutsu fizzles. */
const MAX_GAP_MS = 1500;

/** Returns a key handler that answers true on the keystroke completing the sequence. */
export function createSealMatcher(sequence: string = SEALS, maxGapMs: number = MAX_GAP_MS) {
  let progress = 0;
  let lastAt = -Infinity;

  return (key: string, at: number): boolean => {
    const k = key.toLowerCase();

    if (at - lastAt > maxGapMs) progress = 0;
    lastAt = at;

    if (k === sequence[progress]) {
      progress += 1;
    } else {
      // a wrong key breaks the chain, but it might be the first seal of a new one
      progress = k === sequence[0] ? 1 : 0;
    }

    if (progress === sequence.length) {
      progress = 0;
      return true;
    }

    return false;
  };
}

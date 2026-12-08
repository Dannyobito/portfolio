/**
 * The first-visit preloader gate and anything that should wait for it to
 * open (the hero logo's intro would otherwise play unseen behind the doors).
 *
 * The head script stamps `data-preloading` before first paint; the Preloader
 * swaps it for `data-gate="closed"` once it takes over, and announces the
 * doors parting with an event.
 */
const GATE_OPEN_EVENT = "obito:gate-open";

/** Longest anything waits on the gate, in case it never opens. */
const GATE_TIMEOUT_MS = 4000;

function gatePending(): boolean {
  const flags = document.documentElement.dataset;

  return flags.preloading !== undefined || flags.gate === "closed";
}

export function markGateClosed() {
  document.documentElement.dataset.gate = "closed";
}

export function announceGateOpen() {
  delete document.documentElement.dataset.gate;
  window.dispatchEvent(new Event(GATE_OPEN_EVENT));
}

/**
 * Runs `callback` once the gate opens — immediately when there's no gate.
 * Returns a cancel function for effect cleanup.
 */
export function onGateOpen(callback: () => void): () => void {
  if (!gatePending()) {
    callback();
    return () => {};
  }

  let settled = false;

  const stopWaiting = () => {
    settled = true;
    clearTimeout(timeout);
    window.removeEventListener(GATE_OPEN_EVENT, run);
  };

  const run = () => {
    if (settled) return;
    stopWaiting();
    callback();
  };

  const timeout = setTimeout(run, GATE_TIMEOUT_MS);
  window.addEventListener(GATE_OPEN_EVENT, run);

  return stopWaiting;
}

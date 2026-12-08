"use client";

import { useEffect, useRef } from "react";

/**
 * "I am… atomic." — the end mark on posts in the violet atomic treatment.
 * Scrolled into view, a white-hot core blooms, three shock rings expand,
 * light rays fan out and the line collapses into place under a 影 seal;
 * then the rays settle into a slow spin that pauses off screen.
 *
 * The composed final frame is the default (no JS, reduced motion); the
 * pre-bloom state exists only under `html.js` until the observer fires, and
 * the entrance runs on transitions, which can't strand anything hidden.
 */
export function AtomicEndMark() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.dataset.fired = "";
        el.dataset.visible = entry.isIntersecting ? "true" : "false";
      },
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="atomic-mark" data-visible="false">
      <span aria-hidden="true" className="atomic-mark__rays" />
      <span aria-hidden="true" className="atomic-mark__ring" />
      <span aria-hidden="true" className="atomic-mark__ring [animation-delay:120ms]" />
      <span aria-hidden="true" className="atomic-mark__ring [animation-delay:240ms]" />
      <span aria-hidden="true" className="atomic-mark__core" />
      <div className="atomic-mark__words">
        <span aria-hidden="true" className="atomic-mark__seal kanji">
          影
        </span>
        <p className="atomic-mark__line">I am… atomic.</p>
      </div>
    </div>
  );
}

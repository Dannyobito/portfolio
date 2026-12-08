"use client";

import { useId, useLayoutEffect, useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { onGateOpen } from "@/lib/gate";
import { cn } from "@/lib/utils";
import { SharinganEngine } from "./sharingan-engine";

interface ObitoLogoProps {
  className?: string;
  /** Play the full intro on mount (hero); otherwise settle instantly. */
  autoPlay?: boolean;
  /** Fired once the letters have landed (the eye keeps finishing ambiently). */
  onLanded?: () => void;
}

const rand = (min: number, max: number) => Math.random() * (max - min) + min;

const INTRO_KEY = "obito-logo-played";

function introAlreadyPlayed(): boolean {
  try {
    return sessionStorage.getItem(INTRO_KEY) !== null;
  } catch {
    return false;
  }
}

function markIntroPlayed() {
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    /* private mode — the show just plays again next time */
  }
}

/**
 * The animated <Obito/> wordmark.
 *  O — canvas Sharingan that awakens into a Mangekyō
 *  b — particles materialize into the letter
 *  i — struck into place by lightning
 *  t — brush-drawn stroke
 *  o — a basketball bounced in from the right
 *  / — a katana, slashed into place
 */
export function ObitoLogo({ className, autoPlay = true, onLanded }: ObitoLogoProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const scope = useRef<HTMLDivElement>(null);
  const eyeCanvas = useRef<HTMLCanvasElement>(null);
  const engine = useRef<SharinganEngine | null>(null);
  const bCanvas = useRef<HTMLCanvasElement>(null);
  const bText = useRef<HTMLSpanElement>(null);
  const bBusy = useRef(false);

  /* ---------------------------------------------------------- engine */
  // useLayoutEffect so the engine exists before useGSAP's layout effect
  // below asks it to draw the reduced-motion final frame.
  useLayoutEffect(() => {
    const canvas = eyeCanvas.current;
    if (!canvas) return;

    const eye = new SharinganEngine(canvas);
    engine.current = eye;

    // The ambient spin only runs while someone can see it.
    let onScreen = true;
    const sync = () => {
      if (onScreen && !document.hidden) eye.resume();
      else eye.pause();
    };
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    });

    io.observe(canvas);
    document.addEventListener("visibilitychange", sync);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      eye.destroy();
    };
  }, []);

  /* ------------------------------------------------- b: materialize */
  const playB = (scatter = 90) => {
    const canvas = bCanvas.current;
    const textEl = bText.current;
    if (!canvas || !textEl || bBusy.current) return;
    bBusy.current = true;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = rect.width;
    const h = rect.height;

    // sample the letterform into particle targets
    const off = document.createElement("canvas");
    off.width = Math.max(1, Math.round(w));
    off.height = Math.max(1, Math.round(h));
    const octx = off.getContext("2d");
    if (!octx) return;
    const cs = getComputedStyle(textEl);
    octx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    octx.fillStyle = "#fff";
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.fillText("b", off.width / 2, off.height / 2 + off.height * 0.04);
    const data = octx.getImageData(0, 0, off.width, off.height).data;
    const pts: Array<{ x: number; y: number }> = [];
    for (let y = 0; y < off.height; y += 3) {
      for (let x = 0; x < off.width; x += 3) {
        if (data[(y * off.width + x) * 4 + 3] > 120) pts.push({ x, y });
      }
    }
    const maxP = 130;
    const sampled =
      pts.length > maxP ? pts.filter((_, i) => i % Math.ceil(pts.length / maxP) === 0) : pts;

    const color = getComputedStyle(document.documentElement).getPropertyValue("--cyan").trim();
    const particles = sampled.map((p) => {
      const angle = rand(0, Math.PI * 2);
      const dist = rand(scatter * 0.5, scatter * 1.6);
      return {
        x: p.x + Math.cos(angle) * dist,
        y: p.y + Math.sin(angle) * dist,
        tx: p.x,
        ty: p.y,
        alpha: 0,
        size: rand(1.3, 2.6),
      };
    });

    gsap.set(textEl, { opacity: 0 });
    gsap.set(canvas, { opacity: 1 });
    const render = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color || "#5ee1e6";
      for (const p of particles) {
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    if (particles.length === 0) {
      gsap.to(textEl, { opacity: 1, duration: 0.4 });
      bBusy.current = false;
      return;
    }
    const tl = gsap.timeline({
      onUpdate: render,
      onComplete: () => {
        gsap.to(canvas, {
          opacity: 0,
          duration: 0.35,
          onComplete: () => {
            ctx.clearRect(0, 0, w, h);
            bBusy.current = false;
          },
        });
        gsap.to(textEl, { opacity: 1, duration: 0.3 });
      },
    });
    for (const p of particles) {
      tl.to(p, { x: p.tx, y: p.ty, alpha: 1, duration: 0.6, ease: "power3.out" }, rand(0, 0.28));
    }
  };

  /* --------------------------------------------------- i: lightning */
  const playI = () => {
    const q = gsap.utils.selector(scope);
    const boltPath = (x1: number, y1: number, x2: number, y2: number, segs = 6, jitter = 9) => {
      let d = `M${x1},${y1} `;
      for (let i = 1; i <= segs; i++) {
        const t = i / segs;
        const mj = i === segs ? 0 : jitter;
        d += `L${x1 + (x2 - x1) * t + rand(-mj, mj)},${y1 + (y2 - y1) * t + rand(-mj * 0.35, mj * 0.35)} `;
      }
      return d;
    };
    const glow = q<SVGPathElement>(".i-bolt-glow")[0];
    const core = q<SVGPathElement>(".i-bolt-core")[0];
    const forks = q<SVGPathElement>(".i-fork");
    const flash = q(".i-flash");
    const halo = q(".i-halo");
    const group = q(".i-group");
    if (!glow || !core) return;

    const mainD = boltPath(rand(31, 39), -16, rand(30, 40), 58, 7, 9);
    glow.setAttribute("d", mainD);
    core.setAttribute("d", mainD);
    const forkCount = Math.round(rand(2, 3));
    forks.forEach((el, idx) => {
      if (idx < forkCount) {
        const sx = rand(20, 50);
        const sy = rand(8, 36);
        el.setAttribute("d", boltPath(sx, sy, sx + rand(-16, 16), sy + rand(12, 22), 3, 6));
      }
    });
    const len = core.getTotalLength();
    gsap.set([glow, core], { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
    gsap.set(forks, { opacity: 0 });
    gsap.set(flash, { opacity: 0 });
    gsap.set(halo, { opacity: 0, scale: 1, transformOrigin: "50% 50%" });
    gsap.set(group, { opacity: 0, y: 72, scale: 0.7, transformOrigin: "50% 100%" });

    const tl = gsap.timeline();
    tl.to([glow, core], { strokeDashoffset: 0, duration: 0.12, ease: "power1.in" }, 0)
      .to(flash, { opacity: 0.95, duration: 0.04 }, 0.08)
      .to(flash, { opacity: 0.12, duration: 0.05 }, 0.13)
      .to(flash, { opacity: 0.65, duration: 0.04 }, 0.19)
      .to(flash, { opacity: 0, duration: 0.16 }, 0.24)
      .to(group, { opacity: 1, y: 0, scale: 1, duration: 0.62, ease: "elastic.out(1,0.5)" }, 0.1)
      .to([glow, core], { opacity: 0, duration: 0.3 }, 0.16);
    for (let idx = 0; idx < forkCount; idx++) {
      const s = 0.14 + idx * 0.07;
      tl.to(forks[idx], { opacity: 1, duration: 0.04 }, s).to(
        forks[idx],
        { opacity: 0, duration: 0.16 },
        s + 0.05
      );
    }
    tl.to(halo, { opacity: 0.5, duration: 0.14 }, 0.7).to(halo, { opacity: 0, duration: 0.4 }, 0.86);
  };

  /* ------------------------------------------------ t: brush stroke */
  const playT = () => {
    const q = gsap.utils.selector(scope);
    const strokes = q<SVGPathElement>(".t-stroke");
    strokes.forEach((p) => {
      const l = p.getTotalLength();
      gsap.set(p, { strokeDasharray: l, strokeDashoffset: l, opacity: 1 });
    });
    gsap
      .timeline()
      .to(strokes[0], { strokeDashoffset: 0, duration: 0.55, ease: "power2.inOut" })
      .to(strokes[1], { strokeDashoffset: 0, duration: 0.3, ease: "power2.out" }, "-=0.05");
  };

  /* ------------------------------------------------- o: basketball */
  const playBall = (height = 50, fromX = 200, spin = 340) => {
    const q = gsap.utils.selector(scope);
    const ball = q(".ball-group");
    gsap.set(ball, { x: fromX, y: -height, opacity: 0, rotation: spin, transformOrigin: "50% 50%" });
    gsap
      .timeline()
      .to(ball, { opacity: 1, duration: 0.05 }, 0)
      .to(ball, { x: 0, duration: 0.95, ease: "power2.out" }, 0)
      .to(ball, { y: 0, duration: 0.95, ease: "bounce.out" }, 0)
      .to(ball, { rotation: 0, duration: 0.95, ease: "power2.out" }, 0);
  };

  /* --------------------------------------------------- /: katana */
  const playKatana = () => {
    const q = gsap.utils.selector(scope);
    const katana = q(".katana-group");
    const streak = q<SVGPathElement>(".katana-streak")[0];
    if (streak) {
      const len = streak.getTotalLength();
      gsap.set(streak, { strokeDasharray: len, strokeDashoffset: len, opacity: 1 });
    }
    gsap.set(katana, { x: 46, y: -60, rotation: 28, opacity: 0, transformOrigin: "30% 80%" });
    gsap
      .timeline()
      .to(streak, { strokeDashoffset: 0, duration: 0.14, ease: "power2.in" }, 0)
      .to(streak, { opacity: 0, duration: 0.25 }, 0.16)
      .to(katana, { opacity: 1, duration: 0.04 }, 0.06)
      .to(katana, { x: 0, y: 0, rotation: 0, duration: 0.5, ease: "back.out(2.2)" }, 0.06);
  };

  /* ------------------------------------------------------ brackets */
  const playFade = (sel: string, from = 10) => {
    const q = gsap.utils.selector(scope);
    gsap.fromTo(q(sel), { opacity: 0, y: from }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" });
  };
  const playSnap = (sel: string, distance = 130) => {
    const q = gsap.utils.selector(scope);
    gsap.fromTo(q(sel), { opacity: 0, x: distance }, { opacity: 1, x: 0, duration: 0.28, ease: "back.out(2.6)" });
  };

  /* --------------------------------------------------- main intro */
  // The full show plays on the first home visit of a session, once the
  // preloader gate (if any) has opened. Later visits land on the final frame
  // with the eye idling; every glyph still replays on hover.
  useGSAP(
    (_context, contextSafe) => {
      const q = gsap.utils.selector(scope);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const repeatVisit = autoPlay && !reduced && introAlreadyPlayed();

      if (reduced || !autoPlay || repeatVisit) {
        gsap.set(q(".glyph-animated"), { opacity: 1 });
        gsap.set(q(".t-stroke"), { opacity: 1, strokeDasharray: "none", strokeDashoffset: 0 });
        engine.current?.showFinal({ idle: repeatVisit });
        if (!reduced && autoPlay === false) engine.current?.playIntro();
        onLanded?.();
        return;
      }

      // hide animated glyphs pre-paint, then choreograph (~2.6 s)
      gsap.set(q(".glyph-animated"), { opacity: 0 });

      const play = contextSafe!(() => {
        markIntroPlayed();
        gsap
          .timeline()
          .call(() => playFade(".el-lt"), undefined, 0)
          .call(() => engine.current?.playIntro(), undefined, 0.15)
          .call(() => playB(), undefined, 0.7)
          .call(() => playI(), undefined, 1.1)
          .call(() => playT(), undefined, 1.5)
          .call(() => playBall(), undefined, 1.75)
          .call(() => playKatana(), undefined, 2.2)
          .call(() => playSnap(".el-gt", 175), undefined, 2.3)
          .call(() => onLanded?.(), undefined, 2.6);
      });

      return onGateOpen(play);
    },
    { scope, dependencies: [autoPlay] }
  );

  const glyph = "relative flex h-[calc(var(--gs)*1.32)] w-[var(--gs)] items-center justify-center";
  const bracket = "text-[calc(var(--gs)*0.98)] font-bold leading-none text-faint";

  return (
    <div
      ref={scope}
      role="img"
      aria-label="<Obito/> — animated logo"
      className={cn(
        "flex max-w-full select-none items-center gap-[clamp(2px,0.8vw,10px)] font-mono [--gs:clamp(28px,9vw,104px)]",
        className
      )}
    >
      {/* < */}
      <div className={glyph} onMouseEnter={() => playFade(".el-lt", rand(-14, 14))}>
        <span className={cn(bracket, "el-lt glyph-animated")} aria-hidden="true">
          &lt;
        </span>
      </div>

      {/* O — Sharingan canvas */}
      <div className={glyph} onMouseEnter={() => engine.current?.playIntro()}>
        <canvas ref={eyeCanvas} width={300} height={300} className="aspect-square w-full" />
      </div>

      {/* b — particles */}
      <div className={glyph} onMouseEnter={() => playB(rand(55, 130))}>
        <span
          ref={bText}
          aria-hidden="true"
          className="glyph-animated absolute inset-0 flex items-center justify-center text-[calc(var(--gs)*1.02)] font-bold leading-none text-ink"
        >
          b
        </span>
        <canvas ref={bCanvas} className="pointer-events-none absolute inset-0 size-full" />
      </div>

      {/* i — lightning strike */}
      <div className={glyph} onMouseEnter={() => playI()}>
        <svg viewBox="0 0 70 150" className="size-full overflow-visible" aria-hidden="true">
          <g className="i-group glyph-animated">
            <circle className="i-halo blur-sm" cx="35" cy="20" r="20" fill="var(--cyan)" opacity="0" />
            <circle cx="35" cy="20" r="13" fill="var(--ink)" />
            <rect x="22" y="55" width="26" height="80" rx="13" fill="var(--ink)" />
          </g>
          <path className="i-bolt-glow blur-[3px]" d="" fill="none" stroke="var(--cyan)" strokeWidth="6" strokeLinecap="round" opacity="0" />
          <path className="i-bolt-core" d="" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" opacity="0" />
          <path className="i-fork" d="" fill="none" stroke="var(--cyan)" strokeWidth="2" strokeLinecap="round" opacity="0" />
          <path className="i-fork" d="" fill="none" stroke="var(--cyan)" strokeWidth="2" strokeLinecap="round" opacity="0" />
          <path className="i-fork" d="" fill="none" stroke="var(--cyan)" strokeWidth="2" strokeLinecap="round" opacity="0" />
          <circle className="i-flash blur-md" cx="35" cy="55" r="50" fill="var(--cyan)" opacity="0" />
        </svg>
      </div>

      {/* t — brush stroke */}
      <div className={glyph} onMouseEnter={() => playT()}>
        <svg viewBox="0 0 100 150" className="size-full" aria-hidden="true">
          <path className="t-stroke glyph-animated" d="M50,8 L50,112 Q50,128 68,128" fill="none" stroke="var(--ink)" strokeWidth="16" strokeLinecap="round" />
          <path className="t-stroke glyph-animated" d="M22,46 L78,46" fill="none" stroke="var(--ink)" strokeWidth="16" strokeLinecap="round" />
        </svg>
      </div>

      {/* o — basketball */}
      <div className={glyph} onMouseEnter={() => playBall(rand(35, 70), rand(150, 260), rand(220, 420))}>
        <svg viewBox="0 0 370 370" className="aspect-square w-full" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <defs>
            <radialGradient id={`ball-grad-${uid}`} cx="40%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#f9a55a" />
              <stop offset="55%" stopColor="#e8772e" />
              <stop offset="100%" stopColor="#a03a0a" />
            </radialGradient>
            <clipPath id={`ball-clip-${uid}`}>
              <circle cx="185" cy="185" r="170" />
            </clipPath>
          </defs>
          <g className="ball-group glyph-animated">
            <circle cx="185" cy="185" r="170" fill={`url(#ball-grad-${uid})`} stroke="#7a2a05" strokeWidth="6" />
            <g clipPath={`url(#ball-clip-${uid})`} fill="#d65a1e" fillRule="evenodd" opacity="0.55">
              <path d="M129 119l-23 29c57 42 33 188 96 214 45-4 85-25 114-57-58-69-118-136-187-186z" />
              <path d="M163 87l-25 25c84 71 137 130 182 187 26-31 42-71 42-115 0-4 0-7 0-11-32-64-151-43-199-86z" />
              <path d="M269 38c-40 0-90 26-95 41 2 37 171 26 188 87 0 0-6-51-32-97-7-19-15-27-21-26-13-4-27-6-40-5z" />
              <path d="M185 6c-9 0-18 1-26 2-27 29-12 55 2 62 12 9 44-46 122-35-28-18-62-29-98-29z" />
              <path d="M103 159c-2 0-3 0-5 1-23 18-66 106-41 150 32 33 78 54 127 54 1 0 3 0 4 0-54-39-42-194-85-205z" />
              <path d="M60 136c-20 1-42 11-53 33l-1 1c0 5-1 9-1 14 0 44 16 85 43 116-25-77 50-145 42-152-5-8-17-12-30-12z" />
              <path d="M55 62c-25 27-42 61-47 100 19-32 47-43 93-19l23-30c-15-14-48-38-69-51z" />
              <path d="M151 9c-35 7-66 24-91 48l0 1c26 12 48 31 70 49l27-25c-18-18-31-37-6-73z" />
            </g>
            <g clipPath={`url(#ball-clip-${uid})`} fill="none" stroke="#7a2a05" strokeWidth="5" strokeLinecap="round">
              <path d="M55 62c-25 27-42 61-47 100" />
              <path d="M151 9c-35 7-66 24-91 48" />
              <path d="M103 159c-2 0-3 0-5 1-23 18-66 106-41 150" />
              <path d="M60 136c-20 1-42 11-53 33" />
              <path d="M129 119l-23 29" />
              <path d="M163 87l-25 25" />
              <path d="M269 38c-40 0-90 26-95 41" />
              <path d="M185 6c-9 0-18 1-26 2" />
            </g>
            <ellipse cx="140" cy="120" rx="48" ry="30" fill="rgba(255,255,255,0.13)" transform="rotate(-20,140,120)" />
          </g>
        </svg>
      </div>

      {/* / — the katana */}
      <div className={glyph} onMouseEnter={() => playKatana()}>
        <svg viewBox="0 0 100 150" className="size-full overflow-visible" aria-hidden="true">
          {/* slash streak — flashes along the cut line */}
          <path className="katana-streak" d="M96,2 L12,138" fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" opacity="0" />
          <g className="katana-group glyph-animated">
            {/* blade */}
            <path d="M82,10 Q84,7 87,4 Q86,10 84,14 L40,105 L33,102 Z" fill="var(--ink)" />
            {/* edge highlight */}
            <path d="M84,12 L38,103" fill="none" stroke="var(--bg)" strokeWidth="1.6" strokeLinecap="round" />
            {/* tsuba (guard) */}
            <rect x="26" y="103" width="20" height="5.5" rx="2.6" fill="var(--gold)" transform="rotate(-66 36 106)" />
            {/* tsuka (handle) with crimson wrap */}
            <path d="M32,112 L23,135 Q21,139 17,140 Q15,136 17,132 L26,109 Z" fill="var(--ink)" />
            <path d="M29.5,115 L25,113.5 L27.5,119 Z" fill="var(--crimson)" />
            <path d="M25.5,125 L21,123.5 L23.5,129 Z" fill="var(--crimson)" />
            {/* kashira cap */}
            <circle cx="18.5" cy="137.5" r="2.6" fill="var(--gold)" />
          </g>
        </svg>
      </div>

      {/* > */}
      <div className={glyph} onMouseEnter={() => playSnap(".el-gt", rand(90, 190))}>
        <span className={cn(bracket, "el-gt glyph-animated")} aria-hidden="true">
          &gt;
        </span>
      </div>
    </div>
  );
}

/**
 * Canvas engine for the logo's "O": a Sharingan that awakens, spins up,
 * and flash-morphs into a Mangekyō, then idles with a slow ambient spin.
 * Ported from the original standalone logo and kept framework-free.
 */

const CX = 150;
const CY = 150;

const easeOut = (t: number) => 1 - (1 - t) ** 3;
const easeIn = (t: number) => t ** 3;
const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const INTRO_SPEED = 2;

const norm = (n: number, s: number, e: number) => clamp((n - s) / (e - s), 0, 1);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export class SharinganEngine {
  private ctx: CanvasRenderingContext2D;
  private raf: number | null = null;
  private t0: number | null = null;
  private ambientRot = 0;
  private destroyed = false;
  /** In the endless ambient spin (after the intro or `showFinal`). */
  private ambient = false;
  /** Ambient spin suspended because the eye is off-screen or the tab is hidden. */
  private paused = false;

  constructor(private canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("2d context unavailable");
    this.ctx = ctx;
  }

  private drawIris(alpha: number) {
    const { ctx } = this;
    ctx.save();
    ctx.globalAlpha = alpha;
    const g = ctx.createRadialGradient(CX, CY, 0, CX, CY, 145);
    g.addColorStop(0, "#660000");
    g.addColorStop(0.6, "#c30000");
    g.addColorStop(1, "#a00000");
    ctx.beginPath();
    ctx.arc(CX, CY, 145, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = "#000";
    ctx.lineWidth = 10;
    ctx.stroke();
    ctx.restore();
  }

  private drawOrbitRing(alpha: number) {
    const { ctx } = this;
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(CX, CY, 90, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(0,0,0,0.3)";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();
  }

  /** A tomoe orbiting the iris; morphT sweeps its tail into a Mangekyō blade. */
  private drawTomoe(totalRot: number, alpha: number, sc: number, morphT: number) {
    const { ctx } = this;
    if (alpha <= 0 || sc <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#000";
    ctx.translate(CX, CY);
    ctx.rotate(totalRot);
    ctx.translate(-CX, -CY);
    ctx.translate(60, 150);
    ctx.scale(sc, sc);
    ctx.translate(-60, -150);

    const mt = clamp(morphT, 0, 1);
    const headR = 20 + mt * 8;
    ctx.beginPath();
    ctx.arc(60, 150 - mt * 20, headR, 0, Math.PI * 2);
    ctx.fill();

    const ty0 = lerp(170, 178, mt);
    ctx.beginPath();
    ctx.moveTo(60, ty0);
    ctx.lineTo(lerp(59.4, 58, mt), lerp(152.9, 140, mt));
    ctx.bezierCurveTo(
      lerp(43.9, -20, mt), lerp(152.9, 95, mt),
      lerp(28.7, -35, mt), lerp(154.1, 130, mt),
      lerp(18.8, -10, mt), lerp(133.3, 160, mt)
    );
    ctx.bezierCurveTo(
      lerp(22.4, 20, mt), lerp(156, 178, mt),
      lerp(32.8, 50, mt), lerp(170, 178, mt),
      60, ty0
    );
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  private drawCenter(alpha: number, isMangekyo: boolean) {
    const { ctx } = this;
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(CX, CY, isMangekyo ? 28 : 25, 0, Math.PI * 2);
    ctx.fillStyle = isMangekyo ? "#a00000" : "#000";
    ctx.fill();
    ctx.restore();
  }

  private drawBladeGroup(totalRot: number, alpha: number) {
    const { ctx } = this;
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#000";
    ctx.translate(CX, CY);
    ctx.rotate(totalRot);
    ctx.translate(-CX, -CY);
    ctx.beginPath();
    ctx.moveTo(107.5, 150);
    ctx.bezierCurveTo(110, 100, 130, 20, 150, 0);
    ctx.bezierCurveTo(170, 20, 190, 100, 192.5, 150);
    ctx.bezierCurveTo(168, 150, 132, 150, 107.5, 150);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(250.2, 181.2);
    ctx.bezierCurveTo(261.8, 142, 250.4, 46.8, 157.4, 10);
    ctx.bezierCurveTo(154.9, 31.7, 161.1, 51.3, 178.8, 67.3);
    ctx.bezierCurveTo(216.6, 76, 258.3, 118.6, 244.6, 175.2);
    ctx.bezierCurveTo(224.9, 193.2, 242.3, 203.3, 250.2, 181.2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  private drawMangekyo(extraRot: number, alpha: number) {
    for (let i = 0; i < 3; i++) this.drawBladeGroup(extraRot + (i * 2 * Math.PI) / 3, alpha);
  }

  private drawFlash(alpha: number) {
    const { ctx } = this;
    if (alpha <= 0) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(CX, CY, 145, 0, Math.PI * 2);
    ctx.fillStyle = "#ee1100";
    ctx.fill();
    ctx.restore();
  }

  private introFrame = (ts: number) => {
    if (this.destroyed) return;
    if (this.t0 === null) this.t0 = ts;
    // The phase table below is authored on a 7.2 s clock; it plays at
    // INTRO_SPEED so the whole awakening lands in about 3.6 s.
    const t = (ts - this.t0) * INTRO_SPEED;
    const { ctx } = this;
    ctx.clearRect(0, 0, 300, 300);

    // Phase 1 — awakening
    const irisA = easeOut(norm(t, 0, 600));
    const ringA = easeOut(norm(t, 350, 750));
    const t1 = easeOut(norm(t, 650, 950));
    const t2 = easeOut(norm(t, 950, 1200));
    const t3 = easeOut(norm(t, 1200, 1450));
    const centerA = easeOut(norm(t, 1450, 1700));

    // Phase 2 — spin-up
    const spinDeg = easeInOut(norm(t, 2000, 4200)) * 720 + easeOut(norm(t, 4200, 4600)) * 40;
    const spinRot = (spinDeg * Math.PI) / 180;

    // Phase 3 — flash morph
    const fIn = easeIn(norm(t, 4600, 4950));
    const fOut = easeOut(norm(t, 4950, 5650));
    const flashA = fIn * (1 - fOut) * 0.93;
    const fade = 1 - easeIn(norm(t, 4450, 5050));
    const morphT = easeInOut(norm(t, 3800, 5000));

    // Phase 4 — Mangekyō settles
    const mkA = easeOut(norm(t, 4850, 6100));
    const mkRot = (1 - easeOut(norm(t, 4850, 6600))) * (4 * Math.PI + Math.PI / 4);
    const mkCenterA = easeOut(norm(t, 5150, 6100));

    this.drawIris(irisA);
    this.drawOrbitRing(ringA * clamp(t1, 0, 1) * fade);
    this.drawTomoe(spinRot, t1 * fade, t1, morphT);
    this.drawTomoe(spinRot + (2 * Math.PI) / 3, t2 * fade, t2, morphT);
    this.drawTomoe(spinRot - (2 * Math.PI) / 3, t3 * fade, t3, morphT);
    this.drawCenter(centerA * fade, false);
    this.drawFlash(flashA);
    if (mkA > 0) {
      this.drawMangekyo(mkRot, mkA);
      this.drawCenter(mkCenterA * mkA, true);
    }

    if (t < 7200) {
      this.raf = requestAnimationFrame(this.introFrame);
    } else {
      this.ambientRot = mkRot;
      this.startAmbient();
    }
  };

  private startAmbient() {
    this.ambient = true;
    if (this.paused) return;

    let last: number | null = null;
    const frame = (ts: number) => {
      if (this.destroyed || this.paused) {
        this.raf = null;
        return;
      }
      if (last === null) last = ts;
      this.ambientRot += (ts - last) * 0.00035;
      last = ts;
      this.ctx.clearRect(0, 0, 300, 300);
      this.drawIris(1);
      this.drawMangekyo(this.ambientRot, 1);
      this.drawCenter(1, true);
      this.raf = requestAnimationFrame(frame);
    };
    this.raf = requestAnimationFrame(frame);
  }

  /** Suspend the ambient spin (the eye scrolled away or the tab is hidden). */
  pause() {
    this.paused = true;
    if (this.ambient) this.stop();
  }

  /** Resume the ambient spin where it left off. */
  resume() {
    if (!this.paused) return;
    this.paused = false;
    if (this.ambient && this.raf === null) this.startAmbient();
  }

  /** Play the full awakening → Mangekyō sequence, then idle. */
  playIntro() {
    this.stop();
    this.ambient = false;
    this.t0 = null;
    this.raf = requestAnimationFrame(this.introFrame);
  }

  /**
   * Skip straight to the final Mangekyō. With `idle`, the ambient spin runs
   * afterwards (repeat visits); without it the eye stays still (reduced motion).
   */
  showFinal({ idle = false }: { idle?: boolean } = {}) {
    this.stop();
    this.ctx.clearRect(0, 0, 300, 300);
    this.drawIris(1);
    this.drawMangekyo(0, 1);
    this.drawCenter(1, true);

    if (idle) {
      this.ambientRot = 0;
      this.startAmbient();
    }
  }

  private stop() {
    if (this.raf !== null) cancelAnimationFrame(this.raf);
    this.raf = null;
  }

  destroy() {
    this.destroyed = true;
    this.stop();
  }
}

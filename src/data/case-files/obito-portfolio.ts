import type { CaseFile } from "@/types";

export const obitoPortfolio: CaseFile = {
  brief: [
    "This site — a portfolio told as a five-chapter anime season, where every page is an episode and the career is the plot. The brief I set myself: award-level motion and interaction craft, an identity nobody else has, and no compromise on accessibility, performance or readers who turn motion off.",
    "I designed and built it solo: the story, the visual system, every animation engine and the content model behind the mission board you just came from.",
  ],
  techniques: [
    {
      title: "A canvas Sharingan engine",
      body: "The “O” in the wordmark is a framework-free canvas engine: the iris fades in, three tomoe spawn and orbit, spin up, then morph into Mangekyō blades through a red flash before settling into an ambient spin. Reduced motion renders the final frame directly.",
    },
    {
      title: "A wordmark animated glyph by glyph",
      body: "Every letter performs: the “b” assembles from particles sampled from an off-screen canvas, the “i” is struck by procedurally generated forked lightning, the “t” brush-draws its strokes, the “o” is a basketball bounced in with spin, and the slash is a katana. Every glyph replays on hover.",
    },
    {
      title: "Scroll as a storytelling device",
      body: "Chapters pin and scrub horizontally, kanji watermarks drift at their own rates, the origin timeline draws its own chakra thread, and pointer parallax layers the heroes at two depths. Entrances use IntersectionObserver and CSS — a mechanism that can never strand content hidden — and GSAP is reserved for scroll-scrubbed and canvas work.",
    },
    {
      title: "Chrome that is real UI, not decoration",
      body: "The bamboo-and-ninja scrollbar is a real scrollbar with role, value and drag; the preloader is a hand-seal sequence that opens a bamboo gate, with a pre-hydration cover so the page never flashes first; the 404 traps you in a Tsukuyomi built from animated SVG displacement filters until you release it.",
    },
    {
      title: "Case files that expand out of their dossier",
      body: "Mission cards morph into these full files with React view transitions — the card grows into the page you're reading, and shrinks back when you return.",
    },
    {
      title: "Accessible by construction",
      body: "Every animation honors reduced motion, all content is readable without JavaScript, the custom cursor never replaces the native one, and every page is statically rendered.",
    },
  ],
  results: [
    {
      value: "100 · 100 · 100",
      label: "Lighthouse accessibility, best practices and SEO on every audited page, desktop and mobile",
      source: "Lighthouse 12 against the production build (home, mission board, case file)",
    },
    {
      value: "≤1.0 s",
      label: "desktop LCP on the home page, mission board and case files",
      source: "Lighthouse 12 desktop preset, production build",
    },
    {
      value: "443 → 103 KB",
      label: "font payload after shipping only the weights in use, subset to WOFF2",
      source: "Lighthouse network audit before and after",
    },
    {
      value: "100%",
      label: "of pages statically prerendered",
      source: "Production build output",
    },
    {
      value: "0",
      label: "content hidden from readers with motion or JavaScript turned off",
      source: "Reduced-motion and no-JS rendering paths",
    },
  ],
  arsenal: {
    Frontend: ["Next.js 16", "React 19", "TypeScript", "Tailwind v4"],
    Motion: ["GSAP + ScrollTrigger", "Canvas 2D", "SVG filters", "View Transitions"],
    Craft: ["Nexa type system", "Light & dark themes", "Film-grain texture"],
  },
  squad: {
    role: "Designer & engineer",
    team: "Solo",
    contribution: "Story, visual system, motion engines, content model and build",
    dates: "2026",
  },
  fieldNotes: [
    "Entrance animations were rebuilt on IntersectionObserver and CSS after an animation runtime stranded content mid-stagger — the fix was choosing a mechanism that cannot fail closed.",
    "Every flourish has an off switch: motion, JavaScript and the custom cursor are all optional for the reader.",
  ],
};

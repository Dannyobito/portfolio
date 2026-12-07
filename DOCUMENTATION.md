# `<Obito/>` — Project Documentation

A creative frontend/fullstack engineer portfolio for **Oluwatobi "Obito" Abayomi**, built with
Next.js 16 (App Router), Tailwind CSS v4, TypeScript and GSAP. Five pages tell one continuous
story — an anime-inflected narrative built on Obito's real career — wrapped in a bespoke design
system, heavy micro-interaction work, and an obsessive accessibility/reduced-motion posture.

This document records **everything**: the briefs that drove the work, the process and debugging
history, the architecture, every component, and how to run, edit and ship the site.

---

## 1. The briefs (prompts) that shaped the project

The project was built iteratively from a series of prompts. Condensed faithfully:

### 1.1 The founding brief
> Create a responsive creative frontend/fullstack engineer portfolio, one that can win design
> awards. Scroll triggers reminiscent of nvg8.io, animations, creative micro-interactions,
> parallax effects. Light and dark theme. Clean design system and great colors — **no AI purple,
> no non-creative harsh gradients**. Account for hover states. Interests: **anime, music,
> basketball, cybersecurity**. Incorporate the animated logo (supplied as `obito-logo.html`) —
> improve its colors and sizing. The scrollbar could be a **tiny ninja climbing/sliding a bamboo
> tree**. Add a **katana** to the logo or hero. Name: Obito (after the Naruto character); real
> name Oluwatobi Abayomi. Goal: showcase creativity and projects, stand out, get hired.
>
> Additions: **each page tells a unique story**, all pages together telling one captivating
> story. Every section should be engaging — no bland same-background sections. Navbar in the
> style of a **Mac dock** (floating at scroll 0, sticky on scroll, kept at top). Use characters
> from **Naruto (Naruto, Itachi, Sasuke, Kakashi, Minato, Lee), One Piece, Mob Psycho 100, and
> The Eminence in Shadow**. Perfectly responsive, scalable, maintainable, no bogus files, smart
> component breakdown (no 400+ line files unless necessary), proper Next.js practices, types in
> a dedicated folder. Pages: home, about, skills, projects, contact.

### 1.2 Content & conventions
> - Use the **resume** (PDF supplied in the repo) for richer, real content.
> - **Avoid inline styles.** Use the **Nexa font** from `public/fonts`.

### 1.3 First review round
> - Sections under "Training outside the dojo", "Values, sworn in canon" and the skills grid
>   were rendering **empty** — content inside `Reveal` wasn't showing.
> - **Redesign the cards** — the format was typical/common; make them crisp and unique.
> - Use the non-anime interests (basketball, music) more, woven cohesively.
> - Make the **footer much better**.
> - `.gitignore` the two reference files. Generate the **OG image**.

### 1.4 Polish round
> - Add a **preloader** for first-time visitors (a Sharingan idea was floated).
> - Make the dock nav **cooler, cleaner (less busy), crisper** active states.
> - Add **ink splashes** to the footer.
> - Add more creative/realistic touches. (Also: what is the OG image for?)

### 1.5 The genjutsu
> Make the 404's genjutsu **look like a real genjutsu** — and should a 404 even have a footer?

### 1.6 The cursor
> Anything we can do for the cursor?

### 1.7 The gate
> Rework the preloader: **weave hand signs** as the loading state, then **open the page from the
> center like a double door / bamboo gate**. Also: write this documentation.

### 1.8 Depth
> Add a **noise texture** for background depth. Are we utilising **parallax**?

---

## 2. The narrative concept

The portfolio reads like a five-chapter season. Every page is a chapter with its own kanji seal,
motif and story, and the chapters link into one arc:

| Route | Chapter | Kanji | Story |
|---|---|---|---|
| `/` | 01 — The Awakening | 覚醒 | The logo awakens (Sharingan → Mangekyō); introductions |
| `/about` | 02 — Origin Story | 起源 | The career retold as an anime episode guide |
| `/skills` | 03 — The Arsenal | 術 | Disciplines as jutsu, each owned by a character |
| `/projects` | 04 — Mission Board | 任務 | Real projects as ranked mission dossiers |
| `/contact` | 05 — Send a Summon | 召喚 | Wanted poster + summoning-scroll contact |
| `*` (404) | — | 幻術 | You're trapped in Tsukuyomi until you Release |

Character mapping (from the brief's allowed cast) → engineering disciplines:

| Character | Anime | Discipline | Why |
|---|---|---|---|
| Naruto Uzumaki | Naruto | Frontend core | Shadow clones = reusable components |
| Shigeo "Mob" Kageyama | Mob Psycho 100 | State management | His whole arc *is* managing state; meters read `???%` |
| Rock Lee | Naruto | HTML/CSS fundamentals | No ninjutsu — pure mastered fundamentals |
| Itachi Uchiha | Naruto | Backend | Heavy, thankless work done silently |
| Nami | One Piece | Data & databases | Navigation = data modeling |
| Kakashi Hatake | Naruto | Git & deployment | The Copy Ninja literally version-controls jutsu |
| Minato Namikaze | Naruto | Performance | The Yellow Flash = zero latency |
| Monkey D. Luffy | One Piece | Team leadership | Captain of the crew (led 5-, 4- and 2-dev teams) |
| Cid Kagenou | Eminence in Shadow | Cybersecurity | Operates from the shadows |
| Sasuke Uchiha | Naruto | UI precision | The Sharingan sees every pixel |

The other interests are threaded throughout, not shelved on one page: basketball (the logo's
"o" is a basketball; box-score stats with a 24-second shot clock; an animated court play; the
"court vision" footer credit), music (equalizer bars, `mpc current` in terminals, "soundtrack"
footer credit), cybersecurity (terminals everywhere, scramble/decrypt text, "declassify"
dossiers, the hostile-input jokes on the contact form).

---

## 3. Tech stack

- **Next.js 16** — App Router, static prerendering for every route, `next/font` for fonts.
- **React 19** — client components only where interactivity demands it.
- **Tailwind CSS v4** — CSS-first configuration (`@theme` tokens in `globals.css`); no config file.
- **TypeScript** — strict; shared domain types in `src/types`.
- **GSAP + ScrollTrigger** (`@gsap/react`) — used *only* for scroll-scrubbed and canvas work
  (pinning, parallax, drawn lines, meters, the logo). Entrance animations deliberately do **not**
  use GSAP (see §7.1).
- **Nexa** (local, weights 400/700/900 as WOFF2 subsets of the OTF sources) as display/body; **JetBrains Mono** (Google) for
  code/labels; system serif stack (`--font-kanji`) for kanji glyphs.

---

## 4. Repository layout

```
obito/
├─ public/
│  ├─ fonts/nexa/                 # OTF sources + Book/Bold/Black .woff2 subsets (the ones loaded)
│  └─ resume.pdf                  # downloadable resume (linked from Contact + footer)
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx               # fonts, metadata, JSON-LD, theme script, global chrome
│  │  ├─ template.tsx             # per-navigation page-enter transition
│  │  ├─ page.tsx                 # Home — The Awakening
│  │  ├─ about/page.tsx           # Origin Story
│  │  ├─ skills/page.tsx          # The Arsenal
│  │  ├─ projects/page.tsx        # Mission Board
│  │  ├─ contact/page.tsx         # Send a Summon
│  │  ├─ not-found.tsx            # the Tsukuyomi 404
│  │  ├─ globals.css              # tokens, themes, motifs, keyframes, panel language
│  │  ├─ icon.svg                 # Mangekyō favicon
│  │  ├─ opengraph-image.png(+alt)# social share card
│  │  ├─ sitemap.ts / robots.ts   # SEO plumbing
│  ├─ components/
│  │  ├─ providers/  ThemeProvider, ThemeToggle
│  │  ├─ layout/     DockNav, Footer, NinjaScrollbar, Preloader, ScrollToTop
│  │  ├─ logo/       ObitoLogo, sharingan-engine, SharinganMark
│  │  ├─ effects/    Reveal, ScrambleText, KanjiBackdrop, Terminal, CountUp,
│  │  │              Marquee, Magnetic, InkSplash, CursorRing, Genjutsu404
│  │  ├─ home/       Hero, Chapters, Currently, InterestsStrip, FeaturedMissions
│  │  ├─ about/      OriginTimeline, InterestsGrid, Creed
│  │  ├─ skills/     ArchetypeGrid, MobMeter
│  │  ├─ projects/   MissionBoard, MissionCard, RankSeal, StatusChip, TrainingGrounds
│  │  ├─ case-file/  CaseFileHeader, MissionBrief, Techniques, BountyLedger, ArsenalAndNotes, CaseFileNav
│  │  ├─ contact/    WantedPoster, SummonForm, Channels
│  │  └─ ui/         Button, SectionHeading, PageHero, CTABand
│  ├─ data/          site, projects, case-files/, side-projects, timeline, skills, interests   ← ALL content lives here
│  ├─ hooks/         useReducedMotion
│  ├─ lib/           gsap (plugin registration + font-refresh), utils (cn/clamp/lerp)
│  └─ types/         index.ts — every shared domain type
├─ DOCUMENTATION.md               # this file
└─ .gitignore                     # includes the two local reference files
```

---

## 5. Design system

### 5.1 Color tokens (`globals.css`)
Two themes, both defined as CSS custom properties and mapped into Tailwind via `@theme inline`.
Theme is applied via `data-theme` on `<html>` and a custom `dark` variant.

- **Washi (light, default)** — warm manga-paper: `--bg #f4efe4`, surface `#fdfaf2`,
  ink `#191c25`.
- **Night Ops (dark)** — from the original logo: `--bg #0a0b10`, surface `#151823`,
  ink `#f1ede3`.
- **Accents (shared semantics, per-theme values):** `--crimson` (Sharingan), `--cyan`
  (chidori lightning), `--ember` (basketball orange), `--gold` (sparks/tsuba). Per the brief:
  no purple anywhere; the only gradients are soft radial glows and the ball/moon shading.

Semantic utilities: `bg-bg`, `bg-bg-deep`, `bg-surface`, `text-ink`, `text-faint`,
`border-line`, `border-line-strong`, plus the four accents.

### 5.2 Typography
- `--font-display` → **Nexa** via `next/font/local` (`public/fonts/nexa`, weights 400/700/900). Only
  the weights the UI uses are loaded, as WOFF2 subsets (Latin, punctuation, arrows) — re-subset with
  fontTools if a new weight or script is needed.
- `--font-mono` → **JetBrains Mono** — terminals, labels, eyebrows, code lines.
- `--font-kanji` → serif stack for kanji seals (`.kanji` helper class).

### 5.3 Section motifs & film grain
Every section gets a distinct background texture (brief: "no bland same-background sections"):
`.bg-grid` (blueprint), `.bg-dots`, `.bg-seigaiha` (Japanese wave), `.bg-scanlines` (terminal),
`.bg-court` (hardwood diagonals). All are pure CSS using theme tokens.

On top of everything sits a **film-grain overlay** (`body::after`): a static SVG
`feTurbulence` fractal-noise tile (data URI, 180px repeat) blended with
`mix-blend-mode: overlay` at 5% opacity (6% in dark). It unifies the whole site with paper/film
tooth. Static by design — animated grain burns CPU for no story — and it's a fixed,
pointer-events-none layer at `z-80` (under the preloader and cursor ring).

### 5.3b Parallax inventory
Two kinds of parallax are in play:

- **Scroll-driven** (GSAP scrub): every section's `KanjiBackdrop` drifts at its own rate; the
  home `Chapters` section pins and scrubs horizontally; the About chakra thread draws itself;
  the ninja scrollbar mirrors scroll progress.
- **Pointer-driven** (`ParallaxDrift`): decor layers drift *against* the mouse on a lazy lerp.
  Used in the Home hero (glow at depth 22, kanji at depth 10) and every `PageHero` (18/8) —
  two different depths per scene is what sells the dimensionality. Fine pointers only; inert
  on touch and under reduced motion.

### 5.4 The panel language (cards)
After the "cards look typical" review, a house card style replaced generic rounded cards:

- `.panel` — near-sharp corners, 1px line border, **animated corner ticks** (top-left +
  bottom-right L-marks that grow and take the panel's accent color on hover), accent set
  per-card via the `--panel-accent` CSS variable (e.g. `[--panel-accent:var(--cyan)]`).
- `.v-text` — vertical writing mode for spine labels.
- `.gauge-ticks` — segment overlay that turns meters into chakra gauges.

Each card family then gets its own structure on top: **character files** (skills: vertical
character-name spine, ghost index numeral, segmented gauge, slash-separated skill tokens,
「quote」 that unrolls on hover), **kakemono scrolls** (creed: top rod bar, quote body, dashed
attribution, bottom rod), **seal-chip bento** (interests: hanko kanji chip headers), **flip
dossiers** (projects, see §8.6).

### 5.5 Motion rules
1. Entrances = CSS transitions gated by IntersectionObserver (never a JS animation library).
2. GSAP is reserved for scroll-scrubbed motion (pin, parallax, drawn thread), canvas, and meters.
3. Everything honors `prefers-reduced-motion` — reduce = content visible, ambient loops off,
   preloader and cursor ring skipped entirely.
4. No authored inline styles; runtime engines (GSAP, lerp loops) may set styles imperatively.

---

## 6. Application chrome (on every page)

### 6.1 Root layout (`app/layout.tsx`)
Loads fonts, defines metadata (title template, OpenGraph, Twitter card, `metadataBase` from
`site.url`), inlines two head scripts — the **theme init script** (reads
`localStorage["obito-theme"]` or `prefers-color-scheme`, stamps `data-theme` *and* a `js` class
on `<html>` before first paint) and **JSON-LD** (`schema.org/Person` with name, alias, role,
Lagos address, social profiles). Renders: `Preloader → DockNav → NinjaScrollbar → main →
Footer → ScrollToTop → CursorRing` inside `ThemeProvider`.

### 6.2 Theme system
`ThemeProvider` treats the `<html data-theme>` attribute as the single source of truth, read
via `useSyncExternalStore` + a `MutationObserver` — no state duplication, no
setState-in-effect. `ThemeToggle` is a red-sun ⁄ crescent-moon morph button (the moon has a
tiny gold shuriken star that spins on hover).

### 6.3 DockNav
Mac-dock navbar: floats free of the top edge at scroll 0, snaps tight with blur + shadow after
24px. One **ink pill** glides behind the active route (measured `offsetLeft/Width` per item,
spring-curve transition; re-measured on resize and after fonts load). Items magnify subtly near
the pointer (fine pointers only). Hand-drawn line icons: torii (home), scroll (about), shuriken
(skills), dossier (projects), summoning seal (contact). Includes a skip-to-content link;
active item exposes `aria-current="page"`.

### 6.4 NinjaScrollbar
The native scrollbar is hidden globally (`html`); a **bamboo stalk** rail (segment nodes every
76px, leaf crown) with a **chibi ninja** replaces it on `lg+`. The ninja rides scroll progress,
leans into the travel direction (slides down / climbs up, crimson headband tails swinging
opposite), shows a percentage chip on hover, and the rail is a *real* scrollbar — click jumps,
drag scrubs, `role="scrollbar"` + `aria-valuenow` exposed.

### 6.5 Preloader (the gate)
First visit per session (`sessionStorage`), skipped under reduced motion. Three phases:

1. **Weaving** — five hand seals stamp in sequence (寅 tiger → 巳 snake → 未 ram → 申 monkey →
   酉 bird), each slamming in with a `stamp` keyframe (scale 1.55 → settle; deliberately **no
   opacity** in the keyframes so a stalled animation can never hide the stamp), name label and
   five diamond progress ticks below.
2. **Kai** — 開 flashes in a crimson-bordered stamp ("kai — release!").
3. **Opening** — the screen is revealed to be a **bamboo double gate**: two slatted doors with
   crossbars slide apart from the center, tearing the paper **封 seal tag** pasted across the
   seam (each door carries half; the kanji splits down the tear).

### 6.6 Footer (the post-credits scene)
- **Episode guide** strip: all five pages as `EP01 覚醒 Home`-style chips on the court motif.
- **Cast & crew** credits roll: direction/code/stunts, soundtrack (with live equalizer bars),
  court vision (with a bouncing ball), security consultant ("Shadow Garden, allegedly"),
  filmed on location.
- **Open channels**: GitHub / LinkedIn / email + resume download + "open to new missions" pulse.
- Terminal sign-off `❯ ./arigato --for-scrolling`, sumi-e **InkSplash** decorations (two ink,
  one small crimson), the giant outlined **OBITO** watermark, and the shadow-clone disclaimer.

### 6.7 CursorRing
Hybrid custom cursor: the **native cursor never leaves** (precision preserved). A chakra dot
hugs the pointer while a ring trails it on a lerp; over links/buttons the ring blooms into a
**spinning dashed summoning circle** (crimson), over text fields it shrinks to a cyan tick,
on press it squeezes. Fine pointers only; reduced motion and touch never mount it.

### 6.8 ScrollToTop
A kunai button (point up, crimson wrap) fades in after ~900px of scroll, bottom-right, clear
of the bamboo rail. Smooth-scrolls to top.

### 6.9 Page transitions & 404
`template.tsx` gives every navigation a 450ms rise-in (motion-reduce disabled). Unknown routes
render the **Tsukuyomi 404** (§8.7).

---

## 7. Shared effect components

| Component | What it does |
|---|---|
| `Reveal` | Scroll entrance. IntersectionObserver flips `.is-in`; CSS does the animation. Hidden state only exists under `html.js` (no-JS users see everything). `stagger` mode wraps each child in a `reveal-item` with capped per-index `delay-[…]` classes. **Important:** in stagger mode the wrapper divs become the grid children — put `col-span` classes on `Reveal`, not the card. |
| `ScrambleText` | Decrypt effect — characters cycle through katakana/code glyphs and resolve left-to-right on viewport entry. Used for page titles. |
| `KanjiBackdrop` | Giant watermark kanji per section, drifting on scroll (GSAP scrub). |
| `ParallaxDrift` | Pointer-parallax wrapper: translates its children against the mouse with a lazy lerp (`depth` = max px travel). Layer two different depths for real dimensionality. |
| `Terminal` | Terminal window that types its commands on viewport entry (IntersectionObserver + interval); traffic-light header, prompt `❯`, blinking caret. Reduced motion prints everything. |
| `CountUp` | Number counts up on scroll entry (GSAP snap tween). |
| `Marquee` | Seamless infinite strip (duplicated content, −50% translate), edge-masked, pauses on hover, `reverse` prop. |
| `Magnetic` | Children lean toward the pointer and spring back (CTAs). |
| `InkSplash` | Two hand-drawn sumi-e splatter SVGs (heavy drop / dragged slash), `currentColor`. |
| `CursorRing` | See §6.7. |
| `Genjutsu404` | See §8.7. |
| `MobMeter` | `???` until scrolled into view, then charges to the number of missions a discipline shipped on, gauged against the strongest discipline (GSAP). |

UI primitives: `Button` (primary/outline/ghost with katana-shine sweep), `SectionHeading`
(kanji chapter seal + mono eyebrow + display title + lead), `PageHero` (inner-page opener with
ScrambleText title), `CTABand` (参上 closing call-to-action).

---

## 8. Pages & signature pieces

### 8.1 The logo (`components/logo/`)
Port of the supplied `obito-logo (3).html`, restructured and upgraded:

- `sharingan-engine.ts` — framework-free canvas class: iris fades in, three tomoe spawn and
  orbit, spin-up to 720°, tomoe **morph into Mangekyō blades** through a red flash, then an
  ambient slow spin. `playIntro()`, `showFinal()` (reduced motion), `destroy()`.
- `ObitoLogo.tsx` — the full `<Obito/>` wordmark: `<` fades, **O** = the canvas eye, **b**
  materializes from cyan particles (letterform sampled from an offscreen canvas), **i** is
  struck by procedurally-generated forked lightning, **t** brush-draws its strokes, **o** is a
  basketball bounced in from the right with spin, **/** is a **katana** (ink blade, gold tsuba,
  crimson-wrapped handle) slashed into place behind a streak line, `>` snaps in. Every glyph
  replays its animation on hover. Colors are theme-token driven (the brief's "improve colors");
  sizing is container-clamped (`--gs`), fixed for mobile overflow.
- `SharinganMark.tsx` — static SVG Mangekyō (same blade geometry) for dock/footer/favicon/OG.

### 8.2 Home — The Awakening
`Hero` (logo intro; the copy cascades in after the letters land via `onLanded`; `const engineer
= "Oluwatobi Abayomi";` code line; magnetic CTAs; scroll cue) → `Chapters` (the nvg8-style
moment: on desktop the section pins and four chapter cards scrub horizontally with scroll,
progress line filling underneath; stacks vertically on mobile/reduced-motion) →
`InterestsStrip` (two counter-flowing marquees: interests with live icons / the toolbelt) →
`Currently` (status report: **career box score** — MIN/PTS/AST/REB stat tiles with count-ups
and a 24 shot-clock chip — beside a typed terminal ending in `sudo hire obito`) →
`FeaturedMissions` (the top four S-rank dossiers) → `CTABand`.

### 8.3 About — Origin Story
`OriginTimeline` — the resume as an episode guide (EP 01 University of Ilorin 2019 → EP 10
Makkan Innovation 2026; the section lead derives its episode/arc counts from the data), alternating sides on desktop, a **crimson chakra thread that draws itself** down
the center as you scroll (GSAP scrub), "NOW AIRING" pulses on current roles. →
`InterestsGrid` — bento with hanko seal chips: anime shelf (four series, each with the lesson it
taught), music equalizer ("now playing: deep-focus.flac"), cybersecurity recon terminal
(`nmap -sV curiosity.local`), and an **animated basketball play** (SVG half-court; the route
draws itself and the ball runs it on a motion path, on loop). → `Creed` — four kakemono scrolls:
values sworn on Lee/Itachi/Mob/Luffy quotes.

### 8.4 Skills — The Arsenal
`ArchetypeGrid` — ten **character files** (see §5.4) with `MobMeter` gauges. Each archetype lists
the missions it was used on (`evidence` slugs); the meter counts them and the "field record" links
to their case files on hover. The character's quote is the other hover payoff.

### 8.5 Projects — Mission Board
`MissionBoard` — rank filter (ALL / S / A / B with live count + flavor line) over the missions in
`data/projects.ts`. Array order is board order; the home page features the first four S-rank
entries. Cards are written project-first (context → contribution → result) and stay short.

Below the board, `TrainingGrounds` is a collapsed `<details>` shelf of personal and early work
(`data/side-projects.ts`) — compact cards, no ranks.

**Case files** (`/projects/[slug]`): every mission with an entry in `data/case-files/` gets a
statically generated page — header, mission brief + squad sheet, numbered techniques (optional code
snippet), a bounty ledger whose numbers are footnoted to their sources, arsenal, field notes and
prev/next navigation. Missions without a case file are card-only; unknown slugs 404
(`dynamicParams = false`). The header panel and the dossier card share a React `<ViewTransition>`
name (`dossier-<slug>`, `share="baika"`), so the card visibly expands into the file and shrinks back
— the "Baika no Jutsu". Needs `experimental.viewTransition` in `next.config.ts`; styled in
`globals.css` (`.baika`), off under reduced motion, and plain navigation where unsupported.

### 8.6 MissionCard (flip dossier)
Front: rank hanko (`RankSeal`, rotates on hover), status chip (deployed = pulsing cyan),
briefing, stack tags, **BOUNTY** line, `DECLASSIFY` button. Clicking flips the card in 3D
(`preserve-3d` + `backface-hidden`) to the **field report**: scanline texture, 機密 stamp,
role, mission bullets, links, "reseal dossier" and — when a case file exists — the crimson
"倍化 baika — full file" button (the front also has a small "full file ↗"). Works on touch (click,
not hover). Status chips: deployed pulses cyan, in development pulses ember.

### 8.7 Contact — Send a Summon
`WantedPoster` (One Piece-style: WANTED for excessive attention to detail, `<O/>` mugshot,
BOUNTY: NEGOTIABLE, last-seen pulse) · `SummonForm` (the summoning scroll 口寄せ: name +
mission → composes a prefilled **mailto** in the visitor's own client — honest, storage-free,
with a cybersecurity footnote) · `Channels` (GitHub / LinkedIn / copy-email with "sealed to
clipboard" feedback / **resume download**).

### 8.8 The Tsukuyomi 404 (`Genjutsu404`)
Fixed blood-red world regardless of theme (an illusion overrides reality): red moon with
orbiting tomoe, five of Itachi's crows flying at different depths and flap rates, a giant
**Kamui spiral** winding behind everything, and an animated `feTurbulence` +
`feDisplacementMap` filter warping the decor layer (text stays crisp above it). Copy: "72
hours in here is about three seconds outside." **Release — 解** dispels it: the red world
scales/blurs away revealing the real theme with a giant 解 RELEASED seal, then routes home.
The footer and bamboo rail are hidden here via `main:has([data-genjutsu])` rules — a 404
should offer one clear exit, not a sitemap; the dock remains as the tether.

---

## 9. Data layer (how to edit content)

All copy that changes over time lives in `src/data/` — no page edits needed:

- `site.ts` — name, role, email, tagline, **`url`** (`https://dev.dannyobito.com`; feeds metadata, sitemap and robots), nav items, socials.
- `projects.ts` — mission dossiers (rank, briefing, report bullets, stack, bounty, status, links).
- `case-files/<slug>.ts` — the full write-up per mission, registered in `case-files/index.ts`.
- `side-projects.ts` — the training-grounds shelf.
- `timeline.ts` — episode guide entries (arc, org, period, highlights, `current` flag).
- `skills.ts` — the ten archetypes (character, jutsu name, skills, evidence slugs, quote, accent)
  and the `toolbelt` marquee list.
- `interests.ts` — the four interests + the creed quotes.

Types for all of it in `src/types/index.ts`.

---

## 10. Accessibility & UX safeguards

- **Reduced motion**: every animated component checks it (CSS `motion-reduce`, media queries,
  or `useReducedMotion`). Preloader and cursor ring don't mount at all; reveals show final
  state; the eye canvas renders its final frame.
- **No-JS**: reveal hidden-states are gated behind the `js` class → the site is fully readable
  with JavaScript disabled.
- Keyboard/AT: skip link, `aria-current` nav, real `role="scrollbar"` with values, labeled
  icon buttons, `aria-live` for copy-email/summon feedback, decorative art `aria-hidden`,
  `sr-only` expansions, focus-visible rings (cyan) everywhere.
- The custom cursor never replaces the native one; text fields keep a normal caret experience.
- The mailto contact form stores nothing and says so.

## 11. SEO & sharing

- Per-page `metadata` (title template `%s — Obito`), description, keywords.
- **OG image** `src/app/opengraph-image.png` (1200×630; rendered from a hand-built HTML
  template via headless browser) + alt text — this is the card chat apps and feeds show when
  the URL is shared. Twitter `summary_large_image` configured.
- `icon.svg` Mangekyō favicon, `sitemap.ts` (pages + every case file), `robots.ts`, JSON-LD Person schema.

## 12. Running & shipping

```bash
npm install
npm run dev      # dev server (usually on 3001 locally; 3000 hosts another app)
npm run lint     # eslint (react-hooks rules are strict — see §13)
npm run build    # production build — all routes prerender static
npm run start    # serve the production build
```

Pre-deploy checklist:
1. Confirm `site.url` in `src/data/site.ts` matches the deployed domain.
2. `npm run build` must be green (it is at time of writing).
3. Deploy (Vercel: zero config). The portfolio lives on `dev.dannyobito.com`; the apex
   `dannyobito.com` (and `www`) 307-redirects there until the apex hosts its own site.
4. Confirm Nexa's license covers web embedding.
5. Optional: real form backend (Resend/Formspree) to replace mailto.

## 13. Process history & hard-won lessons

A faithful log of what happened, including the debugging sagas:

1. **Scaffold** — `create-next-app` (TS + Tailwind v4 + src dir); the logo HTML had to be moved
   aside during scaffold. GSAP + `@gsap/react` added.
2. **Design system first** — tokens, motifs, keyframes; then types + all content data distilled
   from the resume; then chrome (dock, ninja scrollbar, footer); then the logo port; then pages.
3. **Fonts** — the Nexa files were moved into `public/fonts/nexa/` mid-build (build error →
   corrected paths). `next/font/local` with six weights.
4. **React 19 lint rules** — `react-hooks/set-state-in-effect` forbids synchronous setState in
   effects. Everything that reads external state at mount (theme, reduced motion, preloader
   eligibility) uses **`useSyncExternalStore`** instead.
5. **The invisible-content bug** (the big one). Reveal was originally
   `gsap.from(..., scrollTrigger)`. In the author's browser, grid contents froze mid-stagger or
   never appeared, despite clean probes. Rather than fight the animation runtime, entrances were
   rebuilt on **IntersectionObserver + CSS transitions** — a mechanism that *cannot* strand
   content hidden (and works without JS). GSAP remains only where it's irreplaceable.
   Corollary bug: stagger-mode wrapper divs ate the bento `col-span`s — spans belong on
   `Reveal` itself.
6. **Mobile overflow** — the hero's non-wrapping mono line + a too-large logo minimum stretched
   the centered column past 390px; fixed with `max-w-full`, a smaller `--gs` clamp floor, and
   responsive type. (A parallel "off-center dock" scare turned out to be an old-headless
   screenshot artifact — Playwright showed `scrollWidth: 390`.)
7. **Canvas mount order** — the Sharingan engine was created in `useEffect` but consumed by
   `useGSAP`'s layout effect (runs earlier) → blank "O" under reduced motion. Engine creation
   moved to `useLayoutEffect`.
8. **Verification method** — every feature was verified with scripted Playwright runs against
   the running app: real scrolling, client-side navigation, pointer movement, fresh-profile
   first visits, both themes, mobile viewports, and DOM/`getAnimations()` probes when
   screenshots looked wrong.
9. **Headless quirks catalog** (so future you doesn't re-debug them): `--virtual-time-budget`
   freezes rAF mid-flight (use `--force-prefers-reduced-motion` for final-state shots); CSS
   *animations* (not transitions) can sit `pending` forever in occluded headless windows —
   confirmed real-browser behavior with a headed run; a stale Turbopack dev server can serve
   old CSS while compiling new TSX — restart the dev server before trusting CSS-level
   screenshots. Because of the `pending` case, the preloader's stamp keyframes animate
   transform only — never opacity.
10. **Preloader evolution** — v1: Sharingan charge + katana screen-slash (two clip-path halves).
    v2 (current): hand-seal weaving → 開 kai → bamboo gate opening with the torn 封 talisman.
    Same eligibility machinery (session-once, reduced-motion skip, `useSyncExternalStore`).
11. **Depth pass** — site-wide film-grain overlay (`body::after`, static SVG noise, blend
    overlay) and pointer parallax (`ParallaxDrift`) layered at two depths in the Home hero and
    all PageHeros, complementing the existing scroll-scrub parallax (see §5.3b).
12. **Preloader pre-hydration flash** — on a fresh load the hero flashed before the gate. Root
    cause: the Preloader is a client component (SSR-null), so the server's hero HTML paints
    before the JS bundle hydrates and mounts the gate. Fixed with the same pattern as the theme
    flash: the inline head script stamps `data-preloading` on `<html>` before first paint when a
    first visit is detected; CSS `html[data-preloading]::before` paints a solid cover at z-99
    until React's gate (z-100) takes over; the Preloader deletes the flag in a mount effect
    (after the gate has painted); a 6s CSS failsafe animation clears the cover if the bundle
    never boots. Verified by blocking all `*.js` to force the pre-hydration state — the cover
    fully hides the hero (screenshot: solid washi panel, no bleed-through).

---

*Built by Oluwatobi "Obito" Abayomi, 2026. No shadow clones were harmed.*

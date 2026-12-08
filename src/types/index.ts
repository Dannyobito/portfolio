/** Global content types for the portfolio. */

export type Theme = "light" | "dark";

export type MissionRank = "S" | "A" | "B";

export interface NavItem {
  label: string;
  href: string;
  /** Icon key resolved by the DockNav icon map. */
  icon: "torii" | "scroll" | "shuriken" | "missions" | "shadow" | "summon";
  /** Chapter seal shown in the footer's episode guide. */
  kanji: string;
  /** Episode number in the main story; side stories (外伝) have none. */
  episode?: number;
  /** Short flavor line shown in the dock tooltip. */
  hint: string;
}

/** `building` = in development / pre-launch; `classified` = confidential client work. */
export type ProjectStatus = "deployed" | "building" | "classified" | "archived";

export interface ProjectLinks {
  repo?: string;
  live?: string;
}

/** One step of the approach, in full — the "Action" of the case file. */
export interface CaseFileTechnique {
  title: string;
  body: string;
  points?: string[];
  /** Short code or query excerpt, shown in a terminal-style block. */
  snippet?: string;
}

/** A result tile. `value` is shown as-is unless `countTo` animates it. */
export interface CaseFileResult {
  value: string;
  countTo?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  /** Where the number comes from. Not displayed; kept so every claim stays traceable. */
  source: string;
}

/** The expanded dossier behind a mission card. */
export interface CaseFile {
  /** What the product is, who it serves, and why the work was hard. */
  brief: string[];
  techniques: CaseFileTechnique[];
  results: CaseFileResult[];
  /** Outcomes that are real but have no single number. */
  outcomes?: string[];
  /** Stack grouped by layer, e.g. { Backend: ["NestJS", …] }. */
  arsenal: Record<string, string[]>;
  squad: {
    role: string;
    team: string;
    contribution?: string;
    dates: string;
  };
  /** Design decisions, trade-offs and what's next. */
  fieldNotes: string[];
}

export interface Project {
  slug: string;
  title: string;
  rank: MissionRank;
  /** Project context and challenge, in a sentence or two. */
  briefing: string;
  /** Contribution highlights — up to three, high-level. */
  report: string[];
  stack: string[];
  role: string;
  client: string;
  period: string;
  /** The outcome — the "bounty" on the mission board. */
  bounty: string;
  status: ProjectStatus;
  links?: ProjectLinks;
  caseFile?: CaseFile;
}

/**
 * What a mission card needs on the client: everything but the case-file text,
 * which would otherwise ship in the board's JavaScript bundle.
 */
export type MissionSummary = Omit<Project, "caseFile"> & { hasCaseFile: boolean };

/** Personal and early work, shown compactly on the training-grounds shelf. */
export interface SideProject {
  slug: string;
  title: string;
  year: string;
  blurb: string;
  stack: string[];
  links?: ProjectLinks;
}

export interface TimelineEpisode {
  episode: number;
  arc: string;
  title: string;
  org: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  /** Marks the currently-airing arc. */
  current?: boolean;
}

/** A product inside a résumé role; `slug` links it to its case file. */
export interface ResumeProject {
  name: string;
  slug?: string;
  blurb: string;
  bullets: string[];
}

export interface ResumeRole {
  title: string;
  company: string;
  /** Contract, Freelance… */
  terms?: string;
  dates: string;
  location: string;
  intro?: string;
  projects?: ResumeProject[];
  bullets?: string[];
}

export interface Resume {
  headline: string;
  availability: string;
  summary: string;
  roles: ResumeRole[];
  projects: (ResumeProject & { dates: string })[];
  skills: { label: string; items: string }[];
  education: { degree: string; school: string; dates: string };
}

/**
 * Something a character says. `canon` lines are what the character actually
 * says in the series (with where); `quip` lines are ours, written in their
 * voice, and are always presented as such.
 */
export type CharacterLine =
  | { kind: "canon"; text: string; source: string }
  | { kind: "quip"; text: string };

export interface CreedQuote {
  value: string;
  character: string;
  anime: string;
  line: Extract<CharacterLine, { kind: "canon" }>;
}

export interface SkillArchetype {
  id: string;
  /** The anime character this discipline channels. */
  character: string;
  anime: string;
  /** The named "jutsu" — what the discipline is called in-universe. */
  jutsu: string;
  discipline: string;
  skills: string[];
  /** Slugs of the missions this discipline was deployed on — the meter counts them. */
  evidence: string[];
  /** Why this character maps to this discipline. */
  rationale: string;
  line: CharacterLine;
  accent: "crimson" | "cyan" | "ember" | "gold";
}

export interface Interest {
  id: "anime" | "music" | "basketball" | "cybersecurity";
  title: string;
  kanji: string;
  tagline: string;
  body: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

/* ------------------------------------------------------------ blog */

/** Shadow Wisdom post kinds: long deep dives, short TILs, measured logs. */
export type PostType = "intel-report" | "field-note" | "engineering-log";

/** What a post declares in its `export const post = { … }` block, validated. */
export interface PostFrontmatter {
  title: string;
  summary: string;
  type: PostType;
  /** YYYY-MM-DD */
  published: string;
  updated?: string;
  tags: string[];
  /** Engineering-log ids (E-046…) this post writes up; case files link to it. */
  logIds: string[];
  /** Optional one-line epigraph in Shadow's voice, shown above the post. */
  epigraph?: string;
  /** Opt in to the violet "atomic" treatment (see ATOMIC_MODE). */
  atomic: boolean;
  draft: boolean;
  /** Pin a specific Iroh sign-off by index; otherwise one is picked by slug. */
  iroh?: number;
}

/** Everything about a post except its body — safe to hand to client components. */
export interface PostSummary extends PostFrontmatter {
  slug: string;
  words: number;
  readingMinutes: number;
}

/* ------------------------------------------------------ command palette */

/** A navigable entry in the ⌘K palette. Titles and links only — no content. */
export interface PaletteEntry {
  group: "Pages" | "Projects" | "Posts";
  label: string;
  /** Short secondary text: a rank, a post type, a page's flavor line. */
  hint?: string;
  href: string;
}

/** Global content types for the portfolio. */

export type Theme = "light" | "dark";

export type MissionRank = "S" | "A" | "B";

export interface NavItem {
  label: string;
  href: string;
  /** Icon key resolved by the DockNav icon map. */
  icon: "torii" | "scroll" | "shuriken" | "missions" | "summon";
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
  quote: string;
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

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

export interface Project {
  slug: string;
  title: string;
  rank: MissionRank;
  /** One-line mission briefing. */
  briefing: string;
  /** Fuller description bullets, straight from the field report. */
  report: string[];
  stack: string[];
  role: string;
  client: string;
  period: string;
  /** The measurable impact — the "bounty" on the mission board. */
  bounty: string;
  status: "deployed" | "classified" | "archived";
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
  /** 0–100 mastery; rendered as a Mob-style percentage counter. */
  mastery: number;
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

import type { NavItem, SocialLink } from "@/types";

export const site = {
  name: "Obito",
  fullName: "Oluwatobi Abayomi",
  role: "Frontend / Fullstack Engineer",
  location: "Lagos, Nigeria",
  email: "dannyobito05@gmail.com",
  /** Short hero sub-line; `description` stays the longer meta description. */
  tagline: "Access control, money movement and interfaces that feel alive. Lagos · working worldwide.",
  description:
    "Frontend and fullstack engineer with 3+ years shipping fintech and national government platforms, multi-tenant SaaS, data-heavy dashboards and enterprise admin systems with React, TypeScript, Next.js and NestJS.",
  url: "https://dev.dannyobito.com",
  /** One availability line, shared by the footer and the Wanted poster. */
  availability: "open to new missions",
} as const;

/** Dock and footer order. The blog is a side story (外伝), so it has no episode number. */
export const navItems: NavItem[] = [
  { label: "Home", href: "/", icon: "torii", hint: "The Awakening", kanji: "覚醒", episode: 1 },
  { label: "About", href: "/about", icon: "scroll", hint: "Origin Story", kanji: "起源", episode: 2 },
  { label: "Skills", href: "/skills", icon: "shuriken", hint: "The Arsenal", kanji: "術", episode: 3 },
  { label: "Projects", href: "/projects", icon: "missions", hint: "Mission Board", kanji: "任務", episode: 4 },
  { label: "Blog", href: "/blog", icon: "shadow", hint: "Shadow Wisdom", kanji: "外伝" },
  { label: "Contact", href: "/contact", icon: "summon", hint: "Send a Summon", kanji: "召喚", episode: 5 },
];

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/dannyobito", handle: "dannyobito" },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/oluwatobi-abayomi/",
    handle: "oluwatobi-abayomi",
  },
  { label: "Email", href: "mailto:dannyobito05@gmail.com", handle: "dannyobito05@gmail.com" },
];

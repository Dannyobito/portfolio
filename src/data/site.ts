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
} as const;

export const navItems: NavItem[] = [
  { label: "Home", href: "/", icon: "torii", hint: "The Awakening" },
  { label: "About", href: "/about", icon: "scroll", hint: "Origin Story" },
  { label: "Skills", href: "/skills", icon: "shuriken", hint: "The Arsenal" },
  { label: "Projects", href: "/projects", icon: "missions", hint: "Mission Board" },
  { label: "Contact", href: "/contact", icon: "summon", hint: "Send a Summon" },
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

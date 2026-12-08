import type { MissionSummary, Project } from "@/types";
import { caseFiles } from "./case-files";

/**
 * The mission board. Array order is board order; the first four S-rank
 * missions are featured on the home page. Cards stay short — depth lives in
 * the case file attached by slug.
 */
const board: Omit<Project, "caseFile">[] = [
  // ─── S-rank ───────────────────────────────────────────────────────────────
  {
    slug: "tessraos",
    title: "TessraOS",
    rank: "S",
    briefing:
      "An event-operations platform — event pages, ticketing, team roles and on-site check-in — built for organizers whose attendees are on unreliable mobile networks.",
    report: [
      "Designed ticketing so seats can't be oversold or double-held, even under retries",
      "Built offline check-in that keeps scanning without ever admitting on a guess",
      "Two-step sign-in, role-scoped teams and hardened uploads from day one",
    ],
    stack: ["Next.js 16", "NestJS", "PostgreSQL", "Redis", "BullMQ", "Playwright"],
    role: "Founder-engineer (solo)",
    client: "My product",
    period: "2026 — present",
    bounty: "50 concurrent buyers, 10 seats — exactly 10 holds, none oversold",
    status: "building",
  },
  {
    slug: "project-nexus",
    title: "Project Nexus",
    rank: "S",
    briefing:
      "A multi-tenant operations platform for a real-estate group — staff, clients, property allocations and a payments ledger across departments and sister companies.",
    report: [
      "Sole backend engineer: designed the data model, access control and analytics layer",
      "Role- and department-scoped access enforced at the API, plus group-wide chairman views",
      "Led two frontend engineers on the contracts, reviews and release discipline",
    ],
    stack: ["NestJS", "TypeORM", "MySQL", "Next.js", "React Query"],
    role: "Sole Backend Engineer · Frontend Lead",
    client: "Makkan Innovation",
    period: "2026 — present",
    bounty: "Analytics p50 749 → 179 ms at 50k ledger rows",
    status: "deployed",
  },
  {
    slug: "ai-sales-manager",
    title: "AI Sales Manager",
    rank: "S",
    briefing:
      "A WhatsApp assistant inside Nexus that qualifies property leads around the clock and hands the hot ones to sales staff.",
    report: [
      "Architected it so the model only interprets — code owns the flow, the money and the data",
      "Customer identity data is out of the bot's reach at the database level, not by policy",
      "Backed by 500+ unit tests across conversation, scoring, parsing and webhooks",
    ],
    stack: ["NestJS", "OpenAI API", "BullMQ", "Redis", "Twilio", "MySQL"],
    role: "Backend Engineer · System Design",
    client: "Makkan Innovation · Project Nexus",
    period: "2026",
    bounty: "~3 s replies for about $7.50 a month at 200 leads a day",
    status: "building",
  },
  {
    slug: "acantpay",
    title: "AcantPay",
    rank: "S",
    briefing:
      "The backend of a crypto/fiat wallet and virtual-card app, where a wrong number moves real money and can't be taken back.",
    report: [
      "Owned the money paths: conversions, withdrawals and settlement, all ledger-safe",
      "Found and closed an account-takeover path before launch",
      "Step-up auth, idempotent writes and verified provider webhooks across the stack",
    ],
    stack: ["NestJS", "Prisma", "PostgreSQL", "Redis", "BullMQ", "TOTP"],
    role: "Backend Engineer",
    client: "Makkan Innovation · AcantPay",
    period: "2026 — present",
    bounty: "Caught a 1 BTC = 1 ETH settlement bug before launch",
    status: "classified",
  },
  {
    slug: "mypraxishub",
    title: "MyPraxisHub",
    rank: "S",
    briefing:
      "An enterprise compliance and programme-management platform with three modules and a dozen role types, where slow pages were blocking adoption.",
    report: [
      "Solo frontend lead: built the app and its permission-composed access model",
      "Took slow pages apart — per-request auth caching, deferred loading, capped fan-out",
      "Wrote the backend aggregate endpoints the UI was missing, then rewired onto them",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Auth.js", "NestJS", "Prisma"],
    role: "Solo Frontend Lead (freelance)",
    client: "Uleo Labs",
    period: "2026",
    bounty: "Page loads from 5–14 s to under 1 s",
    status: "deployed",
  },
  {
    slug: "fleet-management-saas",
    title: "Fleet Management SaaS",
    rank: "S",
    briefing:
      "A fleet-operations platform for organizations running vehicle pools — requests, trips, maintenance and multi-level approvals.",
    report: [
      "Full-stack engineer and delivery lead across client, API and auth",
      "Made approvals race-safe and hardened file uploads against tampering",
      "Unified Microsoft and local sign-in under one role-scoped session model",
    ],
    stack: ["React", "TanStack Query", "Express", "TypeORM", "MSSQL", "Azure AD"],
    role: "Full-Stack Engineer · Delivery Lead",
    client: "Teksphere Global Services",
    period: "2025 — 2026",
    bounty: "No more double-approved trips",
    status: "deployed",
  },

  // ─── A-rank ───────────────────────────────────────────────────────────────
  {
    slug: "jrb-admin-portal",
    title: "JRB Admin Portal",
    rank: "A",
    briefing:
      "The Joint Revenue Board's back office for taxpayer records, Tax IDs and certificates across corporate, government and cooperative taxpayers.",
    report: [
      "Bootstrapped the app and set its data-layer architecture",
      "Built the registration, retrieval and certificate flows for all three taxpayer types",
      "Made session refresh invisible to staff working through long queues",
    ],
    stack: ["React 19", "TanStack Query", "TanStack Table", "TypeScript", "Recharts"],
    role: "Frontend Engineer",
    client: "Teksphere · Joint Revenue Board",
    period: "2026",
    bounty: "One admin app for three taxpayer types",
    status: "deployed",
  },
  {
    slug: "tin-verification-portal",
    title: "TIN Verification Portal",
    rank: "A",
    briefing:
      "A national portal where citizens and businesses retrieve their Tax Identification Number — built for heavy public traffic, slow networks and first-time users.",
    report: [
      "Sole author of the frontend, from first commit to production",
      "Refactored the retrieval flow for speed and reliability under load",
      "Designed the UX for the widest possible audience and device range",
    ],
    stack: ["React", "TypeScript", "TanStack Query"],
    role: "Frontend Engineer (sole author)",
    client: "Teksphere · Nigeria Revenue Service",
    period: "2025 — 2026",
    bounty: "Thousands of citizens retrieve their TIN through it",
    status: "deployed",
  },
  {
    slug: "nrs-admin-portal",
    title: "NRS Taxpayer Admin Portal",
    rank: "A",
    briefing:
      "The Nigeria Revenue Service's enterprise admin portal for taxpayer management, with Microsoft sign-in and integrated assistants.",
    report: [
      "Led a five-developer team: reviews, architecture calls and integration",
      "Implemented Microsoft (MSAL / Entra) authentication and chatbot services",
      "Built role-based dashboards, analytics and Excel / PDF exports",
    ],
    stack: ["React", "TypeScript", "MSAL", "Entra ID", "Recharts"],
    role: "Team Lead · Frontend",
    client: "Teksphere · Nigeria Revenue Service",
    period: "2025 — 2026",
    bounty: "Five-developer squad shipped on schedule",
    status: "deployed",
  },
  {
    slug: "confris",
    title: "Confris",
    rank: "A",
    briefing:
      "A multi-tenant platform that runs academic conferences — calls for papers, peer review and payments — each conference on its own subdomain.",
    report: [
      "Owned the author experience: submission and resubmission flows per conference rules",
      "Built a reusable document uploader that previews PDFs and Word files off the main thread",
      "Shaped the feature-scoped service and query-hook layer the dashboards build on",
    ],
    stack: ["Next.js", "TypeScript", "TanStack Query", "TanStack Table", "pdf.js"],
    role: "Frontend Engineer",
    client: "Intenttech",
    period: "2025",
    bounty: "Manuscript previews with zero main-thread blocking on mid-range phones",
    status: "deployed",
  },
  {
    slug: "otwiseai",
    title: "OTwiseAI",
    rank: "A",
    briefing:
      "A home-adaptation assessment platform used by UK local authorities to triage residents and route them to the right specialist.",
    report: [
      "Top committer on the team; built the configurable triage system end to end",
      "Four role dashboards on one consistent feature-module pattern",
      "Role-gated specialist assignment and shared detail-page components",
    ],
    stack: ["React", "TypeScript", "TanStack Query", "TanStack Table", "Redux Toolkit"],
    role: "Frontend Engineer",
    client: "Intenttech",
    period: "2025",
    bounty: "Councils edit triage questionnaires without a developer",
    status: "deployed",
  },
  {
    slug: "marketing-analytics-suite",
    title: "Marketing Analytics Suite",
    rank: "A",
    briefing:
      "An analytics suite that turns email-campaign and SEO data into decisions for marketing teams — designed in Figma with charts no library ships.",
    report: [
      "Built the Email and SEO dashboards end to end, faithful down to every interaction state",
      "Wrote a custom chart library: TopoJSON world map, engagement heatmap, paged trends",
      "Typed design tokens and a strict presentational → data-bound → page layering",
    ],
    stack: ["React", "TypeScript", "Refine", "d3-geo", "TopoJSON", "Recharts"],
    role: "Frontend Engineer (freelance)",
    client: "Geniex",
    period: "2025 — 2026",
    bounty: "A custom chart library behind two Figma-faithful dashboards",
    status: "deployed",
  },
  {
    slug: "obito-portfolio",
    title: "<Obito/> — this site",
    rank: "A",
    briefing:
      "This portfolio, told as a five-chapter anime season — a showcase of motion, canvas and interaction work that still respects reduced motion and no-JS readers.",
    report: [
      "Canvas Sharingan engine and a procedurally animated, glyph-by-glyph wordmark",
      "Scroll-scrubbed chapters, a bamboo-gate preloader and a ninja that is a real scrollbar",
      "Case files that expand out of their dossier with a view-transition morph",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "GSAP", "Canvas", "Tailwind v4"],
    role: "Designer & engineer (solo)",
    client: "Personal",
    period: "2026",
    bounty: "Lighthouse 100 for accessibility, best practices and SEO",
    status: "deployed",
    links: { live: "https://dev.dannyobito.com" },
  },
  {
    slug: "real-estate-marketplace",
    title: "Real-Estate Marketplace MVP",
    rank: "A",
    briefing:
      "A property marketplace and its admin dashboard, delivered from zero to MVP by a four-developer team.",
    report: [
      "Led the four-developer frontend team and set the Git and review workflow",
      "Designed the client/server state architecture and protected-route layer",
      "Built the companion admin dashboard in under two weeks",
    ],
    stack: ["React", "TypeScript", "Redux Toolkit", "Tailwind"],
    role: "Frontend Team Lead (contract)",
    client: "Makkan Innovation",
    period: "2024",
    bounty: "Top committer — reviewed and merged 62 of 119 PRs",
    status: "archived",
  },

  // ─── B-rank ───────────────────────────────────────────────────────────────
  {
    slug: "jrb-certificate-portal",
    title: "JRB Tax Certificate Portal",
    rank: "B",
    briefing:
      "A public self-service portal where taxpayers retrieve their tax certificates without visiting an office.",
    report: [
      "Built the lookup by NIN, Tax ID or company number with Google reCAPTCHA",
      "Company-registration date validation and complete-registration flows",
      "In-app PDF certificate preview with separate view and download states",
    ],
    stack: ["React 19", "TanStack Query", "TypeScript", "reCAPTCHA"],
    role: "Frontend Engineer",
    client: "Teksphere · Joint Revenue Board",
    period: "2026",
    bounty: "Certificates retrieved online, no office visit",
    status: "deployed",
  },
  {
    slug: "election-admin-console",
    title: "Election Monitoring Console",
    rank: "B",
    briefing:
      "An election-monitoring system — live results, result-sheet verification and geotagged incidents — that needed a back office to run it.",
    report: [
      "Built the 21-page admin console: elections, candidates, agents, polling units, wards",
      "Bulk imports, an audit log and an admin-controlled MFA enrollment policy",
      "The foundation the team wired to the live API",
    ],
    stack: ["React", "TypeScript", "TanStack Query", "TanStack Table"],
    role: "Frontend Engineer",
    client: "Teksphere Global Services",
    period: "2026",
    bounty: "A full back office, delivered as one foundation",
    status: "deployed",
  },
  {
    slug: "fishdey-marketplace",
    title: "FishDey Marketplace",
    rank: "B",
    briefing:
      "An aquaculture marketplace connecting fish farmers and buyers — from fingerlings to 50 kg feed bags.",
    report: [
      "Built weight-tiered delivery pricing across six product types",
      "Recurring orders end to end, plus orders, reviews and notifications",
      "Session-expiry handling and responsive passes across ~20 screens",
    ],
    stack: ["React", "Zustand", "Tailwind", "REST"],
    role: "Frontend Developer (freelance)",
    client: "Pysis Technologies",
    period: "2024",
    bounty: "Weight-accurate delivery fees at checkout",
    status: "archived",
  },
  {
    slug: "whisper-support-chat",
    title: "Whisper",
    rank: "B",
    briefing:
      "An anonymous support chat connecting university students with welfare volunteers.",
    report: [
      "Designed the day-grouped message rendering: a single O(n) pass into date buckets",
      "Built the chat, input and header components and the mobile layout",
      "Led student developers with structure and reviews",
    ],
    stack: ["React", "Vite", "Tailwind"],
    role: "Frontend Developer (volunteer)",
    client: "CISSA & NACOSS, UNILORIN",
    period: "2023 — 2024",
    bounty: "A safer place for students to talk",
    status: "archived",
  },
  {
    slug: "shippex-tracking",
    title: "Shippex Tracking",
    rank: "B",
    briefing:
      "A shipment-tracking app built from a design brief against an unfamiliar Frappe API, under a three-day deadline.",
    report: [
      "Typed React app with proxied auth and cookie-guarded routes",
      "Every empty, error and offline state designed and built",
      "Later refactored onto a mock service so it runs anywhere",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind"],
    role: "Frontend Engineer (assessment)",
    client: "Divic",
    period: "2024",
    bounty: "Design to working product in three days",
    status: "archived",
  },
];

export const projects: Project[] = board.map((p) => ({ ...p, caseFile: caseFiles[p.slug] }));

/** The top of the S-rank board, shown on the home page. */
export const featuredProjects = projects.filter((p) => p.rank === "S").slice(0, 4);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Card-only view of a mission, safe to hand to client components. */
export function toMissionSummary({ caseFile, ...mission }: Project): MissionSummary {
  return { ...mission, hasCaseFile: Boolean(caseFile) };
}

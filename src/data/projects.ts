import type { Project } from "@/types";

/** The mission board — every entry is a real engagement from the field. Array order is board order. */
export const projects: Project[] = [
  {
    slug: "project-nexus",
    title: "Project Nexus",
    rank: "S",
    briefing:
      "A multi-tenant real-estate CRM and operations platform — staff, clients, property allocations, a payments ledger and analytics — with me as the sole backend engineer.",
    report: [
      "Sole owner of the NestJS + TypeORM + MySQL API: 16 modules, 31 entities, payments ledger to analytics.",
      "Five-tier + Chairman RBAC scoped at the API, so cross-book access is impossible, not hidden.",
      "Analytics p50 749 → 179 ms at 50k rows via SQL aggregates; led two frontend engineers.",
    ],
    stack: ["NestJS", "TypeORM", "MySQL", "React", "Next.js"],
    role: "Sole Backend Engineer · Frontend Lead",
    client: "Makkan Innovation",
    period: "2026 — present",
    bounty: "~75% lower p50 latency on aggregate endpoints",
    status: "deployed",
  },
  {
    slug: "ai-sales-manager",
    title: "AI Sales Manager",
    rank: "S",
    briefing:
      "A WhatsApp lead-qualification bot that reads intent, qualifies leads and escalates hot ones to staff — where code owns the conversation and the model does two bounded jobs.",
    report: [
      "Code owns the conversation; the model does exactly two bounded jobs.",
      "The model read ₦20m as ₦20 in benchmarks, so money is parsed in tested code instead.",
      "Column-level grants on a sanitised snapshot: KYC data is absent, not filtered. 506 unit + 98 e2e tests.",
    ],
    stack: ["NestJS", "OpenAI API", "BullMQ", "Redis", "Twilio", "MySQL"],
    role: "Backend Engineer",
    client: "Makkan Innovation · Project Nexus",
    period: "2026",
    bounty: "₦20m never gets read as ₦20 again",
    status: "deployed",
  },
  {
    slug: "acantpay",
    title: "AcantPay Wallet Backend",
    rank: "S",
    briefing:
      "The backend for a crypto/fiat wallet and virtual-card app — conversions, withdrawals and settlement, where a wrong number is unrecoverable.",
    report: [
      "Found and closed an account-takeover hole that let anyone overwrite a user's login passcode.",
      "Caught crypto-to-crypto quotes silently priced 1:1; the fallback now throws instead of guessing.",
      "Built Redis-locked pricing, an atomic two-leg ledger, Bitnob withdrawals and PIN + TOTP step-up.",
    ],
    stack: ["Redis", "Bitnob", "Webhooks", "TOTP"],
    role: "Sole Backend Engineer",
    client: "Makkan Innovation · AcantPay",
    period: "2026 — present",
    bounty: "1 BTC no longer equals 1 ETH",
    status: "classified",
  },
  {
    slug: "mypraxishub",
    title: "MyPraxisHub",
    rank: "S",
    briefing:
      "An enterprise compliance and programme platform across three modules (CAR-M, P3M, IIM) — built as solo frontend lead on Next.js 16 and React 19.",
    report: [
      "Next.js 16 / React 19 frontend with Auth.js and Server Components, built solo.",
      "Permission-composed RBAC for 13 role types across every module.",
      "Page loads 5–14 s → under 1 s via request-scoped caching, deferred loaders and new aggregate endpoints.",
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Auth.js"],
    role: "Solo Frontend Lead (freelance)",
    client: "Uleo Labs",
    period: "2026",
    bounty: "Page loads from 14 s to under 1 s",
    status: "deployed",
  },
  {
    slug: "fleet-management-platform",
    title: "JTB Fleet Management",
    rank: "S",
    briefing:
      "A full vehicle-operations platform for the Joint Tax Board: fleet records, trips, maintenance and reporting — built full-stack and delivered as lead.",
    report: [
      "Built the React + Azure AD client, Express/TypeORM/MSSQL API and identity service.",
      "Designed role-scoped approvals and scope-checked vehicle access.",
      "Hardened approval paths against races; integrated four engineers' work through review.",
    ],
    stack: ["React", "Express", "TypeORM", "MSSQL", "Azure AD", "Docker"],
    role: "Full-Stack Engineer · Delivery Lead",
    client: "Teksphere · Joint Tax Board",
    period: "2025 — 2026",
    bounty: "One platform running an entire fleet's operations",
    status: "deployed",
  },
  {
    slug: "tin-verification-portal",
    title: "TIN Verification Portal",
    rank: "S",
    briefing:
      "A national tax identification portal serving thousands of Nigerians — refactored for speed, UX and high-load reliability.",
    report: [
      "Owned the frontend architecture and translated government requirements into buildable specs.",
      "Refactored the retrieval flow for performance and reliability under heavy public traffic.",
      "Hardened UX for the widest possible audience — slow networks, old devices, first-time users.",
    ],
    stack: ["React", "TypeScript", "Node.js"],
    role: "Frontend / Fullstack Engineer",
    client: "Teksphere · Government of Nigeria",
    period: "2025 — 2026",
    bounty: "Thousands of citizens retrieve their TIN through it",
    status: "deployed",
  },
  {
    slug: "taxpayer-admin-portal",
    title: "Taxpayer Management Admin Portal",
    rank: "A",
    briefing:
      "An enterprise admin portal for taxpayer management with Microsoft-grade auth and integrated chatbots — delivered while leading a five-dev squad.",
    report: [
      "Led a 5-developer team through reviews, architecture calls and integration.",
      "MSAL / Entra auth with Microsoft-based chatbot services.",
      "Role-based dashboards, Recharts analytics, Excel and PDF export.",
    ],
    stack: ["React", "TypeScript", "MSAL", "Entra ID", "Recharts"],
    role: "Team Lead · Frontend",
    client: "Teksphere · Nigeria Revenue Service",
    period: "2025 — 2026",
    bounty: "5-dev squad shipped on schedule",
    status: "deployed",
  },
  {
    slug: "marketing-analytics-suite",
    title: "Marketing Analytics Suite",
    rank: "A",
    briefing:
      "Two dashboards of a marketing analytics suite — email and SEO — built end to end: 11 pages, ~160 components and 35 visualisations.",
    report: [
      "Four-layer component architecture: primitives → presentational → data-bound → pages.",
      "Heatmap and choropleth world map built from d3-geo where the chart library had none.",
      "Typed design tokens so pages can't drift from the design system.",
    ],
    stack: ["React", "TypeScript", "Refine", "D3", "Recharts", "Radix"],
    role: "Frontend Engineer (freelance)",
    client: "Geniex",
    period: "2025 — 2026",
    bounty: "35 visualisations on one component system",
    status: "deployed",
  },
  {
    slug: "real-estate-marketplace",
    title: "Real-Estate Marketplace MVP",
    rank: "A",
    briefing:
      "A property marketplace and admin dashboard, delivered by a four-dev team under standardized Git discipline.",
    report: [
      "Led a 4-developer frontend team from zero to MVP.",
      "Introduced standardized Git workflows and review practice — merge conflicts down 70%.",
      "Designed the client/server state architecture and resolved major performance issues.",
    ],
    stack: ["React", "TypeScript", "React Query"],
    role: "Frontend Team Lead (contract)",
    client: "Makkan Innovation",
    period: "2024",
    bounty: "Merge conflicts cut by 70%",
    status: "archived",
  },
  {
    slug: "confris",
    title: "Confris Conference Platform",
    rank: "B",
    briefing:
      "A multi-tenant conference platform where each conference runs on its own subdomain — I built the paper submission and review workflow.",
    report: [
      "Built the submission-and-review workflow end to end, from payloads to detail pages.",
      "Reviewer checklists and conference-code resolution across author, editor and owner views.",
    ],
    stack: ["Next.js", "TypeScript", "TanStack Query"],
    role: "Frontend Developer",
    client: "Intenttech",
    period: "2025",
    bounty: "Papers go from draft to reviewed in one flow",
    status: "deployed",
  },
  {
    slug: "otwiseai",
    title: "OTwiseAI",
    rank: "B",
    briefing:
      "A home-adaptation assessment platform for UK local authorities, shipped with a seven-engineer team.",
    report: [
      "Shipped triage assessment and specialist assign/reassign, design to API to state.",
      "Client and staff management, bulk upload, and call-handler dashboards.",
    ],
    stack: ["React", "TypeScript", "TanStack Query", "Azure DevOps"],
    role: "Frontend Developer",
    client: "Intenttech",
    period: "2025",
    bounty: "Triage to specialist, one workflow end to end",
    status: "deployed",
  },
  {
    slug: "fishdey-marketplace",
    title: "FishDey Marketplace",
    rank: "B",
    briefing:
      "A seafood marketplace MVP — rapid onboarding into an existing codebase, Figma-to-feature delivery at pace.",
    report: [
      "Onboarded fast into an unfamiliar codebase and started shipping within days.",
      "Built out Figma designs and key features including REST API integrations.",
      "Introduced Zustand state management to keep the client predictable.",
    ],
    stack: ["React", "Zustand", "REST"],
    role: "Frontend Developer (freelance)",
    client: "Pysis Technologies",
    period: "2024",
    bounty: "Accelerated MVP feature delivery",
    status: "archived",
  },
  {
    slug: "whisper-mental-health",
    title: "Whisper — Mental-Health Chat",
    rank: "B",
    briefing:
      "A mental-health chat app for students — responsive UI, API integration, built as a volunteer for university bodies.",
    report: [
      "Built the responsive UI and handled API integration and interface logic.",
      "Led student dev teams with enforced structure and reviews — code size down 20%.",
    ],
    stack: ["React", "REST"],
    role: "Frontend Developer (volunteer)",
    client: "CISSA & NACOSS, UNILORIN",
    period: "2023",
    bounty: "A safer place for students to talk",
    status: "archived",
  },
];

/** The top of the S-rank board, shown on the home page. */
export const featuredProjects = projects.filter((p) => p.rank === "S").slice(0, 4);

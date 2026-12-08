import type { Resume } from "@/types";

/** The PDF behind the résumé page's download button (exported from FlowCV). */
export const resumePdf = {
  href: "/resume.pdf",
  downloadAs: "Oluwatobi_Abayomi_Resume.pdf",
};

/** The résumé, as rendered on /resume. Keep it in step with the PDF. */
export const resume: Resume = {
  headline: "Frontend Engineer | Fullstack Engineer | NestJS, React, TypeScript",
  availability: "Lagos, Nigeria · Open to remote (UTC+1)",
  summary:
    "Full-stack engineer and technical lead with 3+ years building fintech, multi-tenant SaaS and national government platforms with React, Next.js, TypeScript and NestJS. I work where being wrong is expensive — access control, money movement, and the boundary between deterministic code and model output. Recent work: cut enterprise page loads from 5–14 s to under one second, reduced ledger-analytics latency by ~75%, and closed an account-takeover vulnerability before a wallet launched. Comfortable owning architecture end to end and leading teams of two to five engineers.",

  roles: [
    {
      title: "Full-Stack Engineer & Frontend Team Lead",
      company: "Makkan Innovation",
      terms: "Contract",
      dates: "Jul 2026 – Present",
      location: "Remote",
      projects: [
        {
          name: "Project Nexus",
          slug: "project-nexus",
          blurb: "Multi-tenant real-estate CRM and operations platform for a group of property companies.",
          bullets: [
            "Sole backend engineer on a NestJS, TypeORM and MySQL API covering staff, clients, property allocations, a payments ledger, analytics and search; designed the data model from the ground up, including three-level tenancy, integer money and an append-only audit trail.",
            "Designed role- and department-scoped access control enforced at the API, so cross-department data is unreachable rather than hidden in the UI.",
            "Cut analytics and dashboard p50 latency by ~75% at 50,000 ledger rows (749 → 179 ms and 632 → 190 ms) by moving in-memory rollups into SQL aggregates, with a committed benchmark harness.",
            "Architected an AI WhatsApp lead-qualification assistant (OpenAI, BullMQ, Redis, Twilio) where code owns the conversation and the model only interprets; parsed money deterministically after benchmarking showed the model reading a ₦20m budget as ₦20, and isolated customer identity data behind database-level column grants.",
            "Backed the platform with 506 unit tests and 56 end-to-end API tests across 16 suites covering tenant provisioning, the ledger approval matrix, allocations and property approvals.",
            "Led two frontend engineers on FE↔API contracts, code review and releases, and built the chairman multi-company feature — sub-company creation, director invites and tenant switching — across API and UI in two days.",
          ],
        },
        {
          name: "AcantPay",
          slug: "acantpay",
          blurb: "Crypto/fiat wallet and virtual-card backend (pre-launch).",
          bullets: [
            "Found and closed an account-takeover vulnerability that let anyone overwrite a verified user's login passcode, then hardened login with lockout and admin routes with proper authorization.",
            "Caught a settlement bug that priced crypto-to-crypto conversions at 1:1 (1 BTC = 1 ETH) before launch; restricted quotes to valid pairs and made the fallback refuse rather than guess.",
            "Built the conversion and withdrawal engine — Redis-locked spread pricing, atomic two-leg ledger execution, reserve-then-dispatch crypto withdrawals and verified webhook settlement — with PIN + TOTP step-up auth.",
          ],
        },
      ],
    },
    {
      title: "Frontend Developer",
      company: "Uleo Labs",
      terms: "Freelance",
      dates: "May 2026 – Jul 2026",
      location: "Remote",
      projects: [
        {
          name: "MyPraxisHub",
          slug: "mypraxishub",
          blurb: "Enterprise compliance and programme-management platform (CAR-M, P3M, IIM).",
          bullets: [
            "Built the Next.js 16, React 19 and TypeScript frontend as solo frontend lead — over 100 pages with Auth.js, Server Components and CI running lint, Vitest and Playwright.",
            "Implemented permission-composed access control for 13 role types, so dashboards, module gateways and every gated action read from one set of module:resource:action permissions.",
            "Cut hot-path page loads from 5–14 s to under one second with request-scoped auth and access caching, deferred loaders and capped fan-out, then wrote nine backend aggregate endpoints and rewired the frontend onto them.",
          ],
        },
      ],
    },
    {
      title: "Frontend / Fullstack Engineer",
      company: "Teksphere Global Services",
      dates: "Mar 2025 – Jul 2026",
      location: "Lagos, Nigeria",
      intro: "Government platforms for tax and taxpayer management, and the SaaS products alongside them.",
      projects: [
        {
          name: "Fleet Management SaaS",
          slug: "fleet-management-saas",
          blurb: "Fleet operations with multi-level approvals (React, Azure AD, Express, TypeORM, MSSQL).",
          bullets: [
            "Built the platform full-stack and led its delivery; made multi-level approvals race-safe so concurrent approvers get a conflict instead of a double approval.",
            "Closed a path-traversal and file-type-spoofing hole in the upload service, with regression tests, and unified Microsoft and local sign-in under one role-scoped session model.",
          ],
        },
        {
          name: "NRS Taxpayer Admin Portal",
          slug: "nrs-admin-portal",
          blurb: "Taxpayer-management admin portal for the national revenue service.",
          bullets: [
            "Led a five-developer team delivering the portal — MSAL/Entra authentication, Microsoft chatbot integration, role dashboards and exports — owning reviews and architecture decisions.",
          ],
        },
        {
          name: "TIN Verification Portal",
          slug: "tin-verification-portal",
          blurb: "Public portal for retrieving a Tax Identification Number.",
          bullets: [
            "Designed and built the frontend end to end in under two weeks; it now helps thousands of Nigerians retrieve their Tax Identification Number (TIN).",
          ],
        },
        {
          name: "JRB Admin Portal",
          slug: "jrb-admin-portal",
          blurb: "Joint Revenue Board administration and taxpayer registration.",
          bullets: [
            "Bootstrapped the portal — data-layer architecture with TanStack Query, seamless token refresh, and registration and certificate flows for corporate, government and cooperative taxpayers — and built a 21-page election-monitoring admin console.",
          ],
        },
      ],
    },
    {
      title: "Frontend Engineer",
      company: "Geniex",
      terms: "Freelance",
      dates: "Oct 2025 – Mar 2026",
      location: "Remote (India)",
      projects: [
        {
          name: "Marketing Analytics Suite",
          slug: "marketing-analytics-suite",
          blurb: "Email and SEO analytics dashboards.",
          bullets: [
            "Built the Email and SEO dashboards end to end from Figma, faithful down to hover, focus and disabled states.",
            "Wrote a custom chart library where the charting library fell short — an interactive TopoJSON/d3-geo world map, a send-time × engagement heatmap, paged trend and bar charts — on a typed design-token system.",
            "Structured the codebase as presentational, data-bound and page layers so rendering, data and layout change independently, with responsive chart paging driven by a shared viewport provider.",
          ],
        },
      ],
    },
    {
      title: "Frontend Developer",
      company: "Intenttech",
      dates: "Jan 2025 – Mar 2025",
      location: "Harlow, Essex, England (remote)",
      projects: [
        {
          name: "Confris",
          slug: "confris",
          blurb: "Multi-tenant academic-conference platform.",
          bullets: [
            "Owned the author experience: submission and resubmission flows that follow each conference's rules, on typed TanStack Query hooks.",
            "Built a reusable document uploader that previews PDFs and Word files; running pdf.js in a Web Worker removed main-thread blocking during previews (234 ms → 0 on a throttled mid-range CPU, isolated benchmark).",
          ],
        },
        {
          name: "OTwiseAI",
          slug: "otwiseai",
          blurb: "Home-adaptation platform for UK local authorities.",
          bullets: [
            "Top committer: built the configurable triage system, specialist assignment and four role dashboards on one feature-module pattern.",
          ],
        },
      ],
    },
    {
      title: "Frontend Developer Team Lead",
      company: "Makkan Innovation",
      terms: "Contract",
      dates: "Sep 2024 – Dec 2024",
      location: "Remote",
      projects: [
        {
          name: "Real-Estate Marketplace MVP",
          slug: "real-estate-marketplace",
          blurb: "Property marketplace and its admin dashboard (React, TypeScript).",
          bullets: [
            "Led a four-developer frontend team to the MVP; standardized the Git workflow and review process, drastically reducing merge conflicts within the first two weeks, and reviewed and merged 62 of 119 pull requests.",
            "Designed the Redux Toolkit state architecture and protected-route layer, and built the companion admin dashboard in under two weeks.",
          ],
        },
      ],
    },
    {
      title: "Frontend Developer",
      company: "Pysis Technologies",
      terms: "Freelance",
      dates: "Jan 2024 – Jun 2024",
      location: "Remote",
      projects: [
        {
          name: "FishDey Marketplace",
          blurb: "Aquaculture marketplace connecting fish farmers and buyers — from fingerlings to 50 kg feed bags.",
          bullets: [
            "Joined a three-developer team on an existing React codebase and shipped within days — Figma builds, REST integrations and Zustand state across ~20 responsive screens — authoring about a quarter of the final codebase.",
            "Built the weight-tiered delivery-pricing engine across six product weight models, so checkout fees track what is actually shipped rather than a flat rate.",
            "Delivered recurring orders end to end, the orders, reviews and notifications pages, and a token-expiry interceptor that ends stale sessions cleanly instead of failing requests.",
          ],
        },
      ],
    },
    {
      title: "Volunteer Frontend Developer",
      company: "NACOSS & CISSA, University of Ilorin",
      dates: "Nov 2023 – Jan 2024",
      location: "Ilorin, Nigeria",
      projects: [
        {
          name: "Whisper",
          blurb: "Anonymous support chat connecting university students with welfare volunteers.",
          bullets: [
            "Led student developer teams with structured tasks and code reviews, cutting code size by 20%.",
            "Designed the day-grouped message rendering — a single O(n) pass into date buckets (Today, Yesterday, weekday, full date) with a separator per day.",
            "Built the chat, input and header components and the mobile layout (React, Vite, Tailwind).",
          ],
        },
      ],
    },
    {
      title: "Frontend Intern",
      company: "Teksphere Global Services",
      dates: "Jul 2023 – Dec 2023",
      location: "Lagos, Nigeria",
      bullets: [
        "Built UI components for a logistics application and supported its testing.",
        "Mentored fellow interns while still completing the internship — the start of leading teams.",
      ],
    },
  ],

  projects: [
    {
      name: "TessraOS",
      slug: "tessraos",
      dates: "Oct 2026 – Present",
      blurb: "Event-operations platform — founder, in development.",
      bullets: [
        "Building an event-operations platform solo — event pages, ticketing, team roles and offline check-in — on Next.js 16, NestJS, PostgreSQL, Redis and BullMQ.",
        "Designed ticketing so seats can't be oversold under concurrency: in a lab test, 50 concurrent buyers for 10 seats produced exactly 10 holds, and 10 identical retries produced one.",
        "Event pages load with 1.2 s LCP on emulated slow 4G with 4× CPU slowdown; ~1,300 automated tests including 22 Playwright end-to-end specs.",
      ],
    },
  ],

  skills: [
    { label: "Languages & core", items: "TypeScript, JavaScript, Python, SQL, HTML, CSS" },
    {
      label: "Frontend",
      items:
        "React, Next.js (App Router), Tailwind, TanStack Query/Table, Redux Toolkit, Zustand, React Hook Form + Zod, Recharts, d3-geo",
    },
    {
      label: "Backend",
      items: "NestJS, Node.js, Express, Prisma, TypeORM, REST API design, RBAC, multi-tenant architecture",
    },
    { label: "Data & infra", items: "PostgreSQL, MySQL, MS SQL Server, Redis, BullMQ, Docker, Turborepo" },
    {
      label: "Integrations & AI",
      items: "OpenAI API, Twilio, Bitnob, Auth.js, Azure AD (MSAL/OIDC), Resend, Cloudinary",
    },
    { label: "Testing & tooling", items: "Jest, Vitest, Playwright, Git, Azure DevOps, GitHub Actions" },
  ],

  education: {
    degree: "BSc Computer Science",
    school: "University of Ilorin",
    dates: "Oct 2019 – Oct 2024",
  },
};

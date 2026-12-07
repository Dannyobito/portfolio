import type { CaseFile } from "@/types";

export const projectNexus: CaseFile = {
  brief: [
    "Project Nexus runs the day-to-day of a real-estate group: onboarding staff, managing clients and their documents, allocating property units, and recording every payment against a ledger that management approves. A single group owns several operating companies, and each company has departments whose data must stay inside the right walls.",
    "The hard part is that almost everything is money or access. A sales associate must never see another book's clients; a payment needs the right person's approval before it counts; a chairman needs to see across every company the group owns. I was the sole backend engineer — and led the frontend team building on top of it.",
  ],
  techniques: [
    {
      title: "A data model built for money and history",
      body: "I designed the schema from the ground up — a 1,500-line specification and 31 entities — so the hard rules live in the structure, not in scattered checks.",
      points: [
        "Three-level tenancy: group → operating company → all business data; platform admins provision companies but can't read them",
        "Money stored as integer kobo, never floating point",
        "Payments ledger with typed categories, approval routing and forced-settlement records",
        "Amount paid and completion derived only from approved entries; client lifecycle, aging and credit score derived from allocations and the ledger",
        "History survives deletions: names snapshotted at write time and an append-only audit log with no foreign keys to cascade",
        "Approval queues modelled separately from notifications; staff offboarding as one transaction that reassigns clients and revokes access",
      ],
    },
    {
      title: "Access control enforced at the API",
      body: "Seven roles — five business tiers plus a group chairman and a platform admin — with department-scoped approval matrices. Out-of-scope records return 404 rather than 403, so the API doesn't even confirm they exist.",
    },
    {
      title: "Analytics that scale with the ledger",
      body: "Dashboard and analytics endpoints originally rolled up the ledger in memory. I moved the work into bounded SQL aggregates with date windows, and committed a benchmark harness that seeds 50,000 ledger rows so the result can be reproduced, not just reported.",
    },
    {
      title: "One login across a group of companies",
      body: "Group chairmen switch between the companies they own without separate accounts. I designed and shipped it across API and UI in two days: tenant switching, company creation, director invites, and navigation that only shows what the active company allows.",
    },
    {
      title: "Security and privacy plumbing",
      body: "Cookie-based JWT sessions with double-submit CSRF protection, hashed short-lived reset codes, forced password changes for new staff, and an automated retention job that scrubs offboarded staff's personal data after 30 days.",
    },
  ],
  results: [
    {
      value: "749 → 179 ms",
      label: "/analytics/summary p50 at 50k ledger rows",
      source: "Committed benchmark harness, 50,000 seeded rows",
    },
    {
      value: "632 → 190 ms",
      label: "/dashboard/overview p50 at 50k ledger rows",
      source: "Same harness and dataset",
    },
    {
      value: "162 / 181",
      label: "commits to the API — the backend is mine end to end",
      source: "Repository history",
    },
    {
      value: "560+",
      countTo: 562,
      suffix: "",
      label: "automated tests: 506 unit + 56 end-to-end API tests across 16 suites",
      source: "Test suites: tenant provisioning, ledger approval matrix, allocations, property approvals, staff, uploads, analytics",
    },
  ],
  arsenal: {
    Backend: ["NestJS 11", "TypeORM", "MySQL", "Zod", "Swagger"],
    Infra: ["Docker", "Redis", "BullMQ", "Resend", "Cloudinary"],
    Frontend: ["Next.js", "React Query", "Radix / shadcn", "PWA"],
    Quality: ["Jest", "Supertest e2e", "Benchmark harness"],
  },
  squad: {
    role: "Sole backend engineer · Frontend lead",
    team: "Backend: me. Frontend: me + two engineers",
    contribution: "API, data model, access control, analytics, AI sales assistant; FE↔API contracts and review",
    dates: "Jun 2026 — present",
  },
  fieldNotes: [
    "Derived fields are computed from approved ledger entries only, so a pending payment can never inflate a client's balance on any screen.",
    "The audit log deliberately has no foreign keys — deleting a record anywhere else must never erase the history of what happened to it.",
    "Next: per-tenant reporting exports and moving long-running recomputations onto the queue.",
  ],
};

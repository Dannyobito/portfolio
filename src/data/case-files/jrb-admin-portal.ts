import type { CaseFile } from "@/types";

export const jrbAdminPortal: CaseFile = {
  brief: [
    "The Joint Revenue Board's admin portal is where staff register taxpayers, retrieve and map Tax IDs, and issue certificates — for companies, government agencies (MDAs) and cooperatives, each with its own rules and documents.",
    "Three taxpayer types, many overlapping flows and staff working through long queues meant the portal needed a clean data layer and flows that don't lose people's work. I bootstrapped the project and built much of its core.",
  ],
  techniques: [
    {
      title: "A data layer the whole team builds on",
      body: "Services wrap the API, query hooks wrap the services, and every mutation invalidates exactly the views it affects — so screens stay consistent without manual refreshes. All modals were consolidated onto one modal component.",
      points: ["108 queries and mutations organized into feature hooks", "63 targeted cache-invalidation points"],
    },
    {
      title: "Seamless session refresh",
      body: "When a session expires mid-queue, every in-flight request would fail or trigger its own refresh. I built an interceptor that runs a single refresh, queues the other requests behind it and replays them with the new token — with a clean logout if refresh fails.",
    },
    {
      title: "Registration flows that trust the registry",
      body: "Corporate taxpayers are prefilled from their company registration, with country and state locked after prefill, incorporation dates validated, and alphanumeric registration numbers accepted across admin and public surfaces.",
    },
    {
      title: "One app instead of two",
      body: "I merged the separate Tax ID portal into the admin application, along with its link-encryption utilities, so the team ships and maintains one product.",
    },
  ],
  results: [
    {
      value: "3",
      countTo: 3,
      label: "taxpayer types — corporate, government, cooperative — served by one admin app",
      source: "Retrieval, mapping and certificate flows per type",
    },
    {
      value: "1",
      label: "token refresh per expiry, however many requests are in flight",
      source: "Single-flight refresh interceptor",
    },
    {
      value: "111",
      countTo: 111,
      label: "commits, including the project's foundation",
      source: "Repository history",
    },
  ],
  arsenal: {
    Frontend: ["React 19", "Vite", "TypeScript", "TanStack Query", "TanStack Table", "React Router 7"],
    UI: ["Tailwind v4", "Recharts", "GSAP"],
    Security: ["Axios interceptors", "AES-GCM link encryption"],
  },
  squad: {
    role: "Frontend engineer",
    team: "Three engineers",
    contribution: "Project setup, data-layer architecture, registration and retrieval flows, session handling",
    dates: "Jan — Jul 2026",
  },
  fieldNotes: [
    "A shared modal and hook pattern made new taxpayer flows mostly configuration, not new code.",
  ],
};

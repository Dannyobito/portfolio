import type { CaseFile } from "@/types";

export const mypraxishub: CaseFile = {
  brief: [
    "MyPraxisHub is an enterprise platform for compliance and programme delivery, with three modules: programme and project management, compliance records and violations, and data-integrity monitoring. Each module has its own roles — officers, managers, supervisors, field users, analysts — and what a person can see and do changes with every one of them.",
    "I was the solo frontend lead. The app had to be built at the scale of a mature product — over a hundred pages — while staying fast, and the slow pages turned out to be a frontend and backend problem at the same time.",
  ],
  techniques: [
    {
      title: "Permission-composed access control",
      body: "Rather than hard-coding what each role sees, every action is a permission code in the shape module:resource:action, composed into roles and checked in one place. Dashboards, module gateways and every gated button read from the same source of truth.",
      points: ["~85 permission codes across 12 module roles and a read-only persona", "Role-shaped dashboards and module gateways"],
    },
    {
      title: "Taking slow pages apart",
      body: "Pages were taking 5–14 seconds because each one re-resolved the session, the access token and the user's access context several times, and walked nested APIs page by page. I made those lookups request-scoped with React's cache, deferred heavy loaders to the tabs that need them, capped fan-out concurrency and added route-level loading states.",
    },
    {
      title: "Fixing the backend the frontend was waiting on",
      body: "Some slowness could only be fixed at the source, so I wrote the specification and then implemented nine paginated aggregate endpoints in the NestJS/Prisma backend — evidence, violations, monitoring runs and logs, flat project and task lists, module user lists — and rewired the frontend onto them, deleting more code than I added.",
    },
    {
      title: "A codebase built to last",
      body: "Auth.js sessions, App Router Server Components, typed REST integration, and CI running lint, unit tests and Playwright end-to-end tests on every change.",
    },
  ],
  results: [
    {
      value: "5–14 s → <1 s",
      label: "hot-path page loads after the performance pass",
      source: "Measured before and after on the affected routes",
    },
    {
      value: "1",
      label: "auth lookup per request, down from two or more per page",
      source: "Request-scoped caching of session, token and access context",
    },
    {
      value: "9",
      countTo: 9,
      label: "backend aggregate endpoints written to replace page-by-page API walks",
      source: "Backend repository",
    },
    {
      value: "168 / 175",
      label: "commits to the frontend — built end to end",
      source: "Repository history",
    },
  ],
  arsenal: {
    Frontend: ["Next.js 16", "React 19", "TypeScript", "Auth.js", "Tailwind v4"],
    Forms: ["React Hook Form", "Zod"],
    Visual: ["Recharts", "Leaflet"],
    Backend: ["NestJS", "Prisma"],
    Quality: ["Vitest", "Testing Library", "Playwright", "GitHub Actions"],
  },
  squad: {
    role: "Solo frontend lead",
    team: "Me on the frontend, one backend engineer",
    contribution: "The whole frontend, its access model and performance, plus backend aggregate endpoints",
    dates: "May — Jul 2026",
  },
  fieldNotes: [
    "Performance work started from a written baseline of how many calls each page made, so fixes could be targeted rather than guessed.",
    "When the bottleneck was the API shape, I fixed the API instead of piling caching onto the client.",
  ],
};

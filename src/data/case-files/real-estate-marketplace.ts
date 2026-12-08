import type { CaseFile } from "@/types";

export const realEstateMarketplace: CaseFile = {
  brief: [
    "A property marketplace where buyers search, save and enquire about listings, with an admin dashboard for the team behind it — taken from zero to MVP by a four-developer frontend team.",
    "It was my first lead role: setting how the team worked, owning the architecture and doing the most building and reviewing.",
  ],
  techniques: [
    {
      title: "Team workflow",
      body: "Standardized the Git workflow and made code review a ritual, so four developers could ship in parallel without stepping on each other — merge conflicts dropped drastically within the first two weeks.",
    },
    {
      title: "State architecture",
      body: "Designed the Redux Toolkit store — auth, user, OTP, search and category slices, persisted where it matters — and the protected-route layer, including OTP-gated password reset.",
    },
    {
      title: "Admin dashboard in under two weeks",
      body: "Built the companion admin dashboard: guarded routes, user and FAQ management, search analytics and CSV export.",
    },
  ],
  results: [
    {
      value: "62 / 119",
      label: "pull requests reviewed and merged by me",
      source: "Repository history",
    },
    {
      value: "140",
      countTo: 140,
      label: "commits — the most on the team",
      source: "Repository history",
    },
    {
      value: "~11 days",
      label: "to build and ship the admin dashboard",
      source: "Repository history",
    },
  ],
  arsenal: {
    Frontend: ["React 18", "TypeScript", "Redux Toolkit", "redux-persist", "React Router", "Tailwind"],
    Delivery: ["Vite", "Docker", "nginx", "Vercel"],
  },
  squad: {
    role: "Frontend team lead (contract)",
    team: "Four developers",
    contribution: "Workflow, state architecture, routing, admin dashboard, reviews",
    dates: "Sep 2024 — Jan 2025",
  },
  fieldNotes: [
    "The fastest way to cut merge pain was smaller, reviewed PRs on a shared workflow — not more process.",
  ],
};

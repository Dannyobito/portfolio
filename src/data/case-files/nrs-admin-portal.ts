import type { CaseFile } from "@/types";

export const nrsAdminPortal: CaseFile = {
  brief: [
    "The Nigeria Revenue Service's admin portal is the enterprise back office for taxpayer management — staff dashboards, taxpayer records, analytics and exports — with Microsoft sign-in for government staff and integrated assistants.",
    "I led a five-developer team delivering it: setting the architecture, reviewing every change and integrating features, while building core parts of it myself.",
  ],
  techniques: [
    {
      title: "Leading the build",
      body: "Owned code review, architecture decisions and feature integration for five developers, so the team shipped one coherent product rather than five styles of one.",
    },
    {
      title: "Enterprise sign-in",
      body: "Implemented Microsoft authentication (MSAL / Entra ID) so staff use their existing government identities, with roles shaping what each person sees.",
    },
    {
      title: "Dashboards and reporting",
      body: "Role-based dashboards with analytics charts, plus Excel and PDF exports for the reports staff take into meetings, and Microsoft-based chatbot services integrated into the portal.",
    },
  ],
  results: [
    {
      value: "5",
      countTo: 5,
      label: "developers led through delivery",
      source: "Team lead role",
    },
    {
      value: "88",
      countTo: 88,
      label: "commits across the portal while leading the team",
      source: "Repository history",
    },
  ],
  arsenal: {
    Frontend: ["React", "TypeScript", "Recharts"],
    Identity: ["MSAL", "Entra ID"],
    Reporting: ["Excel export", "PDF export"],
  },
  squad: {
    role: "Team lead · frontend",
    team: "Five developers",
    contribution: "Architecture, reviews, integration, auth and dashboards",
    dates: "2025 — 2026",
  },
  fieldNotes: [
    "On a team of five, the review process is the architecture — consistent patterns were enforced at review rather than documented and hoped for.",
  ],
};

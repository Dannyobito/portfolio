import type { CaseFile } from "@/types";

export const otwiseai: CaseFile = {
  brief: [
    "OTwiseAI helps UK local authorities assess residents for home adaptations — grab rails, ramps, stairlifts. Call handlers take referrals, residents complete a triage questionnaire, and cases are routed to occupational therapists. Councils differ in how they triage, and each role in the process needs its own view.",
    "I was the top committer on the frontend team, owning the triage system and much of the role-based dashboard work.",
  ],
  techniques: [
    {
      title: "Configurable triage",
      body: "A section-and-question builder lets council admins design their own triage questionnaires, including bulk creation, with every change reflected immediately through targeted query invalidation. Residents who've already completed triage are routed past it.",
    },
    {
      title: "Role-aware specialist assignment",
      body: "Triage-aware client details with assign and reassign of occupational therapists, where the actions shown depend on who is looking — so the right person routes the case in one screen.",
    },
    {
      title: "A consistent feature-module pattern",
      body: "I built four role dashboards — admin, organization, local authority and super-admin — on one pattern: types, then services, then query hooks, then components. Shared detail-page building blocks and loading skeletons keep every role's screens consistent.",
      points: ["78 feature files across the four dashboards", "Shared detail-page info groups, view tabs and stat skeletons"],
    },
    {
      title: "Operational tooling",
      body: "Client-data upload templates with CSV support and a ‘current template’ switch, organization and call-handler statistics, form validation rules and UK-ready defaults.",
    },
  ],
  results: [
    {
      value: "129",
      countTo: 129,
      label: "commits — the most on the team",
      source: "Repository history",
    },
    {
      value: "15",
      countTo: 15,
      label: "pull requests merged through Azure DevOps review",
      source: "Repository history",
    },
    {
      value: "4",
      countTo: 4,
      label: "role dashboards on one feature-module architecture",
      source: "Feature folders",
    },
  ],
  outcomes: ["Councils edit their triage questionnaires without a developer"],
  arsenal: {
    Frontend: ["React", "TypeScript", "TanStack Query", "TanStack Table", "Redux Toolkit", "React Hook Form"],
    Delivery: ["Azure DevOps", "Azure Pipelines", "Docker", "nginx"],
  },
  squad: {
    role: "Frontend engineer",
    team: "Multi-engineer team",
    contribution: "Triage system, specialist assignment, four role dashboards, upload templates",
    dates: "Jan — Feb 2025",
  },
  fieldNotes: [
    "Putting questionnaire design in the admins' hands turned every council-specific request from a code change into a configuration change.",
  ],
};

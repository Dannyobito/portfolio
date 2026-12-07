import type { Project } from "@/types";

/** The mission board — every entry is a real engagement from the field. */
export const projects: Project[] = [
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
    client: "Datalytix · Government of Nigeria",
    period: "2025 — present",
    bounty: "Thousands of citizens retrieve their TIN through it",
    status: "deployed",
  },
  {
    slug: "fleet-management-saas",
    title: "Fleet Management SaaS",
    rank: "S",
    briefing:
      "A full vehicle-operations platform: fleet records, trip tracking, maintenance scheduling and operational reporting.",
    report: [
      "Built end-to-end with React on the front line and Node.js + MSSQL behind it.",
      "Wired Entra ID authentication and Dockerised the stack for repeatable deploys.",
      "Designed reporting views that turn raw trip data into decisions.",
    ],
    stack: ["React", "Node.js", "MSSQL", "Docker", "Entra ID"],
    role: "Frontend / Fullstack Engineer",
    client: "Datalytix",
    period: "2025 — present",
    bounty: "One platform running an entire fleet's operations",
    status: "deployed",
  },
  {
    slug: "enterprise-admin-portal",
    title: "Enterprise Admin Portal",
    rank: "A",
    briefing:
      "An enterprise administration portal with Microsoft-grade auth and integrated chatbots — delivered while leading a five-dev squad.",
    report: [
      "Led a 5-developer team: code reviews, architecture calls, feature integration.",
      "Implemented MSAL / Entra authentication flows.",
      "Integrated Microsoft-based chatbot services into the portal surface.",
    ],
    stack: ["React", "TypeScript", "MSAL", "Entra ID"],
    role: "Team Lead · Frontend",
    client: "Datalytix",
    period: "2025",
    bounty: "5-dev squad shipped on schedule",
    status: "deployed",
  },
  {
    slug: "email-analytics-platform",
    title: "Email-Marketing Analytics",
    rank: "A",
    briefing:
      "A full analytics platform: 7 dashboards, 12+ complex data visualizations, and a strict-TypeScript component system built for speed of iteration.",
    report: [
      "Built 7 dashboards and 12+ visualizations with Recharts, D3 and react-simple-maps.",
      "Engineered a themed component system in strict TypeScript for fast page development.",
      "Delivered mobile-first layouts and pixel-perfect Figma translations.",
    ],
    stack: ["React", "TypeScript", "D3", "Recharts", "react-simple-maps"],
    role: "Frontend Engineer (freelance)",
    client: "Geniex",
    period: "2025 — 2026",
    bounty: "12+ visualizations turning email noise into signal",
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

export const featuredProjects = projects.filter((p) => p.rank === "S");

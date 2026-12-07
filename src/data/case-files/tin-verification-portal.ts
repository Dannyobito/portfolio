import type { CaseFile } from "@/types";

export const tinVerificationPortal: CaseFile = {
  brief: [
    "The TIN Verification Portal is where individuals and businesses verify and retrieve their Tax Identification Number — a prerequisite for opening accounts, bidding for contracts and filing returns. Its audience is the whole country: many on slow networks and older phones, many using a government portal for the first time.",
    "I designed and built the frontend from its first commit to production in under two weeks, then refined it for performance, UX and reliability under heavy public traffic.",
  ],
  techniques: [
    {
      title: "Two ways in, one clear flow",
      body: "Taxpayers verify with either their Tax ID or their company registration number, behind Google reCAPTCHA, with server state handled through TanStack Query so loading, success and failure are always explicit.",
    },
    {
      title: "Errors designed as a main path",
      body: "On a national public service, the error state is the main path for many users. Failures are handled gracefully with plain-language messages and a clear next step instead of a blank screen, and the certificate download window was tuned for slow connections.",
    },
    {
      title: "Built for every device",
      body: "Componentized layouts tuned for small and short screens, so the flow holds up on older phones in landscape as well as on desktops.",
    },
  ],
  results: [
    {
      value: "47 / 47",
      label: "commits — the frontend is entirely mine",
      source: "Repository history",
    },
    {
      value: "<2 weeks",
      label: "from design to a deployed, integrated portal",
      source: "Repository history, Sep 2025",
    },
    {
      value: "1,000s",
      label: "of citizens and businesses retrieve their TIN through it",
      source: "Production usage",
    },
  ],
  arsenal: {
    Frontend: ["React 19", "TypeScript", "TanStack Query", "React Router 7", "Tailwind v4"],
    Platform: ["Google reCAPTCHA", "Vite", "Docker", "Vercel"],
  },
  squad: {
    role: "Frontend engineer (sole author)",
    team: "Me on the frontend, a backend team on the API",
    contribution: "Design implementation, architecture, API integration, deployment setup",
    dates: "Sep 2025 — 2026",
  },
  fieldNotes: [
    "Supporting company registration numbers alongside Tax IDs meant validation had to stay permissive enough not to lock out real taxpayers — correctness over strictness.",
  ],
};

import type { TimelineEpisode } from "@/types";

/** The origin story, told as an episode guide. Newest arc last. */
export const timeline: TimelineEpisode[] = [
  {
    episode: 1,
    arc: "Academy Arc",
    title: "A hero enrolls",
    org: "University of Ilorin — BSc Computer Science",
    period: "Oct 2019 — Oct 2024",
    location: "Ilorin, Nigeria",
    summary:
      "Five years at the academy. Learned the fundamentals, found the keyboard more interesting than the textbook.",
    highlights: ["Computer Science, the long way", "First lines of real code"],
  },
  {
    episode: 2,
    arc: "Genin Arc",
    title: "First mission",
    org: "Teksphere Global Services — Intern Frontend Developer",
    period: "Jul 2023 — Dec 2023",
    location: "Alausa, Ikeja",
    summary:
      "Built UI components for a logistics app, supported testing, and mentored fellow interns before even finishing the internship.",
    highlights: ["Logistics app UI components", "Mentored other interns"],
  },
  {
    episode: 3,
    arc: "Genin Arc",
    title: "Serving the village",
    org: "CISSA & NACOSS, UNILORIN — Volunteer Developer",
    period: "Nov 2023 — Dec 2023",
    location: "University of Ilorin",
    summary:
      "Led student dev teams with actual structure and reviews — code size dropped 20%. Built the UI for Whisper, a mental-health chat app.",
    highlights: ["Whisper mental-health chat UI", "Code size down 20%"],
  },
  {
    episode: 4,
    arc: "Chūnin Arc",
    title: "Into the field",
    org: "Pysis Technologies — Frontend Developer (freelance)",
    period: "Jan 2024 — May 2024",
    location: "Remote",
    summary:
      "Dropped into an existing codebase and shipped within days: Figma builds, REST integrations, Zustand state for the FishDey marketplace MVP.",
    highlights: ["FishDey marketplace MVP", "Rapid codebase onboarding"],
  },
  {
    episode: 5,
    arc: "Chūnin Arc",
    title: "First command",
    org: "Makkan Innovation — Frontend Team Lead (contract)",
    period: "Sep 2024 — Dec 2024",
    location: "Remote",
    summary:
      "Led four developers to a real-estate marketplace MVP. Standardized Git workflow, reviews as ritual — merge conflicts down 70%.",
    highlights: ["Led a 4-dev team", "Merge conflicts −70%"],
  },
  {
    episode: 6,
    arc: "Jōnin Arc",
    title: "Production tempo",
    org: "Intenttech — Frontend Developer",
    period: "Jan 2025 — Mar 2025",
    location: "Harlow, England (remote)",
    summary:
      "Shipped features across two production apps. TanStack Query for server state that never lies to the UI.",
    highlights: ["2 production apps", "TanStack Query integration"],
  },
  {
    episode: 7,
    arc: "Jōnin Arc",
    title: "The current arc",
    org: "Datalytix — Frontend / Fullstack Engineer",
    period: "Mar 2025 — present",
    location: "Lagos, Nigeria",
    summary:
      "Government-scale portals: refactored the TIN Verification Portal used by thousands, built a Fleet Management SaaS end-to-end, and led a 5-dev team on an enterprise admin portal.",
    highlights: ["TIN portal at national scale", "Fleet SaaS end-to-end", "Led a 5-dev squad"],
    current: true,
  },
  {
    episode: 8,
    arc: "Jōnin Arc",
    title: "Side quest: data saga",
    org: "Geniex — Frontend Engineer (freelance)",
    period: "Oct 2025 — Mar 2026",
    location: "Remote, India",
    summary:
      "An email-marketing analytics platform: 7 dashboards, 12+ visualizations in D3 and Recharts, all on a strict-TypeScript component system.",
    highlights: ["7 dashboards", "12+ data visualizations"],
    current: true,
  },
];

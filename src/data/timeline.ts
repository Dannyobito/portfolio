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
    period: "Nov 2023 — Jan 2024",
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
    period: "Jan 2024 — Jun 2024",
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
      "Led four developers to a real-estate marketplace MVP. Standardized the Git workflow and made reviews a ritual — then reviewed and merged more than half the team's pull requests myself.",
    highlights: ["Led a 4-dev team", "62 of 119 PRs merged"],
  },
  {
    episode: 6,
    arc: "Jōnin Arc",
    title: "Production tempo",
    org: "Intenttech — Frontend Developer",
    period: "Jan 2025 — Mar 2025",
    location: "Harlow, England (remote)",
    summary:
      "Two production apps on an agile team. On Confris, a multi-tenant conference platform, I owned the author experience — submissions, resubmissions and a document uploader that previews PDFs off the main thread. On OTwiseAI I was the top committer, building the triage system and role dashboards for UK local authorities.",
    highlights: ["Confris author experience", "OTwiseAI top committer", "TanStack Query & Table"],
  },
  {
    episode: 7,
    arc: "Jōnin Arc",
    title: "The intern returns",
    org: "Teksphere Global Services — Frontend / Fullstack Engineer",
    period: "Mar 2025 — Jul 2026",
    location: "Lagos, Nigeria",
    summary:
      "Back at the dojo that trained me, this time on Nigeria's national revenue infrastructure. I built a fleet-management SaaS full-stack and led its delivery, led a five-developer team on the revenue service's admin portal, bootstrapped the Joint Revenue Board's admin portal, built an election-monitoring back office, and wrote the TIN Verification Portal used by thousands.",
    highlights: ["TIN portal, sole author", "Race-safe fleet approvals", "Led a 5-dev squad"],
  },
  {
    episode: 8,
    arc: "Jōnin Arc",
    title: "Side quest: data saga",
    org: "Geniex — Frontend Engineer (freelance)",
    period: "Oct 2025 — Mar 2026",
    location: "Remote, India",
    summary:
      "Built the Email and SEO dashboards of a marketing analytics suite end to end from Figma — faithful down to every interaction state — on a custom chart library of my own: a TopoJSON world map, an engagement heatmap and paged trend charts.",
    highlights: ["Custom chart library", "Figma-faithful to every state"],
  },
  {
    episode: 9,
    arc: "Kage Arc",
    title: "Solo lead",
    org: "Uleo Labs — Frontend Developer (freelance)",
    period: "May 2026 — Jul 2026",
    location: "Remote",
    summary:
      "Built the Next.js 16 / React 19 frontend for MyPraxisHub, an enterprise compliance platform: permission-composed RBAC for 13 role types, and hot-path page loads cut from 5–14 s to under one second.",
    highlights: ["13-role RBAC", "5–14 s → under 1 s"],
  },
  {
    episode: 10,
    arc: "Kage Arc",
    title: "The current arc",
    org: "Makkan Innovation — Full-Stack Engineer & Frontend Team Lead (contract)",
    period: "Jul 2026 — present",
    location: "Remote, Nigeria",
    summary:
      "Sole backend engineer on Project Nexus, a multi-tenant real-estate operations platform, and backend engineer on AcantPay, a crypto/fiat wallet — while leading two frontend engineers and building an AI WhatsApp sales assistant. Off the clock, I'm building TessraOS, my own event-operations platform.",
    highlights: ["Sole backend on Nexus", "p50 latency −75%", "AI sales assistant", "Side quest: TessraOS"],
    current: true,
  },
];

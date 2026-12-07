import type { CaseFile } from "@/types";

export const confris: CaseFile = {
  brief: [
    "Confris runs academic conferences end to end — calls for papers, abstract and manuscript submission, peer review, editorial decisions and payments. Each conference lives on its own subdomain with its own branding, and each sets its own rules, such as whether an abstract must be accepted before a full paper can be submitted.",
    "I owned the author side of the platform: everything a researcher touches from first submission to final decision, built on an eight-person team.",
  ],
  techniques: [
    {
      title: "Submission flows that follow each conference's rules",
      body: "Authors are routed to abstract-first or direct manuscript submission depending on the conference's settings, through one central submission form, with resubmission, status-driven instructions and reviewer feedback shown in context on their dashboard.",
    },
    {
      title: "A document uploader that keeps the page responsive",
      body: "I built a reusable drag-and-drop document component that accepts PDFs and Word files and previews them before upload. PDF parsing and rendering run in pdf.js's Web Worker so large manuscripts don't freeze the form; Word files are previewed by extracting their text in the browser.",
      points: [
        "pdf.js worker pinned to the library version, configured once for the component",
        "First-page thumbnail for PDFs, extracted text for .docx",
        "Object URLs for instant local previews without an upload round-trip",
      ],
    },
    {
      title: "A feature-scoped data layer",
      body: "Each domain — submissions, sub-themes and topics, sponsors, partners — gets its own typed services and TanStack Query hooks, with filters like submission stage and decision typed end to end. New screens compose existing hooks instead of re-implementing API calls.",
    },
    {
      title: "Componentized pages",
      body: "Submission summaries, detail headers and author tables were split into shared components — including a reusable table header adopted across the author views — so the author, editor and owner dashboards stay visually and behaviourally consistent.",
    },
  ],
  results: [
    {
      value: "234 → 0 ms",
      label: "main-thread blocking while previewing a 30-page manuscript on a mid-range-phone CPU",
      source: "Isolated benchmark of the same pdf.js 5 setup, worker vs main thread, 4× CPU throttle, median of 5",
    },
    {
      value: "449 → 266 ms",
      label: "time to the preview thumbnail on the same throttled CPU",
      source: "Same benchmark; on a fast desktop CPU both modes take ~110 ms",
    },
    {
      value: "72",
      countTo: 72,
      label: "commits on an eight-person team, owning the author experience",
      source: "Repository history",
    },
  ],
  outcomes: ["Authors submit, track and resubmit papers in one place, under rules each conference controls"],
  arsenal: {
    Frontend: ["Next.js 14 (App Router)", "TypeScript", "TanStack Query", "TanStack Table", "React Hook Form"],
    Documents: ["pdf.js / react-pdf", "mammoth", "react-dropzone"],
    Delivery: ["Azure Pipelines", "Docker"],
  },
  squad: {
    role: "Frontend engineer",
    team: "Eight engineers",
    contribution: "Author dashboard, submission system, document uploader, feature hooks",
    dates: "Feb — Apr 2025",
  },
  fieldNotes: [
    "Making the uploader a shared input component meant every submission surface got previews for free.",
    "The worker's value shows on slower devices: unthrottled, both modes render a thumbnail in about the same time, but on a throttled CPU the main-thread version freezes the form for up to a third of a second.",
    "Next: self-hosting the pdf.js worker instead of loading it from a CDN, for stricter content-security policies.",
  ],
};

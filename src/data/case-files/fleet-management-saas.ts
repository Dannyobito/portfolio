import type { CaseFile } from "@/types";

export const fleetManagementSaas: CaseFile = {
  brief: [
    "A fleet-operations platform for organizations that run shared vehicle pools. Staff request vehicles, requests climb an approval chain, officers assign trips and drivers, and the system tracks mileage, maintenance and the full history of every vehicle.",
    "Approval workflows look simple until several approvers act on the same request at the same moment, or a file upload carries more than a file. I worked across the whole stack — React client, Express API and authentication — and led delivery, integrating the team's work through review.",
  ],
  techniques: [
    {
      title: "Race-safe approvals",
      body: "Approve, reject and assign used to check a request's status and then write — leaving a window where two approvers could both succeed. I turned each into a single conditional write inside the transaction that only applies while the request is still in the expected state; a lost race now returns 409 Conflict instead of a double approval.",
    },
    {
      title: "Hardened file uploads",
      body: "The upload destination was built from user input, so a crafted value could write outside the uploads folder, and file types were trusted as labelled. I mapped destinations to an allowlist, confined resolved paths to the upload root and required extensions and content types to agree — with regression tests for traversal and spoofed files.",
    },
    {
      title: "One session model for two kinds of user",
      body: "Office staff sign in with Microsoft; drivers and contractors have local accounts. The client handles Microsoft sign-in, the API exchanges that token for its own role-scoped session, and local users join by invitation — so authorization works the same way for everyone.",
    },
    {
      title: "Authorization rebuilt on role assignments",
      body: "Visibility and approval scope now come from explicit role assignments — department, unit, own requests, driver — with role changes recorded as history rather than overwritten.",
    },
    {
      title: "Type safety as a deliverable",
      body: "I audited the codebase's loose typing, then typed 72 files in one pass, taking the client from 102 untyped escape hatches to one.",
    },
  ],
  results: [
    {
      value: "409",
      label: "Conflict returned on a lost approval race — no more double-approved trips",
      source: "Conditional writes in approval and assignment controllers",
    },
    {
      value: "102 → 1",
      label: "untyped `any` usages in the client after the typing pass",
      source: "Audit report and follow-up commit",
    },
    {
      value: "108",
      countTo: 108,
      label: "commits — the largest share on a four-engineer team, in a repository I own",
      source: "Repository history",
    },
  ],
  outcomes: ["Multi-stop trips, vehicle change history, live maintenance alerts and departmental auto-approval"],
  arsenal: {
    Frontend: ["React 19", "TanStack Query", "TanStack Table", "MSAL React", "Recharts", "Tailwind v4"],
    Backend: ["Express", "TypeORM", "MSSQL", "JWT", "Helmet", "Rate limiting"],
    Infra: ["Docker", "PM2", "IIS", "Swagger"],
  },
  squad: {
    role: "Full-stack engineer · delivery lead",
    team: "Four engineers",
    contribution: "Client, API, auth, approvals and uploads; integrated the team's branches through review",
    dates: "Apr 2025 — Jul 2026",
  },
  fieldNotes: [
    "Concurrency bugs are fixed at the write, not with UI guards: the database decides who wins.",
    "Next: dedicated test coverage for the conflict paths and separate signing secrets for access and refresh tokens.",
  ],
};

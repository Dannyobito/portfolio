import type { CaseFile } from "@/types";

export const tessraos: CaseFile = {
  brief: [
    "TessraOS is event-operations software: public event pages, ticketing with paid checkout on the way, team roles and an on-site check-in app. It is built for organizers whose attendees are on unreliable mobile networks — where requests time out, phones retry, and the last ten seats get hammered the moment registration opens.",
    "Ticketing is unforgiving. Two people racing for the last seat, a retry that books twice, a check-in phone that loses signal at the gate — each of those is a visible failure in front of a crowd. I am building it solo, from the database up, with correctness treated as the feature rather than an afterthought.",
  ],
  techniques: [
    {
      title: "Seats that cannot be oversold",
      body: "A seat hold is a single conditional database write that only succeeds while capacity remains, with a CHECK constraint underneath as a second line of defence. Multi-ticket holds lock in a fixed order so concurrent buyers can't deadlock each other.",
      snippet:
        "UPDATE ticket_types\n   SET held = held + $3\n WHERE id = $1 AND event_id = $2\n   AND sold + held + $3 <= capacity\nRETURNING id;",
    },
    {
      title: "Retries that are safe by construction",
      body: "Every write that matters takes an idempotency key. The server claims the key atomically and stores a hash of the request, so a retried request replays the original answer — and a reused key with a different body is rejected instead of silently doing something else.",
    },
    {
      title: "Holds that always come back",
      body: "Unpaid holds expire through two independent paths: a delayed job per hold, and a periodic sweep that skips rows other workers are already handling. Side effects go through a transactional outbox, so nothing is lost if the queue hiccups.",
      points: [
        "Delayed BullMQ jobs + a 30-second SKIP LOCKED sweep",
        "Transactional outbox relay for emails and notifications",
        "Check-in is once per ticket per day, enforced by a partial unique index",
      ],
    },
    {
      title: "Check-in that never guesses",
      body: "The gate app is an offline-capable PWA with a hand-written service worker and a WebAssembly QR scanner. The server decides every verdict; when the network is gone, the app says “can't verify” rather than letting someone in on a guess.",
    },
    {
      title: "Security from the first commit",
      body: "Two-step sign-in with recovery codes, hardened sessions, one owner per organization enforced in the database, an audit log, and an upload pipeline that type-checks, re-encodes and virus-scans every file before serving it through short-lived links.",
    },
  ],
  results: [
    {
      value: "10 / 10",
      label: "50 concurrent buyers for 10 seats: exactly 10 holds, 40 clean sold-out replies",
      source: "Engineering log E-046, lab concurrency test",
    },
    {
      value: "1",
      countTo: 1,
      label: "hold created from 10 identical concurrent retries",
      source: "Engineering log E-047",
    },
    {
      value: "1.2 s",
      label: "event-page LCP on emulated Slow 4G with 4× CPU slowdown (CLS 0.0003)",
      source: "Engineering log E-008, median of 3",
    },
    {
      value: "−21 KB",
      label: "event-page JavaScript after tracing and removing a bundle leak (160 → 139 KB gz)",
      source: "Engineering log E-004",
    },
  ],
  outcomes: [
    "~1,300 automated tests — unit, integration, 22 Playwright end-to-end specs, accessibility and Lighthouse CI",
    "An engineering log where every decision records the problem, the change, the evidence and how to reproduce it",
  ],
  arsenal: {
    Frontend: ["Next.js 16 (App Router, RSC)", "React 19", "Tailwind v4 (OKLCH tokens)", "zxing-wasm"],
    Backend: ["NestJS", "PostgreSQL (raw SQL)", "Redis", "BullMQ", "Zod"],
    Infra: ["Turborepo", "Docker Compose", "Caddy", "S3-compatible storage", "ClamAV"],
    Quality: ["Vitest", "Playwright", "axe-core", "Lighthouse CI", "GitHub Actions"],
  },
  squad: {
    role: "Founder-engineer",
    team: "Solo",
    contribution: "Every layer — product, architecture, frontend, backend, infra and tests",
    dates: "Oct 2026 — present",
  },
  fieldNotes: [
    "Raw SQL over an ORM on the money and capacity paths: the guarantees live in the queries and constraints, where they can be read and tested directly.",
    "Every performance claim goes into the engineering log with its conditions, so numbers stay honest as the product grows.",
    "Next on the roadmap: payments, waitlists, transfers and organizer reporting — the payments design is already written.",
  ],
};

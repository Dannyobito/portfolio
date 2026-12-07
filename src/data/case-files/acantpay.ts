import type { CaseFile } from "@/types";

export const acantpay: CaseFile = {
  brief: [
    "AcantPay is a wallet and virtual-card app that lets users hold crypto and fiat, convert between them and withdraw to the blockchain. On the backend, every bug is a money bug: a wrong rate settles, a duplicate request pays twice, a withdrawal that times out may or may not have left.",
    "I joined as backend engineer on the money paths and on account security, with launch approaching — which made finding problems before customers did the most valuable thing I could do.",
  ],
  techniques: [
    {
      title: "Closing an account-takeover path",
      body: "I found that the passcode-setup endpoint would let anyone who knew a verified user's email set a new login passcode — no password, token or code required. I closed it in two passes: first refusing to overwrite an existing passcode, then requiring a one-time emailed code for the remaining window, consistent with the existing recovery flow.",
    },
    {
      title: "A mispriced conversion caught before launch",
      body: "An unsupported crypto-to-crypto pair fell through to a sandbox fallback and quoted 1:1 — 1 BTC for 1 ETH — and the ledger recorded it as legitimate. I restricted quotes to valid crypto↔fiat pairs and made the fallback refuse rather than guess, with regression tests that fail against the old code.",
    },
    {
      title: "Conversions that settle completely or not at all",
      body: "Rates are fetched once under a Redis single-flight lock and frozen for 15 seconds per quote. Each conversion's debit and credit run in one transaction, with wallet rows locked in a fixed order to prevent deadlocks, and idempotency keys derived from the conversion itself.",
      points: [
        "Revived a global idempotency layer that had been dead code, now keyed by method, resolved path and user",
        "Duplicate or partial conversions are blocked at the transaction and constraint level",
      ],
    },
    {
      title: "Withdrawals designed for uncertainty",
      body: "Funds are reserved with a real ledger debit before anything is sent; failures write a compensating credit, so the ledger stays append-only. Ambiguous provider responses land in an explicit ‘processing unknown’ state instead of being guessed, and provider webhooks resolve them.",
    },
    {
      title: "Defence in depth",
      body: "PIN + TOTP step-up for withdrawals with replay protection and a shared lockout, login lockout without an account-enumeration oracle, admin routes behind a proper guard, and webhook signature checks and deduplication that actually work.",
    },
  ],
  results: [
    {
      value: "1 BTC ≠ 1 ETH",
      label: "settlement bug caught and fixed before any customer saw it",
      source: "Regression specs that fail against the previous code",
    },
    {
      value: "0",
      label: "known account-takeover or unauthenticated admin paths left open after review",
      source: "Security fixes with tests across auth and admin modules",
    },
    {
      value: "120+",
      countTo: 121,
      label: "test cases authored across conversion, ledger, withdrawal, webhook and auth specs",
      source: "16 of the project's 17 spec files",
    },
  ],
  arsenal: {
    Backend: ["NestJS 11", "Prisma", "PostgreSQL"],
    "Money & infra": ["Redis locks", "BullMQ", "Bitnob API", "Fly.io"],
    Security: ["JWT", "TOTP (otplib)", "HMAC-SHA512 webhooks", "Idempotency keys"],
    Quality: ["Jest", "Sentry"],
  },
  squad: {
    role: "Backend engineer",
    team: "Two backend engineers",
    contribution: "Conversion and withdrawal engines, ledger safety, account and admin security",
    dates: "Sep 2026 — present",
  },
  fieldNotes: [
    "A wrong settled rate is unrecoverable; an outage is merely visible — so every fallback on a money path refuses instead of guessing.",
    "The ledger is append-only by design: reversals are new entries, never edits.",
    "Pre-launch: next are rate limiting on public routes and live provider certification.",
  ],
};

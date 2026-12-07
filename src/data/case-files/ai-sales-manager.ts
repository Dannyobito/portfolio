import type { CaseFile } from "@/types";

export const aiSalesManager: CaseFile = {
  brief: [
    "Property leads arrive on WhatsApp at all hours, in a mix of English and Pidgin, with budgets written as “20m”, “₦20,000,000” or “my budget no pass 20m”. The sales team needed an assistant that qualifies each lead — budget, location, property type, timeline — and hands the hot ones to a person while they are still interested.",
    "The risk with putting a language model in front of customers is that it is confidently wrong in exactly the places that matter: money, and data it should never have seen. So I designed the system so the model does as little as possible, and everything that can be wrong in an expensive way is handled by tested code.",
  ],
  techniques: [
    {
      title: "Code owns the conversation",
      body: "The model sits behind a two-method port: classify-and-extract, and answer a catalogue question. It never does arithmetic, never sees a tenant ID and never decides a lead's score. The conversation flow, slot-filling and scoring are deterministic code.",
    },
    {
      title: "Money is parsed, not predicted",
      body: "Before building on the model I benchmarked it — and at one setting it read “my budget no pass 20m” as twenty naira, a factor of a million on the one field where being wrong is unbounded. Money, location and property type now go through a deterministic normaliser built from a real extraction corpus.",
      points: [
        "167 normalisation tests, including guards against reading a phone number or “block 5m” as money",
        "Probing found 23 phrasings the corpus missed — each one is now a test",
        "Model choice measured, not guessed: accuracy and latency compared across models and settings",
      ],
    },
    {
      title: "Least-privilege data access, enforced by the database",
      body: "The bot connects as its own MySQL user with column-level grants on a sanitised snapshot. Identity and credit fields aren't filtered out — they're unreachable, and a one-command verifier proves each forbidden read is refused.",
      snippet: "SELECT nin FROM clients;\n-- ERROR 1143: SELECT command denied for column 'nin'",
    },
    {
      title: "Production-grade messaging",
      body: "Inbound messages are queued and debounced so a burst of texts becomes one turn. Webhooks are verified with Twilio's HMAC signature against real wire-format fixtures, and message bodies are kept out of the audit log because they contain personal data.",
    },
  ],
  results: [
    {
      value: "~3 s",
      label: "typical reply time (1.4–6.3 s measured range)",
      source: "Requirements audit, measured end to end",
    },
    {
      value: "$7.50",
      label: "estimated monthly model cost at 200 leads a day",
      source: "Requirements audit, token measurements",
    },
    {
      value: "506",
      countTo: 506,
      label: "unit tests across conversation, scoring, parsing, queueing and webhooks",
      source: "Test run recorded in the repository",
    },
    {
      value: "9 / 10",
      label: "extraction accuracy of the chosen model setting, versus 1 / 10 for a slower one",
      source: "Model-selection benchmark",
    },
  ],
  arsenal: {
    Backend: ["NestJS", "TypeScript", "Zod"],
    "AI & messaging": ["OpenAI API", "Twilio WhatsApp", "Recorded-response test adapter"],
    "Data & queues": ["MySQL column grants", "BullMQ", "Redis"],
    Quality: ["Jest", "Wire-format webhook tests", "Extraction corpus"],
  },
  squad: {
    role: "Backend engineer · system design",
    team: "Solo, inside the Nexus backend",
    contribution: "Architecture, model evaluation, normalisers, data isolation, messaging pipeline, tests",
    dates: "2026",
  },
  fieldNotes: [
    "The model was benchmarked before anything was built on it — the 20m-as-₦20 finding shaped the whole architecture.",
    "Keeping the model behind a narrow port means it can be swapped or stubbed without touching the conversation logic.",
    "Pre-launch: next steps are WhatsApp Business verification, a spend cap and the lead-transcript dashboard.",
  ],
};

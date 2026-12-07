import type { CaseFile } from "@/types";

export const marketingAnalyticsSuite: CaseFile = {
  brief: [
    "A marketing analytics suite that turns email-campaign and SEO data into decisions: when to send, which segments engage, where readers are, how search traffic and rankings move. The designs, from Figma, called for visualisations that off-the-shelf chart libraries simply don't ship.",
    "I built the Email and SEO dashboards end to end, and the custom chart library behind them.",
  ],
  techniques: [
    {
      title: "An interactive world map from raw geography",
      body: "The map is built from TopoJSON converted to GeoJSON and drawn with a memoized d3-geo Mercator projection. Clicking a country — on the map or in the legend — projects that country's geographic bounds into screen space and anchors a radial-meter callout right on it.",
    },
    {
      title: "A library of custom chart primitives",
      body: "Where the charting library fell short, I built the pieces: a send-time × engagement heatmap whose colour intensity and text contrast are injected functions, grouped and horizontal bars with custom axis ticks and tooltips, line and curved-line trends, radial meters and shared chart navigation.",
      points: [
        "Each primitive is data-agnostic and reused across metrics and dashboards",
        "Tooltips adapt their placement for the last bars in a series",
      ],
    },
    {
      title: "Charts that stay legible on any screen",
      body: "Rather than squashing a year of bars onto a phone, paginated charts window their series client-side: a responsive pagination hook picks how much to show per breakpoint, the chart renders that window, and shared navigation pages through it. A shared viewport provider owns a single debounced resize listener that every chart reads from.",
    },
    {
      title: "Design fidelity enforced in code",
      body: "A typed ColorTheme and spacing scale replace ad-hoc values, Figma icons were rebuilt as typed SVG components, and the SEO dashboard went through a full interaction-state pass — hover, focus and disabled — so the build matches the design in every state, not just at rest.",
    },
    {
      title: "A layered component architecture",
      body: "Presentational components never fetch, data-bound components never style, and pages only compose — so a chart's rendering, its data and its placement change independently.",
    },
  ],
  results: [
    {
      value: "2",
      countTo: 2,
      label: "Figma-faithful dashboards — Email and SEO — built end to end",
      source: "97 of 98 commits across both dashboards",
    },
    {
      value: "~2.9k",
      label: "lines of custom chart primitives — map, heatmap, bars, trends, meters",
      source: "Charts library in the Email dashboard",
    },
    {
      value: "0",
      label: "layer violations in the SEO dashboard — pages never reach past their layer",
      source: "Component imports audit",
    },
  ],
  arsenal: {
    Frontend: ["React 19", "TypeScript", "Refine", "Vite", "Tailwind v4"],
    Visualisation: ["d3-geo", "TopoJSON", "react-simple-maps", "Recharts"],
    UI: ["Radix / shadcn", "Typed design tokens"],
  },
  squad: {
    role: "Frontend engineer (freelance)",
    team: "Me on the dashboards",
    contribution: "Both dashboards, the chart library, the token system and the component architecture",
    dates: "Oct 2025 — Mar 2026",
  },
  fieldNotes: [
    "Building primitives instead of one-off charts meant the second dashboard reused the first one's library.",
    "Next: keyboard navigation for the map and visual-regression tests for the chart library.",
  ],
};

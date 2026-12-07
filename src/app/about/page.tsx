import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { OriginTimeline } from "@/components/about/OriginTimeline";
import { InterestsGrid } from "@/components/about/InterestsGrid";
import { Creed } from "@/components/about/Creed";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = {
  title: "About — Origin Story",
  description:
    "From the academy at Ilorin to sole backend engineer and frontend lead — the origin story of Oluwatobi 'Obito' Abayomi.",
};

export default function AboutPage() {
  return (
    <div id="content">
      <PageHero
        kanji="起源"
        chapter="第二章"
        eyebrow="chapter 02 — origin story"
        title="Every shinobi has an origin."
        lead="Oluwatobi Abayomi — Obito to the village — is a frontend and fullstack engineer from Lagos who builds the parts of a system where being wrong is expensive: access control, money movement, and the line between deterministic code and model output. He'd rather the system make the wrong thing impossible than document that it's discouraged. This is how the training arc went."
        motif="bg-seigaiha"
      />
      <OriginTimeline />
      <InterestsGrid />
      <Creed />
      <CTABand
        title="Origin read. Ready for the current arc?"
        lead="The skills page shows what all that training produced — or jump straight to the mission board."
        ctaLabel="Open the arsenal"
        ctaHref="/skills"
      />
    </div>
  );
}

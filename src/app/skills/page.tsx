import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ArchetypeGrid } from "@/components/skills/ArchetypeGrid";
import { InterestsStrip } from "@/components/home/InterestsStrip";
import { CTABand } from "@/components/ui/CTABand";

export const metadata: Metadata = {
  title: "Skills — The Arsenal",
  description:
    "The jutsu library: React, TypeScript, Next.js, NestJS and more — every discipline channeled through the anime character who mastered it.",
};

export default function SkillsPage() {
  return (
    <div id="content">
      <PageHero
        kanji="術"
        chapter="第三章"
        eyebrow="chapter 03 — the arsenal"
        title="Ten disciplines. Ten masters."
        lead="Every skill here was trained on production work — then filed under the character whose whole story is that skill. Each file lists the missions that prove it, and ends with the character's own words — or ours, in their voice."
        motif="bg-grid"
      />
      <ArchetypeGrid />
      <InterestsStrip />
      <CTABand
        title="Techniques are nothing without missions."
        lead="See the arsenal deployed on real assignments — multi-tenant SaaS, fintech ledgers, an AI sales bot and national portals."
        ctaLabel="Browse the mission board"
        ctaHref="/projects"
      />
    </div>
  );
}

import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { MissionBoard } from "@/components/projects/MissionBoard";
import { CTABand } from "@/components/ui/CTABand";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects — Mission Board",
  description: `${projects.length} missions, ranked S to B: a multi-tenant real-estate platform, a crypto wallet backend, an AI sales bot, national tax portals and more. Declassify the dossiers.`,
};

export default function ProjectsPage() {
  return (
    <div id="content">
      <PageHero
        kanji="任務"
        chapter="第四章"
        eyebrow="chapter 04 — mission board"
        title="Missions, ranked and filed."
        lead="Every dossier here is a real engagement — fintech backends, multi-tenant SaaS, government portals, marketplaces. Filter by rank, then declassify the ones that interest you."
        motif="bg-scanlines"
      />
      <MissionBoard />
      <CTABand
        title="Your project could be the next S-rank."
        lead="If the mission board convinced you, the summoning scroll is the final chapter."
      />
    </div>
  );
}

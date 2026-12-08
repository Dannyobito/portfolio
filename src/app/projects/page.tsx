import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { MissionBoard } from "@/components/projects/MissionBoard";
import { TrainingGrounds } from "@/components/projects/TrainingGrounds";
import { CTABand } from "@/components/ui/CTABand";
import { projects, toMissionSummary } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects — Mission Board",
  description: `${projects.length} missions, ranked S to B: an event-ticketing platform, a multi-tenant real-estate platform, a crypto wallet backend, an AI sales assistant, national tax portals and more. Declassify the dossiers, then open the full files.`,
};

export default function ProjectsPage() {
  return (
    <div id="content">
      <PageHero
        kanji="任務"
        chapter="第四章"
        eyebrow="chapter 04 — mission board"
        title="Missions, ranked and filed."
        lead="Every dossier is a real engagement — products where being wrong is expensive: money, access, national-scale traffic. Filter by rank, declassify a card, then open the full file for the whole story."
        motif="bg-scanlines"
      />
      <MissionBoard missions={projects.map(toMissionSummary)} />
      <TrainingGrounds />
      <CTABand
        title="Your project could be the next S-rank."
        lead="If the mission board convinced you, the summoning scroll is the final chapter."
      />
    </div>
  );
}

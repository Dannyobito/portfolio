import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { CaseFileHeader } from "@/components/case-file/CaseFileHeader";
import { MissionBrief } from "@/components/case-file/MissionBrief";
import { Techniques } from "@/components/case-file/Techniques";
import { BountyLedger } from "@/components/case-file/BountyLedger";
import { ArsenalAndNotes } from "@/components/case-file/ArsenalAndNotes";
import { CaseFileNav } from "@/components/case-file/CaseFileNav";
import { CTABand } from "@/components/ui/CTABand";
import { postForLogIds } from "@/lib/blog";
import { countWords } from "@/lib/blog-meta";
import { LogPose } from "@/components/effects/LogPose";

const filedProjects = projects.filter((p) => p.caseFile);

/** Only missions with a full file get a page; anything else falls into the 404 genjutsu. */
export const dynamicParams = false;

export function generateStaticParams() {
  return filedProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) return {};

  return {
    title: `${project.title} — Case File`,
    description: `${project.briefing} ${project.bounty}.`,
  };
}

export default async function CaseFilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project?.caseFile) notFound();

  const { caseFile } = project;
  const index = filedProjects.findIndex((p) => p.slug === slug);

  // Results cite engineering logs ("Engineering log E-046, …"); if a post
  // writes one of them up, the ledger links to it.
  const logIds = caseFile.results.flatMap((result) => result.source.match(/E-\d{3}/g) ?? []);
  const log = await postForLogIds(logIds);

  // what a reader actually reads, for the log pose's "min left"
  const words = countWords(
    [
      ...caseFile.brief,
      ...caseFile.techniques.flatMap((t) => [t.title, t.body, ...(t.points ?? [])]),
      ...caseFile.results.map((r) => r.label),
      ...(caseFile.outcomes ?? []),
      ...caseFile.fieldNotes,
    ].join("\n\n")
  );

  return (
    <div id="content">
      <CaseFileHeader project={project} />
      <div id="case-file-body">
        <MissionBrief caseFile={caseFile} />
        <Techniques techniques={caseFile.techniques} />
        <BountyLedger results={caseFile.results} outcomes={caseFile.outcomes} log={log} />
        <ArsenalAndNotes arsenal={caseFile.arsenal} fieldNotes={caseFile.fieldNotes} />
      </div>
      <LogPose targetId="case-file-body" words={words} />
      <CaseFileNav previous={filedProjects[index - 1]} next={filedProjects[index + 1]} />
      <CTABand
        title="Want a mission like this on your board?"
        lead="The summoning scroll is open — tell me what you're building and what's at stake."
      />
    </div>
  );
}

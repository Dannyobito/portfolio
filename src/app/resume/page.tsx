import type { Metadata } from "next";
import Link from "next/link";
import { resume, resumePdf } from "@/data/resume";
import { site, socials } from "@/data/site";
import type { ResumeProject } from "@/types";

export const metadata: Metadata = {
  title: "Résumé",
  description: `The résumé of ${site.fullName} — ${resume.headline}. Read it here or download the PDF.`,
};

function DownloadButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={resumePdf.href}
      download={resumePdf.downloadAs}
      className={`group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-crimson px-5 py-2.5 text-sm font-bold text-[#f6f1e6] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-crimson/25 dark:text-bg-deep ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 -left-full w-1/2 -skew-x-[24deg] bg-white/20 transition-transform duration-700 ease-out group-hover/btn:translate-x-[320%]"
      />
      Download PDF <span aria-hidden="true">↓</span>
    </a>
  );
}

/** Section title: a crimson kanji seal, the label, and a rule running to the edge. */
function SheetHeading({ kanji, children }: { kanji: string; children: React.ReactNode }) {
  return (
    <h2 className="mb-6 flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.25em] text-faint">
      <span className="kanji text-lg normal-case tracking-normal text-crimson">{kanji}</span>
      {children}
      <span className="h-px flex-1 bg-line-strong" aria-hidden="true" />
    </h2>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[0.9375rem] leading-relaxed">
          <span className="mt-[0.7em] size-1.5 shrink-0 rotate-45 bg-crimson" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Project({ project, dates }: { project: ResumeProject; dates?: string }) {
  return (
    <div className="mt-5 first:mt-4">
      <div className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
        <h4 className="font-black tracking-tight">
          {project.slug ? (
            <Link
              href={`/projects/${project.slug}`}
              className="underline decoration-line-strong decoration-2 underline-offset-4 transition-colors hover:text-crimson hover:decoration-crimson"
            >
              {project.name}
            </Link>
          ) : (
            project.name
          )}
          <span className="font-normal text-faint"> — {project.blurb}</span>
        </h4>
        {dates && <p className="shrink-0 font-mono text-xs text-faint">{dates}</p>}
      </div>
      <Bullets items={project.bullets} />
    </div>
  );
}

export default function ResumePage() {
  const contacts = [
    { label: site.email, href: `mailto:${site.email}` },
    ...socials
      .filter((s) => s.label === "LinkedIn" || s.label === "GitHub")
      .map((s) => ({ label: s.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), href: s.href })),
  ];

  return (
    <div id="content" className="bg-seigaiha relative pb-24 pt-32 sm:pt-40">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* the scroll's label */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-faint">
            <span className="kanji text-base normal-case tracking-normal text-crimson">巻物</span>
            <span className="h-px w-10 bg-line-strong" aria-hidden="true" />
            the full dossier
          </p>
          <DownloadButton />
        </div>

        <article className="relative border border-line-strong bg-surface px-5 py-9 shadow-xl shadow-black/5 sm:px-12 sm:py-12 dark:shadow-black/30">
          {/* crimson binding along the top edge, like a scroll's rod */}
          <span className="absolute inset-x-0 top-0 h-1 bg-crimson" aria-hidden="true" />

          <header>
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl">{site.fullName}</h1>
            <p className="mt-2 text-base font-bold text-crimson sm:text-lg">{resume.headline}</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-xs text-faint">
              {contacts.map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noreferrer noopener" : undefined}
                    className="underline decoration-line underline-offset-4 transition-colors hover:text-crimson hover:decoration-crimson"
                  >
                    {c.label}
                  </a>
                </li>
              ))}
              <li>{resume.availability}</li>
            </ul>
          </header>

          <section className="mt-10">
            <SheetHeading kanji="要約">Summary</SheetHeading>
            <p className="text-[0.9375rem] leading-relaxed">{resume.summary}</p>
          </section>

          <section className="mt-12">
            <SheetHeading kanji="経歴">Experience</SheetHeading>
            <div className="space-y-10">
              {resume.roles.map((role) => (
                <div key={`${role.company}-${role.dates}`} className="border-l-2 border-line pl-4 sm:pl-6">
                  <div className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="text-lg font-black leading-snug tracking-tight sm:text-xl">
                      {role.title}
                      <span className="text-faint"> · </span>
                      {role.company}
                      {role.terms && <span className="text-sm font-bold text-faint"> ({role.terms})</span>}
                    </h3>
                    <p className="mt-1 shrink-0 font-mono text-xs text-faint sm:mt-0 sm:text-right">
                      {role.dates}
                      <span className="block">{role.location}</span>
                    </p>
                  </div>
                  {role.intro && <p className="mt-2 text-sm italic text-faint">{role.intro}</p>}
                  {role.projects?.map((project) => <Project key={project.name} project={project} />)}
                  {role.bullets && <Bullets items={role.bullets} />}
                </div>
              ))}

              <div className="border-l-2 border-line pl-4 sm:pl-6">
                <h3 className="text-lg font-black tracking-tight sm:text-xl">Earlier experience</h3>
                <ul className="mt-3 space-y-2.5">
                  {resume.earlier.map((e) => (
                    <li key={e.role} className="text-[0.9375rem] leading-relaxed">
                      <span className="font-bold">{e.role}</span>
                      <span className="font-mono text-xs text-faint"> · {e.dates}</span>
                      {e.note && <span className="block text-faint">{e.note}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="mt-12">
            <SheetHeading kanji="計画">Projects</SheetHeading>
            {resume.projects.map((project) => (
              <Project key={project.name} project={project} dates={project.dates} />
            ))}
          </section>

          <section className="mt-12">
            <SheetHeading kanji="技">Skills</SheetHeading>
            <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-[11rem_1fr]">
              {resume.skills.map((s) => (
                <div key={s.label} className="contents">
                  <dt className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-faint sm:pt-1">
                    {s.label}
                  </dt>
                  <dd className="mb-2 text-[0.9375rem] leading-relaxed sm:mb-0">{s.items}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-12">
            <SheetHeading kanji="学">Education</SheetHeading>
            <div className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
              <p className="text-[0.9375rem]">
                <span className="font-black">{resume.education.degree}</span>, {resume.education.school}
              </p>
              <p className="font-mono text-xs text-faint">{resume.education.dates}</p>
            </div>
          </section>
        </article>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/projects"
            className="font-mono text-xs uppercase tracking-[0.25em] text-faint underline decoration-line underline-offset-4 transition-colors hover:text-crimson"
          >
            ← every mission, declassified
          </Link>
          <DownloadButton />
        </div>
      </div>
    </div>
  );
}

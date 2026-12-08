"use client";

import { useRef, useState } from "react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export const RESUME_PATH = "/resume.pdf";
const DOWNLOAD_NAME = "Oluwatobi_Abayomi_Resume.pdf";

interface ResumeLinkProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * A link to the résumé that unrolls it in a viewer instead of dropping a
 * download on the visitor. Without JavaScript (or with a modifier-click) it
 * stays a plain link to the PDF. The PDF only loads once the viewer opens.
 */
export function ResumeLink({ children, className }: ResumeLinkProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const [inlinePdf, setInlinePdf] = useState(true);

  const open = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;

    if (modified) return;

    event.preventDefault();

    // Android Chrome and some in-app browsers can't render a PDF in a frame;
    // they get a cover with open/download instead of a blank box.
    setInlinePdf(navigator.pdfViewerEnabled !== false);
    setOpened(true);
    dialogRef.current?.showModal();
  };

  const close = () => dialogRef.current?.close();

  return (
    <>
      <a href={RESUME_PATH} onClick={open} className={className}>
        {children}
      </a>

      <dialog
        ref={dialogRef}
        aria-labelledby="resume-title"
        onClick={(event) => {
          // a click on the backdrop lands on the dialog element itself
          if (event.target === event.currentTarget) close();
        }}
        className={cn(
          "resume-dialog m-auto h-[min(92svh,1100px)] w-[min(94vw,900px)] max-h-none max-w-none",
          "overflow-hidden border border-line-strong bg-bg p-0 text-ink shadow-2xl shadow-black/40"
        )}
      >
        <div className="flex h-full flex-col">
          {/* the scroll's top rod */}
          <header className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line bg-bg-deep px-5 py-3.5">
            <div className="mr-auto min-w-0">
              <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-faint">
                <span className="kanji text-sm normal-case tracking-normal text-crimson">巻物</span>
                the full dossier
              </p>
              <h2 id="resume-title" className="truncate text-lg font-black tracking-tight">
                {site.fullName} — Résumé
              </h2>
            </div>

            {inlinePdf && (
              <>
                <a
                  href={RESUME_PATH}
                  download={DOWNLOAD_NAME}
                  className="inline-flex items-center gap-2 rounded-full bg-crimson px-4 py-2 text-xs font-bold text-[#f6f1e6] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-crimson/25 dark:text-bg-deep"
                >
                  Download PDF <span aria-hidden="true">↓</span>
                </a>
                <a
                  href={RESUME_PATH}
                  target="_blank"
                  rel="noopener"
                  className="hidden rounded-full border border-line-strong px-4 py-2 text-xs font-bold transition-colors hover:border-crimson hover:text-crimson sm:inline-flex"
                >
                  New tab ↗
                </a>
              </>
            )}
            <button
              type="button"
              onClick={close}
              aria-label="Close résumé"
              className="grid size-9 place-items-center rounded-full border border-line-strong text-faint transition-colors hover:border-crimson hover:text-crimson"
            >
              <span aria-hidden="true">✕</span>
            </button>
          </header>

          <div className="relative flex-1 bg-bg-deep">
            {opened && inlinePdf && (
              <iframe
                src={`${RESUME_PATH}#view=FitH`}
                title={`${site.fullName}'s résumé`}
                className="absolute inset-0 size-full"
              />
            )}

            {!inlinePdf && (
              <div className="bg-seigaiha grid h-full place-items-center p-8 text-center">
                <div className="max-w-xs">
                  <p className="kanji text-6xl text-crimson">巻</p>
                  <p className="mt-4 text-sm leading-relaxed text-faint">
                    This browser opens PDFs in its own viewer. Open the scroll there, or keep a copy.
                  </p>
                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={RESUME_PATH}
                      target="_blank"
                      rel="noopener"
                      className="rounded-full border border-line-strong px-5 py-2.5 text-sm font-bold transition-colors hover:border-crimson hover:text-crimson"
                    >
                      Open résumé ↗
                    </a>
                    <a
                      href={RESUME_PATH}
                      download={DOWNLOAD_NAME}
                      className="rounded-full bg-crimson px-5 py-2.5 text-sm font-bold text-[#f6f1e6] dark:text-bg-deep"
                    >
                      Download PDF ↓
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}

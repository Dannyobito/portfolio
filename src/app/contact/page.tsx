import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { WantedPoster } from "@/components/contact/WantedPoster";
import { SummonForm } from "@/components/contact/SummonForm";
import { Channels } from "@/components/contact/Channels";
import { Reveal } from "@/components/effects/Reveal";
import { KanjiBackdrop } from "@/components/effects/KanjiBackdrop";

export const metadata: Metadata = {
  title: "Contact — Send a Summon",
  description:
    "Recruiting for your squad or plotting a product? Summon Oluwatobi 'Obito' Abayomi — frontend/fullstack engineer in Lagos.",
};

export default function ContactPage() {
  return (
    <div id="content">
      <PageHero
        kanji="召喚"
        chapter="第五章"
        eyebrow="chapter 05 — the final chapter"
        title="Send a summon."
        lead="Hiring, collaborating, or contesting the best Naruto arc — every scroll gets read, and answered within a day. Currently open to frontend, fullstack and lead missions."
        motif="bg-seigaiha"
      />

      <section className="relative overflow-hidden py-8 pb-24 sm:pb-32">
        <KanjiBackdrop kanji="縁" className="-left-14 bottom-0" drift={-8} />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.3fr]">
            <Reveal>
              <WantedPoster />
            </Reveal>
            <Reveal delay={0.15}>
              <SummonForm />
            </Reveal>
          </div>
          <Reveal className="mt-12" delay={0.1}>
            <Channels />
          </Reveal>
        </div>
      </section>
    </div>
  );
}

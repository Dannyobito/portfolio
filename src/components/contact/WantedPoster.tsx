import Image from "next/image";
import { site } from "@/data/site";
import { projects } from "@/data/projects";
import { getPosts } from "@/lib/blog";

/** A One Piece style wanted poster — the recruiter-bait version. */
export async function WantedPoster() {
  const posts = await getPosts();
  const record = [
    { label: "missions", value: projects.length },
    { label: "s-rank", value: projects.filter((p) => p.rank === "S").length },
    { label: "deployed", value: projects.filter((p) => p.status === "deployed").length },
    { label: "intel", value: posts.length },
  ];

  return (
    <article className="bg-dots group relative overflow-hidden rounded-lg border-4 border-double border-line-strong bg-surface p-8 text-center transition-transform duration-500 hover:-rotate-1">
      <p className="font-mono text-3xl font-black tracking-[0.3em]">WANTED</p>
      <p className="mt-1 eyebrow">
        for excessive attention to detail
      </p>

      {/* the bounty portrait, stamped with the mark */}
      <div className="relative mx-auto mt-6 w-full max-w-56">
        <div className="relative aspect-square overflow-hidden border-4 border-double border-line-strong bg-bg-deep">
          <Image
            src="/images/profile.jpg"
            alt="Obito, masked, under a night sky — Oluwatobi's avatar"
            width={640}
            height={640}
            sizes="224px"
            className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
          />
          {/* printed-poster vignette */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 shadow-[inset_0_0_36px_rgba(0,0,0,0.5)]"
          />
        </div>
        <span
          aria-hidden="true"
          className="absolute -bottom-3 -right-3 -rotate-8 border-2 border-crimson bg-surface px-1.5 py-0.5 font-mono text-xs font-black text-crimson transition-transform duration-500 group-hover:rotate-3"
        >
          &lt;O/&gt;
        </span>
      </div>

      <p className="mt-6 text-2xl font-black tracking-tight">{site.fullName}</p>
      <p className="font-mono text-xs text-faint">alias: “{site.name}” · {site.role}</p>

      <div className="mt-5 border-t border-dashed border-line-strong pt-4">
        <p className="font-mono text-sm">
          <span className="text-ember">BOUNTY:</span>{" "}
          <span className="font-black tracking-wide">NEGOTIABLE</span>
        </p>
        <p className="mt-2 flex items-center justify-center gap-2 font-mono text-xs text-cyan">
          <span className="size-1.5 animate-pulse rounded-full bg-cyan" aria-hidden="true" />
          last seen: {site.location} — {site.availability}
        </p>
      </div>

      {/* the rap sheet — counted from the data, so it never goes stale */}
      <dl className="mt-5 grid grid-cols-4 gap-2 border-t border-dashed border-line-strong pt-4 font-mono">
        {record.map((entry) => (
          <div key={entry.label} className="flex flex-col-reverse">
            <dt className="text-[11px] uppercase tracking-wider text-faint">{entry.label}</dt>
            <dd className="text-lg font-black tabular-nums">{entry.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

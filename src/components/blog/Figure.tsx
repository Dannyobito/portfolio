import Image from "next/image";

/**
 * An image the post depends on, with a numbered caption:
 * `<Figure src="/images/blog/x.png" alt="…" width={1200} height={700} caption="…" />`.
 *
 * `alt` describes the picture for people who can't see it; `caption` says
 * what to notice. The "Fig. N" label is a CSS counter (.post-body), so
 * figures number themselves in reading order. Click opens the full image.
 */
export function Figure({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}) {
  return (
    <figure className="post-figure md:-mx-8">
      <a
        href={src}
        target="_blank"
        rel="noreferrer"
        title="Open full size"
        className="block overflow-hidden rounded-lg border border-line bg-bg-deep shadow-sm shadow-black/5 transition-colors hover:border-line-strong dark:shadow-black/30"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(min-width: 768px) 784px, 100vw"
          className="h-auto w-full"
        />
      </a>

      {caption && (
        <figcaption className="mt-3 flex items-baseline gap-3 text-sm leading-snug text-faint">
          <span aria-hidden="true" className="post-figure__label shrink-0 font-mono text-xs font-bold uppercase tracking-[0.2em]" />
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}

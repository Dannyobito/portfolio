import Image from "next/image";

/** An image with a caption: `<Figure src="/images/blog/x.png" alt="…" width={1200} height={700} caption="…" />`. */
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
    <figure>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 768px) 720px, 100vw"
        className="h-auto w-full rounded-lg border border-line"
      />
      {caption && <figcaption className="mt-2 font-mono text-xs text-faint">{caption}</figcaption>}
    </figure>
  );
}

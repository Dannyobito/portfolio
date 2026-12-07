import { cn } from "@/lib/utils";

/**
 * Sumi-e ink splatters — decorative brush accidents. Inherit color via
 * currentColor; position and tint with className.
 */
export function InkSplash({
  variant = 1,
  className,
}: {
  variant?: 1 | 2;
  className?: string;
}) {
  if (variant === 1) {
    // a heavy drop that landed flat, flicking up and to the right
    return (
      <svg viewBox="0 0 200 160" aria-hidden="true" className={cn("fill-current", className)}>
        <path d="M78 92c-16-4-26-16-24-31 2-16 17-27 35-28 12-1 22 3 31 10 8 7 19 8 27 3 4-2 9-1 10 3 2 5-2 8-6 10-10 6-13 14-10 25 3 12-3 23-15 28-13 6-27 3-36-7-4-5-7-10-12-13Z" />
        <path d="M146 38c5-3 11-6 17-6 3 0 5 3 3 6-3 5-9 7-15 8-4 1-8-5-5-8Z" opacity="0.85" />
        <circle cx="176" cy="26" r="5" opacity="0.8" />
        <circle cx="190" cy="44" r="3" opacity="0.65" />
        <circle cx="52" cy="126" r="6" opacity="0.75" />
        <path d="M36 118c-6 4-14 5-20 2-3-2-2-6 1-7 7-3 14-2 20 1 2 1 1 3-1 4Z" opacity="0.6" />
        <circle cx="112" cy="140" r="4" opacity="0.7" />
      </svg>
    );
  }
  // a sideways slash of ink, like a brush dragged too fast
  return (
    <svg viewBox="0 0 260 120" aria-hidden="true" className={cn("fill-current", className)}>
      <path d="M18 70c30-22 74-34 116-30 26 3 51 12 77 10 8-1 16-3 23-7 4-2 9 2 7 6-6 12-20 18-33 21-30 7-60-3-90-6-32-3-64 4-92 18-5 2-11-6-8-12Z" />
      <path d="M226 32c6-4 13-7 20-7 3 0 4 4 2 6-5 5-12 8-19 9-4 0-6-6-3-8Z" opacity="0.8" />
      <circle cx="248" cy="58" r="4" opacity="0.7" />
      <circle cx="30" cy="98" r="5" opacity="0.75" />
      <circle cx="12" cy="46" r="3" opacity="0.6" />
      <path d="M60 96c8-2 17-2 25 1 3 1 2 5-1 6-8 2-17 1-24-2-3-1-3-4 0-5Z" opacity="0.65" />
    </svg>
  );
}

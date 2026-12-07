import { cn } from "@/lib/utils";

/**
 * Infinite marquee strip. Content is rendered twice and translated -50%,
 * so the loop is seamless. Pauses on hover.
 */
export function Marquee({
  children,
  className,
  reverse = false,
}: {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
}) {
  return (
    <div
      className={cn(
        "group/marquee overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]",
        className
      )}
    >
      <div
        className={cn(
          "animate-marquee flex w-max items-center gap-10 pr-10 group-hover/marquee:[animation-play-state:paused]",
          reverse && "direction-reverse [animation-direction:reverse]"
        )}
      >
        <div className="flex shrink-0 items-center gap-10" aria-hidden={false}>
          {children}
        </div>
        <div className="flex shrink-0 items-center gap-10" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

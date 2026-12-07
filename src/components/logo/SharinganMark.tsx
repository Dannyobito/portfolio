import { cn } from "@/lib/utils";

/**
 * Static Mangekyō mark — the same blade geometry the animated canvas logo
 * resolves into, extracted as SVG for the dock, footer and favicons.
 */
export function SharinganMark({
  className,
  spin = false,
}: {
  className?: string;
  /** Spin slowly (used on hover targets via group-hover elsewhere). */
  spin?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 300 300"
      aria-hidden="true"
      className={cn("size-6", spin && "animate-spin-slow", className)}
    >
      <defs>
        <radialGradient id="sharingan-iris" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#660000" />
          <stop offset="60%" stopColor="#c30000" />
          <stop offset="100%" stopColor="#a00000" />
        </radialGradient>
      </defs>
      <circle cx="150" cy="150" r="145" fill="url(#sharingan-iris)" stroke="#000" strokeWidth="10" />
      {[0, 120, 240].map((deg) => (
        <g key={deg} transform={`rotate(${deg} 150 150)`} fill="#000">
          <path d="M107.5,150 C110,100 130,20 150,0 C170,20 190,100 192.5,150 C168,150 132,150 107.5,150 Z" />
          <path d="M250.2,181.2 C261.8,142 250.4,46.8 157.4,10 C154.9,31.7 161.1,51.3 178.8,67.3 C216.6,76 258.3,118.6 244.6,175.2 C224.9,193.2 242.3,203.3 250.2,181.2 Z" />
        </g>
      ))}
      <circle cx="150" cy="150" r="28" fill="#a00000" stroke="#000" strokeWidth="6" />
    </svg>
  );
}

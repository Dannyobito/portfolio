import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
  onClick?: () => void;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-crimson text-[#f6f1e6] dark:text-bg-deep border border-transparent hover:shadow-lg hover:shadow-crimson/25 hover:-translate-y-0.5",
  outline:
    "border border-line-strong text-ink hover:border-crimson hover:text-crimson hover:-translate-y-0.5",
  ghost: "border border-transparent text-faint hover:text-ink hover:bg-surface",
};

/**
 * CTA button with a katana-shine sweep on hover. Renders a Link when href
 * is given, a real button otherwise.
 */
export function Button({
  children,
  href,
  variant = "primary",
  className,
  external,
  type = "button",
  onClick,
}: ButtonProps) {
  const classes = cn(
    "group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3",
    "text-sm font-bold tracking-wide transition-all duration-300",
    variants[variant],
    className
  );

  const shine = (
    <span
      aria-hidden="true"
      className="absolute inset-y-0 -left-full w-1/2 -skew-x-[24deg] bg-white/20 transition-transform duration-700 ease-out group-hover/btn:translate-x-[320%]"
    />
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noreferrer noopener" className={classes}>
          {shine}
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {shine}
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {shine}
      {children}
    </button>
  );
}

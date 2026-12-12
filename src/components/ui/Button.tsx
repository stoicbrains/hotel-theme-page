import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/motion";

type Variant = "solid" | "outline" | "light" | "text";

const variants: Record<Variant, string> = {
  solid: "bg-ink text-paper hover:bg-graphite",
  outline: "border border-ink text-ink hover:bg-ink hover:text-paper",
  light: "border border-white/70 text-white hover:bg-white hover:text-ink",
  text: "px-0! text-ink link-underline",
};

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** opens in a new tab: use for every external booking link */
  external?: boolean;
};

export function Button({ href, children, variant = "solid", className, external }: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-3 px-7 py-4 text-eyebrow uppercase whitespace-nowrap transition-colors duration-(--duration-base) ease-out-expo",
    variants[variant],
    className,
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        <span aria-hidden>↗</span>
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

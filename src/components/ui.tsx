import type { CSSProperties, ReactNode } from "react";
import { useReveal } from "../lib/reveal";
import { cn } from "../utils/cn";

/* ------------------------------------------------------------------ Marker */

type MarkerProps = {
  children: ReactNode;
  /** word: one short word, phrase: two or three words, swipe: small UI text, badge: a padded tag */
  stroke?: "word" | "phrase" | "swipe" | "badge";
  className?: string;
};

/** A yellow highlighter stroke behind a word. Inside a <Reveal> it draws itself on scroll. */
export function Marker({ children, stroke = "word", className }: MarkerProps) {
  return (
    <span className="marker-draw">
      <span className={cn("marker", className)} data-stroke={stroke}>
        <span aria-hidden="true" className="marker-ink" />
        {children}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ Reveal */

type RevealProps = {
  children: ReactNode;
  as?: "div" | "li" | "article";
  /** Milliseconds, for staggering siblings */
  delay?: number;
  className?: string;
  id?: string;
};

export function Reveal({ children, as = "div", delay = 0, className, id }: RevealProps) {
  const ref = useReveal<HTMLDivElement>();
  const Tag = as as "div";
  return (
    <Tag ref={ref} id={id} className={className} style={{ "--delay": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/* ------------------------------------------------------------------ Button */

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  size?: "sm" | "md" | "lg";
  icon?: ReactNode;
  className?: string;
};

const isExternal = (href: string) => href.startsWith("http");

export function ButtonLink({
  href,
  children,
  variant = "solid",
  size = "md",
  icon,
  className,
}: ButtonLinkProps) {
  const external = isExternal(href);
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={cn(
        "inline-flex items-center justify-center rounded-button font-bold whitespace-nowrap transition-[background-color,color,box-shadow,transform] duration-200 active:translate-y-px",
        size === "sm" && "h-11 gap-2 px-4 text-[0.9375rem]",
        size === "md" && "h-14 gap-2.5 px-6 text-[1.0625rem]",
        size === "lg" && "h-16 gap-3 px-7 text-lg sm:h-[4.5rem] sm:px-9 sm:text-xl",
        variant === "solid" &&
          "bg-ink text-white hover:bg-ink-lift",
        variant === "solid" && size !== "sm" && "shadow-[0_14px_26px_-16px_rgb(15_23_42/0.75)]",
        variant === "outline" &&
          "bg-white text-ink inset-ring-2 inset-ring-ink hover:bg-ink hover:text-white",
        className,
      )}
    >
      {icon}
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/* -------------------------------------------------------------------- Logo */

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true" focusable="false">
        <path
          d="M5.200 3.500h21.600L30 12.500a3.500 3.500 0 0 1-7 0 3.500 3.500 0 0 1-7 0 3.500 3.500 0 0 1-7 0 3.500 3.500 0 0 1-7 0z"
          fill="currentColor"
        />
        <path
          d="M5.500 14.500V26A1.500 1.500 0 0 0 7 27.500h18a1.500 1.500 0 0 0 1.500-1.500V14.500"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
      </svg>
      <span className="text-[1.0625rem] leading-[1.02] font-black tracking-[-0.035em] whitespace-nowrap sm:text-xl">
        Main Street <br className="min-[430px]:hidden" />
        Sites
      </span>
    </span>
  );
}

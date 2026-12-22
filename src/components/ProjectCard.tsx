import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Project } from "../data/portfolio";
import { cn } from "../utils/cn";
import { ArrowLeftIcon, ArrowRightIcon, LockIcon } from "./icons";

function ArrowButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-12 place-items-center rounded-full bg-white inset-ring-2 inset-ring-ink transition-colors duration-200 hover:bg-ink hover:text-white active:translate-y-px"
    >
      {children}
    </button>
  );
}

/** A browser window whose viewport is a swipeable carousel of 16:10 screenshots. */
export function ProjectCard({ project }: { project: Project }) {
  const { name, category, screens } = project;
  const track = useRef<HTMLDivElement>(null);
  const heading = useRef<number | null>(null); // the slide a button press is travelling to
  const [index, setIndex] = useState(0);

  const goTo = (next: number) => {
    const el = track.current;
    if (!el) return;
    const i = (next + screens.length) % screens.length;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    heading.current = i;
    setIndex(i);
    el.scrollTo({ left: i * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const position = el.scrollLeft / el.clientWidth;
    if (heading.current !== null) {
      if (Math.abs(position - heading.current) > 0.02) return;
      heading.current = null;
    }
    setIndex(Math.round(position));
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    goTo(index + (event.key === "ArrowRight" ? 1 : -1));
  };

  const releaseHeading = () => {
    heading.current = null;
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label={`${name}: website screens`}
      className="overflow-hidden rounded-card bg-white shadow-lift ring-1 ring-rule"
    >
      {/* Browser bar */}
      <div className="flex h-11 items-center gap-3 border-b border-rule px-3.5 sm:h-12 sm:gap-4 sm:px-5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-ink/20" />
          <span className="size-2.5 rounded-full bg-ink/20" />
          <span className="size-2.5 rounded-full bg-ink/20" />
        </div>
        <div
          className="flex h-7 min-w-0 flex-1 items-center gap-1.5 rounded-md bg-ink/[0.06] px-3 text-[0.8125rem] font-semibold sm:h-8 sm:max-w-md sm:text-sm"
          aria-hidden="true"
        >
          <LockIcon width={13} height={13} strokeWidth={2.6} className="shrink-0" />
          <span className="truncate">{name}</span>
        </div>
        <div className="ml-auto text-sm font-bold whitespace-nowrap tabular-nums" aria-live="polite">
          <span className="sr-only">Screen </span>
          {index + 1}
          <span aria-hidden="true"> / </span>
          <span className="sr-only"> of </span>
          {screens.length}
        </div>
      </div>

      {/* Viewport */}
      <div
        ref={track}
        tabIndex={0}
        role="group"
        aria-label="Screens. Use the left and right arrow keys to browse."
        onScroll={onScroll}
        onKeyDown={onKeyDown}
        onPointerDown={releaseHeading}
        onWheel={releaseHeading}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain bg-ink/[0.06] focus-visible:-outline-offset-4"
      >
        {screens.map((src, i) => (
          <div
            key={src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${screens.length}`}
            className="w-full shrink-0 snap-center snap-always"
          >
            <img
              src={src}
              alt={`${name} website, screen ${i + 1} of ${screens.length}`}
              width={1600}
              height={1000}
              decoding={i === 0 ? "sync" : "async"}
              draggable={false}
              className="block aspect-[16/10] h-auto w-full object-cover object-top"
            />
          </div>
        ))}
      </div>

      {/* Caption and controls */}
      <div className="flex flex-col gap-4 border-t border-rule p-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-7 sm:py-6">
        <div>
          <h3 className="text-2xl leading-[1.08] font-extrabold tracking-[-0.035em] sm:text-[1.75rem]">
            {name}
          </h3>
          <p className="mt-1.5 text-base text-ink-soft sm:text-[1.0625rem]">{category}</p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div role="group" aria-label="Choose a screen" className="-ml-1.5 flex sm:ml-0">
            {screens.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`Show screen ${i + 1} of ${screens.length}`}
                aria-current={i === index}
                onClick={() => goTo(i)}
                className="group grid h-11 w-7 place-items-center rounded-md"
              >
                <span
                  className={cn(
                    "h-2.5 rounded-full transition-[width,background-color] duration-300",
                    i === index ? "w-6 bg-ink" : "w-2.5 bg-ink/50 group-hover:bg-ink",
                  )}
                />
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <ArrowButton label={`Previous ${name} screen`} onClick={() => goTo(index - 1)}>
              <ArrowLeftIcon />
            </ArrowButton>
            <ArrowButton label={`Next ${name} screen`} onClick={() => goTo(index + 1)}>
              <ArrowRightIcon />
            </ArrowButton>
          </div>
        </div>
      </div>
    </section>
  );
}

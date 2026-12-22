import type { ReactNode } from "react";
import { SearchIcon } from "./icons";
import { Marker, Reveal } from "./ui";

/** What people nearby actually type, with the useful part highlighted. */
function SearchNotes() {
  const searches = [
    ["dentist open", "saturday"],
    ["barber", "near me"],
    ["pizza", "pickup tonight"],
  ];
  return (
    <ul className="divide-y divide-rule">
      {searches.map(([start, key]) => (
        <li key={key} className="flex h-11 items-center gap-3 text-[1.0625rem]">
          <SearchIcon width={18} height={18} className="shrink-0 text-ink-soft" />
          <span>
            {start}{" "}
            <Marker stroke="swipe" className="ml-1 font-bold">
              {key}
            </Marker>
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Four pages, drawn taller as the scope grows. */
function ScopeScale() {
  const tiers: [string, number][] = [
    ["$250", 1],
    ["$500", 3],
    ["$1,200", 5],
    ["$3,000+", 8],
  ];
  return (
    <div className="flex h-33 items-end gap-3">
      {tiers.map(([price, sections]) => (
        <div key={price} className="flex-1">
          <div className="overflow-hidden rounded-[5px] border-2 border-ink">
            <div className="h-2 bg-ink" />
            <div className="grid gap-[3px] p-1">
              {Array.from({ length: sections }, (_, i) => (
                <div key={i} className="h-1.5 rounded-[1px] bg-ink/15" />
              ))}
            </div>
          </div>
          <div className="mt-2 text-sm font-extrabold tracking-[-0.02em] whitespace-nowrap">{price}</div>
        </div>
      ))}
    </div>
  );
}

/** The handover, itemised. */
function Handover() {
  const items = [
    ["Your website", "Yours"],
    ["Your content", "Yours"],
    ["14 days of support", "Included"],
  ];
  return (
    <ul className="divide-y divide-rule">
      {items.map(([item, status]) => (
        <li key={item} className="flex h-11 items-center justify-between gap-4 pr-2 text-[1.0625rem]">
          {item}
          <Marker stroke="swipe" className="font-bold">
            {status}
          </Marker>
        </li>
      ))}
    </ul>
  );
}

const REASONS: { title: ReactNode; body: string; sketch: ReactNode }[] = [
  {
    title: "Research-Driven Custom Design",
    body: "We start with your market: who you compete with, who your customers are and what they type into Google. Then we design around it.",
    sketch: <SearchNotes />,
  },
  {
    title: (
      <>
        Flexible Scope <span className="whitespace-nowrap">($250 – $3,000+)</span>
      </>
    ),
    body: "Start with a single page or go all the way to a multi-location site. Prices are listed below, so you know the cost before you message us.",
    sketch: <ScopeScale />,
  },
  {
    title: "100% Ownership & Post-Launch Support",
    body: "The finished site is yours outright, and you get 14 days of free support after launch.",
    sketch: <Handover />,
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="wrap pb-24 lg:pb-40">
      <Reveal>
        <h2 className="display text-[clamp(2.75rem,7vw,6rem)]">
          Why We’re <Marker>Different</Marker>
        </h2>
      </Reveal>

      <ul className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-6">
        {REASONS.map((reason, i) => (
          <Reveal
            as="li"
            key={i}
            delay={i * 110}
            className="grid gap-7 rounded-card bg-white p-6 shadow-card ring-1 ring-rule sm:grid-cols-2 sm:items-center sm:gap-10 sm:p-8 lg:grid-cols-1 lg:content-start lg:items-start lg:gap-8"
          >
            <div aria-hidden="true">{reason.sketch}</div>
            <div>
              <h3 className="text-2xl leading-[1.1] font-extrabold tracking-[-0.03em] xl:text-[1.6875rem]">
                {reason.title}
              </h3>
              <p className="mt-3 text-[1.0625rem] leading-[1.55] text-ink-soft">{reason.body}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

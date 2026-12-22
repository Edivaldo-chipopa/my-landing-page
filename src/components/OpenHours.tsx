import { useEffect, useState } from "react";
import { cn } from "../utils/cn";

const SHOP_OPENS = 9;
const SHOP_CLOSES = 18;
const AXIS = ["12 AM", "6 AM", "Noon", "6 PM", "12 AM"];

/** The visitor's own clock, ticking over on the minute. */
function useNow() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setTimeout(
      () => setNow(new Date()),
      (60 - now.getSeconds()) * 1000 + 50,
    );
    return () => window.clearTimeout(id);
  }, [now]);
  return now;
}

function RowLabel({ name, open }: { name: string; open: boolean }) {
  return (
    <div className="leading-tight">
      <div className="text-[0.9375rem] font-extrabold tracking-[-0.015em] whitespace-nowrap">{name}</div>
      <div className={cn("text-sm whitespace-nowrap", open ? "font-bold" : "text-ink-soft")}>
        {open ? "Open now" : "Closed now"}
      </div>
    </div>
  );
}

/** One day, drawn to scale: a 9-to-6 shop against a website that is always open. */
export function OpenHours({ className }: { className?: string }) {
  const now = useNow();
  const hours = now.getHours() + now.getMinutes() / 60;
  const shopIsOpen = hours >= SHOP_OPENS && hours < SHOP_CLOSES;
  const time = now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
  const position = `${(hours / 24) * 100}%`;

  return (
    <figure className={cn("rounded-card bg-white p-5 shadow-card ring-1 ring-rule sm:p-7", className)}>
      <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 sm:gap-x-6">
        <div className="grid grid-rows-2 gap-2.5 pt-9 pb-6">
          <div className="flex items-center">
            <RowLabel name="Your shop" open={shopIsOpen} />
          </div>
          <div className="flex items-center">
            <RowLabel name="Your website" open />
          </div>
        </div>

        <div
          role="img"
          aria-label="One day to scale: a shop is open from 9 AM to 6 PM, a website is open for all 24 hours."
          className="relative pt-9"
        >
          <div className="relative h-12 rounded-[3px] bg-ink/[0.07]">
            <div
              className="absolute inset-y-0 rounded-[3px] bg-ink"
              style={{
                left: `${(SHOP_OPENS / 24) * 100}%`,
                width: `${((SHOP_CLOSES - SHOP_OPENS) / 24) * 100}%`,
              }}
            />
          </div>
          <div className="day-stroke -mx-1 mt-2.5 h-12" />

          {/* Now */}
          <div
            className="absolute top-7 bottom-6 w-0.5 -translate-x-1/2 bg-ink ring-2 ring-white"
            style={{ left: position }}
          />
          <div
            className="absolute top-0 -translate-x-1/2 rounded-md bg-ink px-2 py-1 text-[0.8125rem] leading-tight font-bold whitespace-nowrap text-white tabular-nums"
            style={{ left: `clamp(2.1rem, ${position}, calc(100% - 2.1rem))` }}
          >
            {time}
          </div>

          <div className="mt-2 flex h-4 justify-between text-xs leading-4 font-semibold text-ink-soft">
            {AXIS.map((label, i) => (
              <span key={i} className={cn((i === 1 || i === 3) && "max-[26rem]:hidden")}>
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <figcaption className="mt-5 border-t border-rule pt-4 text-base leading-snug sm:mt-6">
        <strong className="font-extrabold">A 9-to-6 shop is closed 15 hours a day.</strong> Your website
        covers them.
      </figcaption>
    </figure>
  );
}

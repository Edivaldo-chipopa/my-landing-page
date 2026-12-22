import { PACKAGES } from "../data/site";
import { cn } from "../utils/cn";
import { CheckIcon } from "./icons";
import { ButtonLink, Marker, Reveal } from "./ui";

export function Pricing() {
  return (
    <section id="pricing" className="wrap pb-24 lg:pb-40">
      <Reveal>
        <h2 className="display max-w-[14ch] text-[clamp(2.75rem,7vw,6rem)]">
          Flexible Packages for Every Stage
        </h2>
        <p className="mt-6 max-w-[38rem] text-lg leading-normal lg:mt-8 lg:text-xl">
          Every business has different goals. Choose the package that fits your{" "}
          <span className="whitespace-nowrap">stage—</span>all backed by secure card checkout:
        </p>
      </Reveal>

      {/* Subgrid keeps names, prices, lists and buttons on shared lines across the cards */}
      <ul className="mt-12 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:mt-16 min-[68rem]:grid-cols-4">
        {PACKAGES.map((pkg, i) => (
          <Reveal
            as="li"
            key={pkg.name}
            delay={i * 90}
            className={cn(
              "relative row-span-5 grid grid-rows-subgrid gap-y-0 rounded-card bg-white p-6 lg:p-7 min-[68rem]:p-6",
              pkg.popular ? "shadow-lift ring-3 ring-ink" : "shadow-card ring-1 ring-rule",
            )}
          >
            <h3 className="text-xl leading-tight font-extrabold tracking-[-0.025em]">
              {pkg.name}
              {pkg.popular && (
                <span className="absolute -top-3.5 left-9 block -rotate-2 text-[0.9375rem] leading-7 tracking-[-0.01em]">
                  <Marker stroke="badge">Most Popular</Marker>
                </span>
              )}
            </h3>

            <p className="mt-6">
              <span className="block text-6xl leading-[0.9] font-black tracking-[-0.055em]">{pkg.price}</span>
              <span className="mt-2.5 block font-semibold text-ink-soft">One-time</span>
            </p>

            <p className="mt-4 text-[1.0625rem] leading-snug text-ink-soft">{pkg.description}</p>

            <ul className="mt-6 grid content-start gap-3 border-t border-rule pt-6">
              {pkg.features.map((feature) => (
                <li key={feature} className="grid grid-cols-[1.25rem_minmax(0,1fr)] gap-2.5 leading-snug">
                  <CheckIcon width={18} height={18} strokeWidth={3} className="mt-[0.15em]" />
                  {feature}
                </li>
              ))}
            </ul>

            <ButtonLink
              href={pkg.checkoutUrl}
              variant={pkg.popular ? "solid" : "outline"}
              className="mt-8 w-full px-3 text-base"
            >
              Get Started — {pkg.price}
            </ButtonLink>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

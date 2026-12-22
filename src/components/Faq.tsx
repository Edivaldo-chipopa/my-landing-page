import { useState } from "react";
import { FAQS, INSTAGRAM_URL } from "../data/site";
import { cn } from "../utils/cn";
import { PlusIcon } from "./icons";
import { Reveal } from "./ui";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="wrap pb-24 lg:pb-40">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="display text-[clamp(2.75rem,7vw,6rem)] lg:text-[5rem] xl:text-[5.5rem]">
            Common Questions
          </h2>
          <p className="mt-5 text-lg leading-normal lg:mt-7">
            Something else on your mind?{" "}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-1 font-bold whitespace-nowrap underline decoration-marker decoration-3 underline-offset-4 hover:decoration-ink"
            >
              Send us a DM
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </Reveal>

        <Reveal delay={100} className="border-t-3 border-ink">
          {FAQS.map((faq, i) => {
            const open = i === openIndex;
            return (
              <div key={faq.question} className="border-b border-rule">
                <h3>
                  <button
                    type="button"
                    id={`faq-question-${i}`}
                    aria-expanded={open}
                    aria-controls={`faq-answer-${i}`}
                    onClick={() => setOpenIndex(open ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-xl leading-tight font-extrabold tracking-[-0.025em] sm:py-6 sm:text-2xl"
                  >
                    {faq.question}
                    <span
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-full transition-[background-color,rotate] duration-300 ease-settle",
                        open ? "rotate-45 bg-marker" : "bg-ink/[0.07]",
                      )}
                    >
                      <PlusIcon width={20} height={20} strokeWidth={2.8} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-answer-${i}`}
                  role="region"
                  aria-labelledby={`faq-question-${i}`}
                  className={cn(
                    "grid transition-[grid-template-rows,visibility] duration-400 ease-settle",
                    open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[40rem] pr-8 pb-7 text-[1.0625rem] leading-[1.6] text-ink-soft sm:pr-16 sm:text-lg sm:leading-[1.6]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";

/**
 * Scroll reveal as progressive enhancement.
 *
 * Everything on the page is visible by default. On the visitor's first scroll, anything still
 * below the fold is tucked away, then fades and slides up as it enters the viewport. If scrolling
 * never happens (link previews, crawlers, print), nothing is ever hidden.
 */

const targets = new Set<HTMLElement>();
let armed = false;
let observer: IntersectionObserver | null = null;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function tuckAway(el: HTMLElement) {
  if (!observer || el.dataset.reveal) return;
  if (el.getBoundingClientRect().top < window.innerHeight * 0.96) return;
  el.dataset.reveal = "wait";
  observer.observe(el);
}

function arm() {
  if (armed) return;
  armed = true;
  window.removeEventListener("scroll", arm);
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.reveal = "in";
        observer?.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -9% 0px", threshold: 0.01 },
  );

  targets.forEach(tuckAway);
}

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (targets.size === 0 && !armed) {
      window.addEventListener("scroll", arm, { passive: true });
    }
    targets.add(el);
    if (armed) tuckAway(el);

    return () => {
      targets.delete(el);
      observer?.unobserve(el);
    };
  }, []);

  return ref;
}

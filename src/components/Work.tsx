import { useEffect, useRef, useState } from "react";
import { PROJECTS } from "../data/portfolio";
import { cn } from "../utils/cn";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./ui";

/** Which project is crossing the middle of the viewport. */
function useProjectInView() {
  const list = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(PROJECTS[0].slug);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent((entry.target as HTMLElement).dataset.slug!);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    list.current?.querySelectorAll("[data-slug]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return { list, current };
}

export function Work() {
  const { list, current } = useProjectInView();

  return (
    <section id="work" className="wrap pb-24 lg:pb-40">
      <div className="grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14 xl:grid-cols-[18.500rem_minmax(0,1fr)] xl:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <h2 className="display text-[clamp(2.75rem,7vw,6rem)] lg:text-[5rem] xl:text-[5.5rem]">
              Recent Work
            </h2>
            <p className="mt-5 max-w-[34rem] text-lg leading-normal lg:mt-7">
              Each site is built around the one thing its customers come to do: book a visit, reserve a
              chair, order a pizza.
            </p>

            <ul className="mt-9 hidden gap-1 lg:grid">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <a
                    href={`#${project.slug}`}
                    data-stroke="swipe"
                    data-active={project.slug === current}
                    aria-current={project.slug === current}
                    className={cn(
                      "marker marker-state ml-1.5 py-1.5 text-[1.0625rem] font-bold tracking-[-0.015em] transition-colors duration-300",
                      project.slug === current ? "text-ink" : "text-ink-soft hover:text-ink",
                    )}
                  >
                    <span aria-hidden="true" className="marker-ink" />
                    {project.name}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div ref={list} className="grid min-w-0 gap-10 sm:gap-14 lg:gap-20">
          {PROJECTS.map((project) => (
            <div key={project.slug} id={project.slug} data-slug={project.slug} className="min-w-0">
              <Reveal>
                <ProjectCard project={project} />
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

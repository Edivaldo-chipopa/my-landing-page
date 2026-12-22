import { useEffect, useRef, useState } from "react";
import { INSTAGRAM_URL, NAV_LINKS } from "../data/site";
import { cn } from "../utils/cn";
import { InstagramIcon, MenuIcon } from "./icons";
import { ButtonLink, Logo } from "./ui";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 54rem)");
    const onWiden = () => wide.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    wide.addEventListener("change", onWiden);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      wide.removeEventListener("change", onWiden);
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "paper sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || menuOpen ? "border-rule" : "border-transparent",
      )}
    >
      <div className="wrap flex h-16 items-center justify-between gap-3 lg:h-20">
        <a href="#top" className="flex rounded-md" onClick={() => setMenuOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden min-[54rem]:block">
          <ul className="flex items-center gap-9 lg:gap-11">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  data-stroke="swipe"
                  className="marker marker-state py-2 text-base font-bold tracking-[-0.01em]"
                >
                  <span aria-hidden="true" className="marker-ink" />
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <ButtonLink
            href={INSTAGRAM_URL}
            size="sm"
            icon={<InstagramIcon className="max-[23rem]:hidden" />}
          >
            <span>
              DM Us<span className="max-sm:sr-only"> on Instagram</span>
            </span>
          </ButtonLink>
          <button
            ref={menuButton}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="-mr-2.5 grid size-11 place-items-center rounded-button min-[54rem]:hidden"
          >
            <MenuIcon open={menuOpen} width={26} height={26} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="menu-panel paper absolute inset-x-0 top-full border-y border-rule shadow-lift min-[54rem]:hidden"
        >
          <ul className="wrap py-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="border-b border-rule last:border-0">
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-4 text-3xl font-black tracking-[-0.04em]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

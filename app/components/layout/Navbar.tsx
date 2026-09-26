import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { isGroup, primaryCta, primaryNav } from "~/config/navigation";
import { useContent } from "~/content";
import { cn } from "~/lib/cn";
import { Button } from "~/components/ui/Button";
import { Magnetic } from "~/motion/Magnetic";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavDropdown } from "./NavDropdown";

export type NavTone = "overlay" | "solid";

/**
 * Sticky site navigation.
 * – "overlay": transparent with light text over a dark hero, turns into a
 *   compact light bar with a subtle backdrop after 80px of scroll.
 * – "solid": compact light bar from the start.
 * Desktop links from 1200px; below that a full-screen menu.
 */
export function Navbar({ tone = "solid" }: { tone?: NavTone }) {
  const { ui } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 80);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => setMenuOpen(false), [location.pathname]);

  const overHero = tone === "overlay" && !scrolled;
  const compact = tone === "solid" || scrolled;

  return (
    <>
      <header
        data-theme={overHero ? "dark" : "light"}
        data-scrolled={scrolled || undefined}
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,height] duration-[var(--duration-ui)] ease-[var(--ease-out-expo)]",
          overHero
            ? "bg-transparent"
            : "bg-canvas/88 shadow-[0_1px_0_0_var(--line)] backdrop-blur-md backdrop-saturate-150",
        )}
      >
        {overHero ? (
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-abyss/55 to-transparent" />
        ) : null}
        <div
          className={cn(
            "container-site flex items-center justify-between gap-8 transition-[height] duration-[var(--duration-ui)] ease-[var(--ease-out-expo)]",
            compact ? "h-[4.25rem]" : "h-[5.5rem]",
          )}
        >
          <Logo onDark={overHero} compact={compact} />

          <nav aria-label={ui.primaryNav} className="hidden nav:block">
            <ul className="flex items-center gap-6 xl:gap-8">
              {primaryNav.map((item) => (
                <li key={item.path}>
                  {isGroup(item) ? (
                    <NavDropdown group={item} />
                  ) : (
                    <NavLink
                      to={item.path}
                      className={({ isActive }) =>
                        cn(
                          "relative inline-flex min-h-11 items-center text-[0.8125rem] font-medium tracking-[0.04em] text-fg transition-opacity hover:opacity-100",
                          "after:absolute after:inset-x-0 after:bottom-2.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-[var(--duration-ui)] after:ease-[var(--ease-out-expo)]",
                          isActive ? "after:scale-x-100" : "opacity-80 after:scale-x-0 hover:after:scale-x-100",
                        )
                      }
                    >
                      {item.label}
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic className="hidden md:inline-flex">
              <Button href={primaryCta.path} size="md" className="min-h-11! px-6!">
                {primaryCta.label}
              </Button>
            </Magnetic>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
              className="group -mr-2 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-3 px-2 text-fg nav:hidden"
            >
              <span className="eyebrow hidden sm:inline">{ui.menu}</span>
              <span aria-hidden="true" className="flex w-6 flex-col gap-[7px]">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-2/3 self-end bg-current transition-[width] duration-[var(--duration-ui)] group-hover:w-full" />
              </span>
              <span className="sr-only sm:hidden">{ui.openMenu}</span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => {
          setMenuOpen(false);
          requestAnimationFrame(() => toggleRef.current?.focus());
        }}
      />
    </>
  );
}

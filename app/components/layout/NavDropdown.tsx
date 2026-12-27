import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import type { NavGroup } from "~/config/navigation";
import { pillarPages } from "~/content/en/pages";
import { cn } from "~/lib/cn";

/**
 * Disclosure-style dropdown for a nav group (Pets, Aquarium).
 * Opens on click/Enter/Space, and on hover for mouse users; closes on Escape,
 * outside click, focus leaving, or navigation. Not a menu role — plain links,
 * so screen readers and keyboards behave predictably.
 */
const DOT: Record<string, string> = { "/pets": "bg-amber", "/aquatics": "bg-lumen", "/pet-spa": "bg-sand" };

export function NavDropdown({ group }: { group: NavGroup }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  // A click right after hover-open should keep the panel open, not toggle it shut.
  const hoverOpenedAt = useRef(0);
  const panelId = useId();
  const { pathname } = useLocation();
  const active = pathname === group.path || pathname.startsWith(group.path + "/");

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const fine = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const summary = pillarPages.find((p) => p.path === group.path)?.summary;

  return (
    <div
      ref={wrap}
      className="relative"
      onMouseEnter={() => {
        if (!fine()) return;
        window.clearTimeout(hoverTimer.current);
        setOpen((o) => {
          if (!o) hoverOpenedAt.current = Date.now();
          return true;
        });
      }}
      onMouseLeave={() => {
        if (!fine()) return;
        hoverTimer.current = window.setTimeout(() => setOpen(false), 160);
      }}
      onBlur={(e) => {
        if (!wrap.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => (o && Date.now() - hoverOpenedAt.current < 600 ? true : !o))}
        className={cn(
          "relative inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-[0.8125rem] font-medium tracking-[0.04em] text-fg transition-opacity",
          "after:absolute after:inset-x-0 after:bottom-2.5 after:h-px after:origin-left after:bg-current after:transition-transform after:duration-[var(--duration-ui)]",
          active || open ? "after:scale-x-100" : "opacity-80 after:scale-x-0 hover:opacity-100",
        )}
      >
        {group.label}
        <ChevronDown aria-hidden="true" strokeWidth={1.5} className={cn("size-3.5 transition-transform duration-[var(--duration-ui)]", open && "rotate-180")} />
      </button>

      <div
        id={panelId}
        data-theme="light"
        hidden={!open}
        className="absolute left-1/2 top-full z-50 mt-2 w-80 -translate-x-1/2 border border-line bg-bg-raised p-2 shadow-[0_24px_48px_-24px_color-mix(in_srgb,var(--color-scrim)_35%,transparent)]"
      >
        {summary ? (
          <p className="border-b border-line px-4 pt-3 pb-4 text-sm leading-snug text-fg-muted">
            <span className="eyebrow mb-1.5 flex items-center gap-2 text-fg">
              <span aria-hidden="true" className={cn("size-1.5 rounded-full", DOT[group.path] ?? "bg-sand")} />
              {group.label}
            </span>
            {summary}
          </p>
        ) : null}
        <ul className="py-1">
          {group.children.map((c) => (
            <li key={c.path}>
              <NavLink
                to={c.path}
                className={({ isActive }) =>
                  cn(
                    "flex min-h-11 items-center border-l-2 px-4 font-display text-lg text-fg transition-colors hover:bg-bg",
                    isActive ? "border-accent italic" : "border-transparent",
                  )
                }
              >
                {c.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <Link to={group.path} className="eyebrow mt-1 flex min-h-11 items-center border-t border-line px-4 text-accent">
          All {group.label.toLowerCase()} →
        </Link>
      </div>
    </div>
  );
}

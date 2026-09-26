import { AnimatePresence, m } from "motion/react";
import { ChevronDown, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { NavLink } from "react-router";
import { isGroup, primaryCta, primaryNav } from "~/config/navigation";
import { site } from "~/config/site";
import { useContent } from "~/content";
import { cn } from "~/lib/cn";
import { telUrl, whatsappUrlFor } from "~/lib/whatsapp";
import { Button } from "~/components/ui/Button";
import { Value } from "~/components/ui/Value";
import { WhatsAppIcon } from "~/components/ui/WhatsAppIcon";
import { duration, ease } from "~/motion/tokens";
import { Logo } from "./Logo";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Full-screen menu (< 1200px). Modal dialog semantics: focus moves inside,
 * Tab is contained, Escape closes, page scroll is locked, and focus returns
 * to the menu button on close.
 */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const { ui } = useContent();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const tel = telUrl();

  return (
    <AnimatePresence>
      {open ? (
        <m.div
          key="menu"
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label={ui.menu}
          data-theme="dark"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: duration.ui, ease: ease.out } }}
          exit={{ opacity: 0, transition: { duration: duration.exit, ease: ease.out } }}
        >
          <div className="container-site flex h-[4.25rem] shrink-0 items-center justify-between">
            <Logo onDark compact />
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="-mr-2 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-3 px-2 text-fg"
            >
              <span className="eyebrow hidden sm:inline">{ui.closeMenu}</span>
              <X aria-hidden="true" strokeWidth={1.25} className="size-6" />
              <span className="sr-only sm:hidden">{ui.closeMenu}</span>
            </button>
          </div>

          <nav aria-label={ui.primaryNav} className="container-site flex-1 pt-6 pb-10 md:pt-12">
            <ul className="border-t border-line">
              {primaryNav.map((item, i) => (
                <m.li
                  key={item.path}
                  className="border-b border-line"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: duration.ui * 1.4, ease: ease.out, delay: 0.08 + i * 0.045 } }}
                >
                  {isGroup(item) ? (
                    <details className="group/d">
                      <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-3 font-display text-[2rem] leading-none text-fg md:text-[2.75rem] [&::-webkit-details-marker]:hidden">
                        <span>{item.label}</span>
                        <ChevronDown aria-hidden="true" strokeWidth={1.25} className="size-6 text-accent transition-transform duration-[var(--duration-ui)] group-open/d:rotate-180" />
                      </summary>
                      <ul className="grid grid-cols-1 gap-x-6 pb-5 pl-1 sm:grid-cols-2">
                        {item.children.map((c) => (
                          <li key={c.path}>
                            <NavLink to={c.path} onClick={onClose} className="flex min-h-11 items-center text-lg text-fg/85 hover:text-fg">
                              {c.label}
                            </NavLink>
                          </li>
                        ))}
                        <li>
                          <NavLink to={item.path} onClick={onClose} className="eyebrow flex min-h-11 items-center text-accent">
                            All {item.label.toLowerCase()} →
                          </NavLink>
                        </li>
                      </ul>
                    </details>
                  ) : (
                    <NavLink
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        cn("flex min-h-16 items-center py-3 font-display text-[2rem] leading-none text-fg md:text-[2.75rem]", isActive && "italic")
                      }
                    >
                      {item.label}
                    </NavLink>
                  )}
                </m.li>
              ))}
            </ul>
          </nav>

          <div className="container-site shrink-0 border-t border-line pt-8 pb-[calc(2rem+env(safe-area-inset-bottom))]">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href={primaryCta.path} fullWidth onClick={onClose}>
                {primaryCta.label}
              </Button>
              <Button href={whatsappUrlFor("general")} variant="secondary" fullWidth icon={<WhatsAppIcon />}>
                {ui.whatsappUs}
              </Button>
            </div>
            <dl className="mt-8 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-fg-muted">{ui.call}</dt>
                <dd className="mt-2">{tel ? <a href={tel}>{site.contact.phoneDisplay}</a> : <Value value={site.contact.phoneDisplay} />}</dd>
              </div>
              <div>
                <dt className="eyebrow text-fg-muted">Instagram</dt>
                <dd className="mt-2">
                  <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer">
                    {site.social.instagram.handle}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </m.div>
      ) : null}
    </AnimatePresence>
  );
}

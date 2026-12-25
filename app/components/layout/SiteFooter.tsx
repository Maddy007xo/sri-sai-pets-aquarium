import { Link } from "react-router";
import { isGroup, primaryCta, primaryNav } from "~/config/navigation";
import { site } from "~/config/site";
import { telUrl } from "~/lib/whatsapp";
import { Button } from "~/components/ui/Button";
import { InstagramIcon } from "~/components/ui/BrandIcons";
import { Value } from "~/components/ui/Value";
import { Logo } from "./Logo";

const link = "inline-flex min-h-9 items-center text-sm text-fg-muted transition-colors hover:text-fg";

/**
 * Footer: both worlds' navigation, verified visit details, and the business's
 * real social destinations (Instagram, Google).
 */
export function SiteFooter() {
  const groups = primaryNav.filter(isGroup);
  const pages = primaryNav.filter((e) => !isGroup(e));
  const tel = telUrl();

  const dot: Record<string, string> = { "/pets": "bg-amber", "/aquatics": "bg-lumen", "/pet-spa": "bg-sand" };

  // Bottom padding reserves space for the fixed mobile action bar (< 1024px).
  return (
    <footer data-theme="dark" className="pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
      <div className="container-site border-t border-line pt-16 pb-10 md:pt-24">
        {/* Brand + visit details */}
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo onDark large />
            <p className="mt-6 max-w-[26ch] font-display text-2xl italic leading-snug text-fg-muted">{site.tagline}</p>
            <p className="eyebrow mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-fg-muted">
              {groups.map((g) => (
                <span key={g.path} className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className={`size-1.5 rounded-full ${dot[g.path] ?? "bg-sand"}`} />
                  {g.path === "/pet-spa" ? "Pet Spa & Care" : g.label}
                </span>
              ))}
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            <div>
              <p className="eyebrow text-accent">Visit</p>
              <address className="mt-4 font-display text-xl not-italic leading-snug text-fg">
                {site.name}
                {site.address.lines.map((l) => (
                  <span key={l} className="block text-fg-muted">
                    {l}
                  </span>
                ))}
                <span className="block text-fg-muted">{site.address.city}</span>
              </address>
              <a href={site.google.directions} target="_blank" rel="noopener noreferrer" className={link}>
                Get directions
              </a>
            </div>
            <div>
              <p className="eyebrow text-accent">Opening hours</p>
              <dl className="mt-4 text-sm">
                {site.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 border-b border-line py-2">
                    <dt className="text-fg-muted">{h.days}</dt>
                    <dd className="tabular text-fg">{h.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="flex flex-col items-start gap-4">
              <p className="eyebrow text-accent">Get in touch</p>
              {tel ? (
                <a href={tel} className="font-display text-xl text-fg transition-colors hover:text-accent">
                  <span className="sr-only">Call </span>
                  {site.contact.phoneDisplay}
                </a>
              ) : (
                <Value value={site.contact.phoneDisplay} />
              )}
              <Button href={primaryCta.path}>{primaryCta.label}</Button>
              <Button href={site.social.instagram.url} variant="text" icon={<InstagramIcon />}>
                Follow on Instagram
              </Button>
            </div>
          </div>
        </div>

        {/* Site map: three pillars + quick links */}
        <div className="mt-16 grid grid-cols-2 gap-10 border-t border-line pt-12 md:grid-cols-4">
          {groups.map((g) => (
            <nav key={g.path} aria-label={g.label}>
              <Link to={g.path} className="eyebrow inline-flex items-center gap-2 text-fg">
                <span aria-hidden="true" className={`size-1.5 rounded-full ${dot[g.path] ?? "bg-sand"}`} />
                {g.label}
              </Link>
              <ul className="mt-4">
                {g.children.map((c) => (
                  <li key={c.path}>
                    <Link to={c.path} className={link}>
                      {c.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <nav aria-label="More">
            <p className="eyebrow text-fg">Sri Sai</p>
            <ul className="mt-4">
              {pages.map((p) => (
                <li key={p.path}>
                  <Link to={p.path} className={link}>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 pr-14 text-xs lg:pr-20 text-fg-muted md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} · {site.address.city}
          </p>
          <p className="flex flex-wrap gap-x-6">
            <a href={site.google.profile} target="_blank" rel="noopener noreferrer" className="link-underline">
              Google profile &amp; reviews
            </a>
            <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer" className="link-underline">
              Instagram {site.social.instagram.handle}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

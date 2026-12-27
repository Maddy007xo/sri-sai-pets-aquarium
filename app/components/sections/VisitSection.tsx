import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { site } from "~/config/site";
import { useContent } from "~/content";
import { telUrl, whatsappUrlFor } from "~/lib/whatsapp";
import { isPlaceholder } from "~/lib/placeholders";
import { Button } from "~/components/ui/Button";
import { InstagramIcon } from "~/components/ui/BrandIcons";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { Media } from "~/components/ui/Media";
import { Value } from "~/components/ui/Value";
import { WhatsAppIcon } from "~/components/ui/WhatsAppIcon";
import { TextReveal } from "~/motion/TextReveal";

const linkClass = "underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-current";

/**
 * 05 — Visit / Contact. Verified store details from Google, with directions,
 * Google profile, Instagram and phone as the main routes in.
 */
export function VisitSection({ number, spaCta = "whatsapp" }: { number?: string; spaCta?: "whatsapp" | "page" } = {}) {
  const { home } = useContent();
  const c = home.visit;
  const tel = telUrl();
  const hasWhatsApp = !isPlaceholder(site.contact.whatsapp);

  return (
    <section data-theme="warm" aria-labelledby="visit-title" className="section-y">
      <div className="container-site grid-site gap-y-14">
        <div className="col-span-4 md:col-span-6 lg:col-span-5">
          <Eyebrow number={number ?? c.number}>{c.eyebrow}</Eyebrow>
          <TextReveal
            id="visit-title"
            lines={c.titleLines}
            className="mt-8 font-display text-h1 text-fg"
            lineClassName={(i) => (i === 1 ? "block italic font-light" : "block")}
          />
          <p className="mt-8 max-w-[42ch] text-lead text-fg-muted">{c.intro}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={site.google.directions} size="lg" icon={<Navigation strokeWidth={1.5} className="size-4" />}>
              {c.directions}
            </Button>
            {tel ? (
              <Button href={tel} variant="secondary" size="lg" icon={<Phone strokeWidth={1.5} className="size-4" />}>
                {c.call}
              </Button>
            ) : null}
            {spaCta === "whatsapp" ? (
              <Button href={whatsappUrlFor("petSpa")} variant="secondary" size="lg" icon={<WhatsAppIcon />}>
                {c.spa}
              </Button>
            ) : (
              <Button href="/pet-spa" variant="secondary" size="lg">
                Pet Spa &amp; Grooming
              </Button>
            )}
          </div>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2">
            <Button href={site.google.profile} variant="text">
              {c.google}
            </Button>
            <Button href={site.social.instagram.url} variant="text">
              {c.instagram}
            </Button>
          </div>
        </div>

        <div className="col-span-4 md:col-span-6 lg:col-span-6 lg:col-start-7">
          <Media id="storeFront" sizes="(min-width: 1440px) 660px, (min-width: 768px) 48vw, 100vw" aspect="aspect-[16/10]" />
          <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            <div>
              <dt className="eyebrow flex items-center gap-2 text-accent">
                <MapPin aria-hidden="true" strokeWidth={1.5} className="size-4" />
                {c.addressTitle}
              </dt>
              <dd className="mt-3 text-fg">
                <address className="not-italic leading-relaxed">
                  {site.name}
                  {site.address.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
                <a href={site.google.maps} target="_blank" rel="noopener noreferrer" className={`mt-2 inline-block text-sm ${linkClass}`}>
                  Open in Google Maps
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow flex items-center gap-2 text-accent">
                <Clock aria-hidden="true" strokeWidth={1.5} className="size-4" />
                {c.hoursTitle}
              </dt>
              <dd className="mt-3">
                <table className="w-full text-sm">
                  <tbody>
                    {site.hours.map((h) => (
                      <tr key={h.days} className="border-b border-line">
                        <th scope="row" className="py-2 pr-4 text-left font-normal text-fg-muted">
                          {h.days}
                        </th>
                        <td className="py-2 text-right text-fg tabular">{h.hours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-2 text-xs text-fg-muted">{c.hoursNote}</p>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="eyebrow flex items-center gap-2 text-accent">
                <Phone aria-hidden="true" strokeWidth={1.5} className="size-4" />
                {c.contactTitle}
              </dt>
              <dd className="mt-3 grid gap-3 text-fg sm:grid-cols-3">
                <span>
                  <span className="block text-xs text-fg-muted">Phone</span>
                  {tel ? (
                    <a href={tel} className={linkClass}>
                      {site.contact.phoneDisplay}
                    </a>
                  ) : (
                    <Value value={site.contact.phoneDisplay} />
                  )}
                </span>
                <span>
                  <span className="block text-xs text-fg-muted">WhatsApp</span>
                  {hasWhatsApp ? (
                    <a href={whatsappUrlFor("general")} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 ${linkClass}`}>
                      <WhatsAppIcon className="size-3.5" /> {c.whatsapp}
                    </a>
                  ) : (
                    <Value value={site.contact.whatsapp} />
                  )}
                </span>
                <span>
                  <span className="block text-xs text-fg-muted">Instagram</span>
                  <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-2 ${linkClass}`}>
                    <InstagramIcon className="size-3.5" /> {site.social.instagram.handle}
                  </a>
                </span>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

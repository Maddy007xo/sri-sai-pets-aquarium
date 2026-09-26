import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import type { Route } from "./+types/contact";
import type { RouteHandle } from "~/components/layout/SiteShell";
import { site } from "~/config/site";
import { useContent } from "~/content";
import { cn } from "~/lib/cn";
import { pageSeo } from "~/content/en/seo";
import { seo } from "~/lib/seo";
import { telUrl, whatsappUrlFor } from "~/lib/whatsapp";
import { isPlaceholder } from "~/lib/placeholders";
import { Button } from "~/components/ui/Button";
import { InstagramIcon } from "~/components/ui/BrandIcons";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { Media } from "~/components/ui/Media";
import { Value } from "~/components/ui/Value";
import { WhatsAppIcon } from "~/components/ui/WhatsAppIcon";
import { EnquiryForm } from "~/components/feature/EnquiryForm";
import { MapEmbed } from "~/components/feature/MapEmbed";
import { PageHero } from "~/components/sections/PageHero";
import { Reveal } from "~/motion/Reveal";

export const handle: RouteHandle = { navTone: "overlay" };

export const meta: Route.MetaFunction = () => seo({ ...pageSeo.contact, path: "/contact" });

/** Index into site.hours for today in the store's time zone (client only). */
function useTodayRow() {
  const [row, setRow] = useState<number | null>(null);
  useEffect(() => {
    const day = new Intl.DateTimeFormat("en-GB", { weekday: "short", timeZone: "Asia/Kolkata" }).format(new Date()).slice(0, 2);
    const i = site.hours.findIndex((h) => (h.schema as readonly string[]).includes(day));
    setRow(i >= 0 ? i : null);
  }, []);
  return row;
}

/**
 * Contact — a destination page: how to reach the store (call, visit, hours),
 * then the enquiry form, then the click-to-load map. Verified details only;
 * no standalone WhatsApp button until the number is confirmed ([WHATSAPP]).
 */
export default function Contact() {
  const { enquiryForm: f, home } = useContent();
  const v = home.visit;
  const [params] = useSearchParams();
  const requested = params.get("service") ?? undefined;
  const defaultService = f.services.some((s) => s.value === requested) ? requested : undefined;
  const tel = telUrl();
  const hasWhatsApp = !isPlaceholder(site.contact.whatsapp);
  const today = useTodayRow();

  return (
    <>
      <PageHero
        eyebrow="Contact"
        titleLines={["Visit or", "get in touch."]}
        intro="Drop in to the store, call us, or send an enquiry — we'll get back to you."
        breadcrumbs={[{ label: "Contact", path: "/contact" }]}
      />

      {/* 01 — Call / Visit / Hours */}
      <section data-theme="light" aria-labelledby="contact-reach" className="py-20 md:py-28">
        <div className="container-site">
          <Eyebrow number="01">{v.eyebrow}</Eyebrow>
          <h2 id="contact-reach" className="mt-6 max-w-[20ch] font-display text-h2 text-fg">
            {v.titleLines[0]} <span className="font-light italic">{v.titleLines[1]}</span>
          </h2>

          <div className="mt-12 grid border-t border-line md:mt-16 lg:grid-cols-3">
            <Reveal className="border-b border-line py-10 lg:border-b-0 lg:pr-10">
              <h3 className="eyebrow flex items-center gap-2 text-accent">
                <Phone aria-hidden="true" strokeWidth={1.5} className="size-4" /> Call
              </h3>
              <p className="mt-6 font-display text-h3 text-fg">
                {tel ? (
                  <a href={tel} className="link-underline tabular">
                    {site.contact.phoneDisplay}
                  </a>
                ) : (
                  <Value value={site.contact.phoneDisplay} />
                )}
              </p>
              <p className="mt-3 max-w-[32ch] text-sm text-fg-muted">Ask what's in at the moment, or book a grooming or bath.</p>
              <dl className="mt-6 text-sm">
                <dt className="text-fg-muted">WhatsApp</dt>
                <dd className="mt-1 text-fg">
                  {hasWhatsApp ? (
                    <a href={whatsappUrlFor("general")} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-2">
                      <WhatsAppIcon className="size-3.5" /> {v.whatsapp}
                    </a>
                  ) : (
                    <Value value={site.contact.whatsapp} />
                  )}
                </dd>
              </dl>
            </Reveal>

            <Reveal delay={0.06} className="border-b border-line py-10 lg:border-b-0 lg:border-l lg:px-10">
              <h3 className="eyebrow flex items-center gap-2 text-accent">
                <MapPin aria-hidden="true" strokeWidth={1.5} className="size-4" /> {v.addressTitle}
              </h3>
              <address className="mt-6 font-display text-2xl not-italic leading-snug text-fg md:text-[1.75rem]">
                {site.address.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
              <p className="mt-3 text-sm text-fg-muted">{site.address.city}</p>
              <div className="mt-6 flex flex-col items-start gap-1">
                <Button href={site.google.directions} icon={<Navigation strokeWidth={1.5} className="size-4" />}>
                  {v.directions}
                </Button>
                <Button href={site.google.maps} variant="text">
                  Open in Google Maps
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="py-10 lg:border-l lg:border-line lg:pl-10">
              <h3 className="eyebrow flex items-center gap-2 text-accent">
                <Clock aria-hidden="true" strokeWidth={1.5} className="size-4" /> {v.hoursTitle}
              </h3>
              <table className="mt-6 w-full text-sm sm:text-base">
                <caption className="sr-only">{v.hoursTitle}</caption>
                <tbody>
                  {site.hours.map((h, i) => (
                    <tr key={h.days} className="border-b border-line">
                      <th scope="row" className={cn("py-3 pr-4 text-left font-normal", today === i ? "text-fg" : "text-fg-muted")}>
                        {h.days}
                        {today === i ? <span className="eyebrow ml-2 text-accent">Today</span> : null}
                      </th>
                      <td className="tabular whitespace-nowrap py-3 text-right text-fg">{h.hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-xs text-fg-muted">{v.hoursNote}</p>
            </Reveal>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-line pt-6">
            <span className="eyebrow text-fg-muted">Also find us</span>
            <Button href={site.social.instagram.url} variant="text" icon={<InstagramIcon className="size-3.5" />}>
              {v.instagram}
            </Button>
            <Button href={site.google.profile} variant="text">
              {v.google}
            </Button>
            <Button href="/pet-spa" variant="text">
              Pet Spa &amp; Grooming
            </Button>
          </div>
        </div>
      </section>

      {/* 02 — Enquiry */}
      <section id="enquiry" data-theme="warm" aria-labelledby="contact-enquiry" className="scroll-mt-24 py-20 md:py-28">
        <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <Eyebrow number="02">{f.eyebrow}</Eyebrow>
              <h2 id="contact-enquiry" className="mt-6 font-display text-h2 text-fg">
                {f.titleLines[0]} <span className="font-light italic">{f.titleLines[1]}</span>
              </h2>
              <p className="mt-5 max-w-[36ch] text-fg-muted">{f.intro}</p>
              <ul className="mt-8 space-y-3 border-t border-line pt-6 text-sm text-fg-muted">
                <li>Pets, aquatics or the Pet Spa — choose what you're interested in.</li>
                <li>For grooming or bathing, tell us what kind of pet you have and a preferred time.</li>
              </ul>
              {tel ? (
                <p className="mt-8 text-sm text-fg-muted">
                  Prefer to talk?{" "}
                  <a href={tel} className="link-underline text-fg">
                    {v.call}
                  </a>
                </p>
              ) : null}
            </div>
          </div>
          <div className="lg:col-span-8">
            <EnquiryForm defaultService={defaultService} />
          </div>
        </div>
      </section>

      {/* 03 — Map */}
      <section data-theme="light" aria-labelledby="contact-map" className="py-20 md:py-28">
        <div className="container-site">
          <Eyebrow number="03">Find us</Eyebrow>
          <h2 id="contact-map" className="mt-6 font-display text-h2 text-fg">
            On the map.
          </h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <MapEmbed />
            </div>
            <div className="lg:col-span-4">
              <Media id="storeFront" sizes="(min-width: 1024px) 460px, 100vw" aspect="aspect-[4/3] lg:aspect-auto lg:h-full" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

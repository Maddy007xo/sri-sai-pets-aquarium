import { useLocation } from "react-router";
import type { Route } from "./+types/detail";
import type { RouteHandle } from "~/components/layout/SiteShell";
import { groupFor } from "~/config/navigation";
import { findDetailByPath, findPillarByPath } from "~/content/en/pages";
import { FORM_SERVICE_FOR, detailsBySlug, normalizePath } from "~/lib/pages";
import { pageSeo } from "~/content/en/seo";
import { seo, servicesJsonLd } from "~/lib/seo";
import { PageHero } from "~/components/sections/PageHero";
import { EditorialSplit, EnquiryCTA, HighlightGrid, RelatedLinks } from "~/components/sections/PageSections";
import { NotFound } from "./not-found";

export const handle: RouteHandle = { navTone: "overlay" };

export const meta: Route.MetaFunction = ({ location }) => {
  const page = findDetailByPath(normalizePath(location.pathname));
  return page ? seo({ ...page.meta, path: page.path, image: page.media }) : seo({ ...pageSeo.notFound, noindex: true });
};

const WORLD_LABEL = { pets: "Pets", aquatics: "Aquatics", care: "Pet Spa & Care" } as const;

/** Detail pages inside a pillar, e.g. /pets/dogs, /aquatics/fish, /pet-spa/grooming. */
export default function Detail() {
  const { pathname } = useLocation();
  const page = findDetailByPath(normalizePath(pathname));
  if (!page) return <NotFound />;

  // Breadcrumbs use the pillar's own name ("Pet Spa & Care"), matching the pillar page.
  const group = groupFor(page.path);
  const pillar = group ? findPillarByPath(group.path) : undefined;
  const crumbs = [...(group ? [{ label: pillar?.eyebrow ?? group.label, path: group.path }] : []), { label: page.title, path: page.path }];
  const related = detailsBySlug(page.related).map((r) => ({ label: r.title, path: r.path, summary: r.cardSummary }));

  return (
    <>
      <PageHero
        eyebrow={page.heading ?? page.title}
        titleLines={page.titleLines}
        intro={page.intro}
        media={page.media}
        markStock={page.markHeroStock}
        world={page.world}
        breadcrumbs={crumbs}
      />
      <HighlightGrid id="detail-highlights" eyebrow={WORLD_LABEL[page.world]} title={page.highlightsTitle} items={page.highlights} theme={page.world === "care" ? "care" : "light"} />
      {page.feature ? <EditorialSplit id="detail-feature" feature={page.feature} theme={page.world === "pets" ? "warm" : page.world === "care" ? "care" : "warm"} /> : null}
      <EnquiryCTA
        id="detail-enquiry"
        title={page.enquiry.title}
        body={page.enquiry.body}
        cta={page.enquiry.cta}
        service={FORM_SERVICE_FOR[page.slug]}
        whatsapp={page.enquiry.whatsapp}
      />
      <RelatedLinks id="detail-related" title="Related" items={related} />
      {page.services ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: servicesJsonLd(page.path, page.services) }} /> : null}
    </>
  );
}

import { useLocation } from "react-router";
import type { Route } from "./+types/pillar";
import type { RouteHandle } from "~/components/layout/SiteShell";
import { findPillarByPath, pillarPages } from "~/content/en/pages";
import { FORM_SERVICE_FOR, detailsBySlug, normalizePath, toCategory } from "~/lib/pages";
import { pageSeo } from "~/content/en/seo";
import { seo } from "~/lib/seo";
import { PageHero } from "~/components/sections/PageHero";
import { CategoryGrid, EditorialSplit, EnquiryCTA, HighlightGrid, RelatedLinks } from "~/components/sections/PageSections";
import { SpaSection } from "~/components/sections/SpaSection";
import { NotFound } from "./not-found";

export const handle: RouteHandle = { navTone: "overlay" };

export const meta: Route.MetaFunction = ({ location }) => {
  const page = findPillarByPath(normalizePath(location.pathname));
  return page ? seo({ ...page.meta, path: page.path, image: page.media }) : seo({ ...pageSeo.notFound, noindex: true });
};

/** Pillar landing pages: /pets, /aquatics, /pet-spa. */
export default function Pillar() {
  const { pathname } = useLocation();
  const page = findPillarByPath(normalizePath(pathname));
  if (!page) return <NotFound />;

  const explore = detailsBySlug(page.explore).map(toCategory);
  const otherPillars = pillarPages
    .filter((p) => p.key !== page.key)
    .map((p) => ({ label: p.eyebrow, path: p.path, summary: p.summary }));
  const isSpa = page.key === "care";

  return (
    <>
      <PageHero eyebrow={page.eyebrow} titleLines={page.titleLines} intro={page.intro} media={page.media} markStock world={page.key} breadcrumbs={[{ label: page.eyebrow, path: page.path }]} />

      {isSpa ? (
        <>
          {/* Approved Phase 1 Pet Spa section; here its tiles lead to the two service pages. */}
          <SpaSection number="01" tiles="pages" />
          <HighlightGrid
            id="spa-how"
            eyebrow="Booking"
            title="How to book"
            intro="Send an enquiry or call the store — we'll confirm the details with you."
            items={detailsBySlug(["grooming"])[0].highlights}
            theme="light"
          />
        </>
      ) : (
        <>
          <CategoryGrid id="pillar-explore" eyebrow={page.eyebrow} title={page.exploreTitle} intro={page.summary} items={explore} theme={page.key === "pets" ? "warm" : "light"} />
          {page.feature ? <EditorialSplit id="pillar-feature" feature={page.feature} theme={page.key === "pets" ? "light" : "warm"} /> : null}
        </>
      )}

      <EnquiryCTA
        id="pillar-enquiry"
        title={page.enquiry.title}
        body={page.enquiry.body}
        service={FORM_SERVICE_FOR[page.key]}
        whatsapp={page.enquiry.whatsapp}
      />
      <RelatedLinks id="pillar-related" title="Explore more at Sri Sai" items={otherPillars} />
    </>
  );
}

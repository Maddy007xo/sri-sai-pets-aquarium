import type { Route } from "./+types/reviews";
import type { RouteHandle } from "~/components/layout/SiteShell";
import { site } from "~/config/site";
import { useContent } from "~/content";
import { pageSeo } from "~/content/en/seo";
import { seo } from "~/lib/seo";
import { PageHero } from "~/components/sections/PageHero";
import { EnquiryCTA } from "~/components/sections/PageSections";
import { ReviewsSection } from "~/components/sections/ReviewsSection";
import { Button } from "~/components/ui/Button";

export const handle: RouteHandle = { navTone: "overlay" };

export const meta: Route.MetaFunction = () => seo({ ...pageSeo.reviews, path: "/reviews" });

/** Reviews — every stored review, verbatim, with a link to the full Google profile. */
export default function Reviews() {
  const { reviews } = useContent();
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        titleLines={["Customer", "voices."]}
        intro={`Rated ${site.google.rating} out of 5 across ${site.google.reviewCount} Google reviews. Here is a selection, word for word.`}
        breadcrumbs={[{ label: "Reviews", path: "/reviews" }]}
      >
        <Button href={site.google.maps} size="lg">
          View all reviews on Google
        </Button>
        <Button href={site.google.writeReview} variant="secondary" size="lg">
          Write a review
        </Button>
      </PageHero>
      <ReviewsSection number="01" limit={reviews.length} featured />
      <EnquiryCTA id="reviews-enquiry" title="Visited us recently?" body="We'd love to hear about it on Google — or send us an enquiry." whatsapp="general" eyebrow="Your turn" theme="warm" />
    </>
  );
}

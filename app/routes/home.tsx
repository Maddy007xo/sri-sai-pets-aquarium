import type { Route } from "./+types/home";
import type { RouteHandle } from "~/components/layout/SiteShell";
import { Hero } from "~/components/sections/Hero";
import { IntroSection } from "~/components/sections/IntroSection";
import { ExploreSection } from "~/components/sections/ExploreSection";
import { SpaSection } from "~/components/sections/SpaSection";
import { RealStrip } from "~/components/sections/RealStrip";
import { ReviewsSection } from "~/components/sections/ReviewsSection";
import { WhySection } from "~/components/sections/WhySection";
import { VisitSection } from "~/components/sections/VisitSection";
import { pageSeo } from "~/content/en/seo";
import { seo } from "~/lib/seo";

export const meta: Route.MetaFunction = () => seo({ ...pageSeo.home, path: "/" });

export const handle: RouteHandle = { navTone: "overlay" };

/**
 * Homepage — Phase 1 revision: PETS + AQUATICS + PET SPA.
 * 01 Hero (three pillars) · 02 Intro · 03 Explore our world · 04 Pet Spa &
 * Grooming · 05 Real moments · 06 Customer Voices · 07 Why Sri Sai · 08 Visit.
 * Dedicated Pets / Aquatic Life / Pet Care product sections come in Phase 3.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <IntroSection />
      <ExploreSection />
      <SpaSection />
      <RealStrip />
      <ReviewsSection />
      <WhySection />
      <VisitSection />
    </>
  );
}

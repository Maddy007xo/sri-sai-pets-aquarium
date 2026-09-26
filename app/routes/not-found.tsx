import type { Route } from "./+types/not-found";
import { Button } from "~/components/ui/Button";
import { Eyebrow } from "~/components/ui/Eyebrow";
import { pageSeo } from "~/content/en/seo";
import { seo } from "~/lib/seo";

export const meta: Route.MetaFunction = () => seo({ ...pageSeo.notFound, path: "/404", noindex: true });

export function NotFound() {
  return (
    <section data-theme="light" className="container-site section-y min-h-[70svh] pt-40">
      <Eyebrow number="404">Page not found</Eyebrow>
      <h1 className="mt-8 font-display text-h1 text-fg">This space is still empty.</h1>
      <p className="mt-6 max-w-[44ch] text-lead text-fg-muted">The page you are looking for does not exist or has moved.</p>
      <div className="mt-10">
        <Button href="/">Back to home</Button>
      </div>
    </section>
  );
}

export default NotFound;

import { ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { site } from "~/config/site";

export interface Crumb {
  label: string;
  path: string;
}

/**
 * Breadcrumb trail with matching BreadcrumbList structured data.
 * The last item is the current page (not a link).
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail = [{ label: "Home", path: "/" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: `${site.url}${c.path}` })),
  };

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-canvas/70">
        {trail.map((c, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className="text-canvas">
                  {c.label}
                </span>
              ) : (
                <Link to={c.path} className="inline-flex min-h-8 items-center underline-offset-4 hover:text-canvas hover:underline">
                  {c.label}
                </Link>
              )}
              {!last ? <ChevronRight aria-hidden="true" strokeWidth={1.5} className="size-3" /> : null}
            </li>
          );
        })}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </nav>
  );
}

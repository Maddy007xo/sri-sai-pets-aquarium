import { type RouteConfig, index, route } from "@react-router/dev/routes";
import { detailPages, pillarPages } from "./content/en/pages";

export default [
  index("routes/home.tsx"),
  route("design-system", "routes/design-system.tsx"),
  // Pillar landing pages: /pets, /aquatics, /pet-spa
  ...pillarPages.map((p) => route(p.path.slice(1), "routes/pillar.tsx", { id: `pillar-${p.key}` })),
  // Detail pages inside each pillar
  ...detailPages.map((d) => route(d.path.slice(1), "routes/detail.tsx", { id: `detail-${d.slug}` })),
  route("services", "routes/services.tsx"),
  route("gallery", "routes/gallery.tsx"),
  route("reviews", "routes/reviews.tsx"),
  route("about", "routes/about.tsx"),
  route("contact", "routes/contact.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;

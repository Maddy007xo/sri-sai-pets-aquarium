/**
 * Site navigation — one brand, three equal pillars: Pets + Aquatics + Pet Spa.
 * The navbar, mobile menu, footer, routes and pre-rendering all read from here.
 * Labels live here so a second language can map them later.
 */

export interface NavLinkItem {
  label: string;
  path: string;
}

export interface NavGroup {
  label: string;
  /** Landing page for the whole group. */
  path: string;
  children: NavLinkItem[];
}

export type NavEntry = NavLinkItem | NavGroup;

export const isGroup = (e: NavEntry): e is NavGroup => "children" in e;

export const primaryNav: NavEntry[] = [
  {
    label: "Pets",
    path: "/pets",
    children: [
      { label: "Dogs", path: "/pets/dogs" },
      { label: "Cats", path: "/pets/cats" },
      { label: "Birds", path: "/pets/birds" },
      { label: "Small Pets", path: "/pets/small-pets" },
      { label: "Pet Care & Accessories", path: "/pets/accessories" },
    ],
  },
  {
    label: "Aquatics",
    path: "/aquatics",
    children: [
      { label: "Fish", path: "/aquatics/fish" },
      { label: "Aquariums", path: "/aquatics/aquariums" },
      { label: "Aquascaping", path: "/aquatics/aquascaping" },
      { label: "Accessories", path: "/aquatics/accessories" },
      { label: "Setup & Maintenance", path: "/aquatics/setup-maintenance" },
    ],
  },
  {
    label: "Pet Spa",
    path: "/pet-spa",
    children: [
      { label: "Grooming", path: "/pet-spa/grooming" },
      { label: "Bathing", path: "/pet-spa/bathing" },
    ],
  },
  { label: "Services", path: "/services" },
  { label: "Gallery", path: "/gallery" },
  { label: "Reviews", path: "/reviews" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

/** Every page reachable from the navigation (groups and their children), flattened. */
export const navRoutes: NavLinkItem[] = primaryNav.flatMap((e) =>
  isGroup(e) ? [{ label: e.label, path: e.path }, ...e.children] : [e],
);

/** Finds the nav group a path belongs to (for breadcrumbs). */
export function groupFor(path: string): NavGroup | undefined {
  return primaryNav.filter(isGroup).find((g) => path === g.path || g.children.some((c) => c.path === path));
}

export const primaryCta = { label: "Visit the Store", path: "/contact" };

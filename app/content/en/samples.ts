import type { Item, Project } from "../types";

/**
 * Sample entries used to demonstrate card designs in the design system.
 * Business facts are placeholders; images are temporary stock.
 */
export const sampleItem: Item = {
  slug: "planted-tank",
  name: "Planted Tank",
  category: "Aquatic Life",
  media: "rimlessAquascape",
  specs: [
    { label: "Size", value: "[SIZE]" },
    { label: "Includes", value: "[WHAT'S INCLUDED]" },
    { label: "Suits", value: "Homes, desks, reception areas" },
  ],
  price: "[PRICE]",
};

export const sampleProject: Project = {
  slug: "sample-workspace-setup",
  name: "[PROJECT NAME]",
  type: "Workspace aquarium setup",
  location: "[LOCATION]",
  size: "[AQUARIUM SIZE]",
  concept: "A calm, living focal point for a working space.",
  media: "rimlessTank",
};

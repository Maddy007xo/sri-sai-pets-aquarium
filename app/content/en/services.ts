import type { Service } from "../types";

/** Services confirmed by the business owner, its Google profile and customer reviews. */
export const services: Service[] = [
  {
    title: "Pet grooming & bathing",
    detail: "Grooming and bathing for your pets.",
    source: "Confirmed by the business owner (25 Sep 2026)",
  },
  {
    title: "Home delivery",
    detail: "Delivery available — ask us about your area.",
    source: "Google Business Profile (owner update)",
  },
  {
    title: "Aquarium setup",
    detail: "Aquariums set up at homes and workspaces.",
    source: "Google Business Profile (owner update)",
  },
  {
    title: "Tank maintenance",
    detail: "Maintenance of fish tanks.",
    source: "Google Business Profile (owner update)",
  },
  {
    title: "Guidance & aftercare",
    detail: "Help choosing, and advice after your purchase.",
    source: "Customer reviews on Google",
  },
];

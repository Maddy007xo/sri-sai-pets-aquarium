import { MapPin } from "lucide-react";
import { useState } from "react";
import { site } from "~/config/site";
import { Button } from "~/components/ui/Button";

/**
 * Click-to-load Google Map. Nothing from Google loads until the visitor asks
 * for it (faster pages, no third-party requests by default).
 */
export function MapEmbed() {
  const [show, setShow] = useState(false);
  const { lat, lng } = site.address.geo;
  const src = `https://maps.google.com/maps?q=${lat},${lng}&z=17&output=embed`;

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden border border-line bg-bg-raised md:aspect-[16/10]">
      {show ? (
        <iframe title={`Map showing ${site.name}`} src={src} className="absolute inset-0 h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <div className="absolute inset-0 flex flex-col items-start justify-end gap-4 p-6">
          <MapPin aria-hidden="true" strokeWidth={1.25} className="size-8 text-accent" />
          <p className="max-w-[36ch] text-sm text-fg-muted">The map loads from Google when you ask for it.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="secondary" onClick={() => setShow(true)}>
              Show map
            </Button>
            <Button href={site.google.directions} variant="text">
              Get directions
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

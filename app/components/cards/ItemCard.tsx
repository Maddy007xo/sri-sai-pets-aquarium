import type { Item } from "~/content/types";
import { productEnquiryMessage } from "~/config/whatsapp";
import { useContent } from "~/content";
import { whatsappUrl } from "~/lib/whatsapp";
import { Button } from "~/components/ui/Button";
import { Media } from "~/components/ui/Media";
import { Value } from "~/components/ui/Value";

/**
 * A product presented like a specification sheet — not an e-commerce tile.
 * Works for pet-care items and aquatics alike. No cart; the only action is an enquiry.
 */
export function ItemCard({ item, sizes }: { item: Item; sizes: string }) {
  const { ui } = useContent();
  return (
    <article className="group flex flex-col">
      <Media id={item.media} sizes={sizes} aspect="aspect-[4/5]" zoomOnHover />
      <div className="flex flex-1 flex-col pt-6">
        <p className="eyebrow text-accent">{item.category}</p>
        <h3 className="mt-3 font-display text-h3 text-fg">{item.name}</h3>
        <dl className="mt-6 border-t border-line text-sm">
          {item.specs.map((row) => (
            <div key={row.label} className="flex items-baseline justify-between gap-6 border-b border-line py-3">
              <dt className="text-fg-muted">{row.label}</dt>
              <dd className="text-right text-fg">
                <Value value={row.value} />
              </dd>
            </div>
          ))}
          <div className="flex items-baseline justify-between gap-6 border-b border-line py-3">
            <dt className="text-fg-muted">Price</dt>
            <dd className="text-right text-fg">
              <Value value={item.price} />
            </dd>
          </div>
        </dl>
        <div className="mt-6">
          <Button href={whatsappUrl(productEnquiryMessage(item.name))} variant="text" aria-label={`${ui.enquire} about the ${item.name} on WhatsApp`}>
            {ui.enquire}
          </Button>
        </div>
      </div>
    </article>
  );
}

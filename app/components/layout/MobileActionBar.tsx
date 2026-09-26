import { Phone, PenLine } from "lucide-react";
import { Link } from "react-router";
import { useContent } from "~/content";
import { primaryCta } from "~/config/navigation";
import { telUrl, whatsappUrlFor } from "~/lib/whatsapp";
import { WhatsAppIcon } from "~/components/ui/WhatsAppIcon";

const item =
  "flex min-h-16 flex-1 flex-col items-center justify-center gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] transition-colors";

/**
 * Sticky bottom actions on phones and tablets (< 1024px): Call · WhatsApp · Enquire.
 * Page content reserves space for it (see SiteShell).
 */
export function MobileActionBar() {
  const { ui } = useContent();
  const tel = telUrl();

  return (
    <nav
      aria-label="Quick contact"
      data-theme="dark"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="flex divide-x divide-line">
        {tel ? (
          <a href={tel} className={item}>
            <Phone aria-hidden="true" strokeWidth={1.5} className="size-5" />
            {ui.call}
          </a>
        ) : (
          <span className={`${item} text-fg-muted`} aria-disabled="true" title="Phone number to be added">
            <Phone aria-hidden="true" strokeWidth={1.5} className="size-5" />
            {ui.call}
            <span className="sr-only"> — Phone number to be added</span>
          </span>
        )}
        <a href={whatsappUrlFor("general")} target="_blank" rel="noopener noreferrer" className={`${item} text-fg`}>
          <WhatsAppIcon className="size-5" />
          {ui.whatsapp}
        </a>
        <Link to={primaryCta.path} className={`${item} bg-canvas text-abyss`}>
          <PenLine aria-hidden="true" strokeWidth={1.5} className="size-5" />
          {ui.enquire}
        </Link>
      </div>
    </nav>
  );
}

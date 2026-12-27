import { useContent } from "~/content";
import { whatsappUrlFor } from "~/lib/whatsapp";
import { WhatsAppIcon } from "~/components/ui/WhatsAppIcon";

/**
 * Floating WhatsApp button for laptop/desktop (≥ 1024px).
 * It sits above Noah, the chat mascot (components/chat/NoahChat.tsx).
 * On smaller screens the MobileActionBar covers WhatsApp instead.
 */
export function WhatsAppFab() {
  const { ui } = useContent();
  return (
    <aside aria-label="Contact shortcut">
      <a
        href={whatsappUrlFor("general")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ui.whatsappUs}
        className="group fixed bottom-[9.25rem] right-8 z-30 hidden h-14 items-center overflow-hidden rounded-[var(--radius-hair)] bg-whatsapp text-whatsapp-fg shadow-[0_18px_40px_-18px_color-mix(in_srgb,var(--color-scrim)_55%,transparent)] ring-1 ring-white/10 transition-colors duration-[var(--duration-ui)] hover:bg-whatsapp-hover lg:flex"
      >
        <span className="grid size-14 place-items-center">
          <WhatsAppIcon className="size-5" />
        </span>
        <span className="max-w-0 whitespace-nowrap pr-0 text-[0.75rem] font-semibold uppercase tracking-[0.16em] opacity-0 transition-all duration-[var(--duration-ui)] ease-[var(--ease-out-expo)] group-hover:max-w-40 group-hover:pr-6 group-hover:opacity-100 group-focus-visible:max-w-40 group-focus-visible:pr-6 group-focus-visible:opacity-100">
          {ui.whatsappUs}
        </span>
      </a>
    </aside>
  );
}

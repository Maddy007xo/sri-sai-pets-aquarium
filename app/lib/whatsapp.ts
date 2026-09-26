import { site } from "~/config/site";
import { whatsappMessages, type WhatsAppContext } from "~/config/whatsapp";
import { realValue } from "./placeholders";

/**
 * Builds a wa.me link. While the WhatsApp number is still a placeholder the
 * link opens WhatsApp's "choose a chat" screen with the message pre-filled,
 * so every button is testable before launch.
 */
export function whatsappUrl(message: string): string {
  const number = realValue(site.contact.whatsapp)?.replace(/\D/g, "");
  const text = encodeURIComponent(message);
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`;
}

export function whatsappUrlFor(context: WhatsAppContext): string {
  return whatsappUrl(whatsappMessages[context]);
}

/** tel: link, or undefined while the phone number is a placeholder. */
export function telUrl(): string | undefined {
  const phone = realValue(site.contact.phone);
  return phone ? `tel:+${phone.replace(/\D/g, "")}` : undefined;
}

/** mailto: link, or undefined while the email is a placeholder. */
export function mailUrl(): string | undefined {
  const email = realValue(site.contact.email);
  return email ? `mailto:${email}` : undefined;
}

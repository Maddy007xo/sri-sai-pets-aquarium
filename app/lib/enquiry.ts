import { enquiryFormHeading } from "~/config/whatsapp";
import { whatsappUrl } from "./whatsapp";

export interface Enquiry {
  name: string;
  phone: string;
  email?: string;
  service: string;
  projectType: string;
  /** Pet spa bookings only. */
  petType?: string;
  preferredTime?: string;
  message?: string;
}

/** Formats an enquiry as a readable WhatsApp message. */
export function formatEnquiryMessage(e: Enquiry): string {
  const lines = [
    enquiryFormHeading,
    "",
    `Name: ${e.name}`,
    `Phone / WhatsApp: ${e.phone}`,
    e.email ? `Email: ${e.email}` : null,
    `Service: ${e.service}`,
    `Type of enquiry: ${e.projectType}`,
    e.petType ? `Pet type: ${e.petType}` : null,
    e.preferredTime ? `Preferred date/time: ${e.preferredTime}` : null,
    e.message ? `\nMessage:\n${e.message}` : null,
  ];
  return lines.filter((l) => l !== null).join("\n");
}

export type EnquiryResult = { channel: "whatsapp"; url: string; opened: boolean };

/**
 * Delivery channel for enquiries.
 *
 * V1: WhatsApp only (no backend). To add an email/form service later,
 * add a new channel here (e.g. POST to a form endpoint) and call it before
 * or instead of the WhatsApp hand-off — the form component does not change.
 */
export function submitEnquiry(e: Enquiry): EnquiryResult {
  const url = whatsappUrl(formatEnquiryMessage(e));
  // "noopener" in the features string would make window.open return null,
  // so detach the opener manually to keep popup-blocker detection working.
  const win = typeof window !== "undefined" ? window.open(url, "_blank") : null;
  if (win) win.opener = null;
  return { channel: "whatsapp", url, opened: win !== null };
}

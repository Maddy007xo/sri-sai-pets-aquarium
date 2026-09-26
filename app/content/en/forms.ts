import type { SelectOption } from "../types";

const opts = (labels: string[]): SelectOption[] => labels.map((l) => ({ value: l, label: l }));

export const enquiryForm = {
  eyebrow: "Enquiry",
  titleLines: ["Tell us what", "you're looking for."],
  intro: "Share a few details. Your enquiry opens in WhatsApp, ready to send.",
  submit: "Send Enquiry",
  requiredNote: "Fields marked * are required. Your enquiry opens in WhatsApp, ready to send.",
  labels: {
    name: "Name",
    phone: "Phone / WhatsApp number",
    email: "Email",
    service: "Interested in",
    projectType: "Type of enquiry",
    message: "Message",
    optional: "optional",
    required: "required",
  },
  hints: {
    phone: "Include your country code if outside India.",
    message: "Anything that helps us prepare — the pet, tank size, timing.",
  },
  placeholders: {
    select: "Select one",
  },
  errors: {
    name: "Please enter your name.",
    phone: "Please enter a valid phone number (10–15 digits).",
    email: "Please enter a valid email address, or leave it empty.",
    service: "Please choose what you are interested in.",
    projectType: "Please choose the type of enquiry.",
    message: "Please keep your message under 1000 characters.",
  },
  success: {
    title: "Your enquiry is ready in WhatsApp.",
    body: "Press send in WhatsApp to complete your enquiry.",
    blocked: "If WhatsApp did not open, use the button below.",
    open: "Open WhatsApp",
    again: "Start a new enquiry",
  },
  /** Only categories the business is known to offer. */
  services: opts([
    "Aquarium / Fish",
    "Aquarium Setup",
    "Aquascaping",
    "Aquarium Maintenance",
    "Dogs",
    "Cats",
    "Birds",
    "Small Pets",
    "Pet Accessories",
    "Pet Spa / Grooming",
    "Pet Bathing",
    "General Enquiry",
  ]),
  /** Selecting one of these shows the pet-spa booking fields. */
  spaServices: ["Pet Spa / Grooming", "Pet Bathing"] as readonly string[],
  projectTypes: opts([
    "Buying a pet",
    "Food & accessories",
    "Grooming or bathing booking",
    "New aquarium or tank",
    "Aquarium setup (home or workspace)",
    "Tank maintenance",
    "Home delivery",
    "Advice & guidance",
    "Other",
  ]),
  spaFields: {
    petType: "Pet type",
    petTypeHint: "Tell us what kind of pet you have.",
    preferredTime: "Preferred date & time",
    preferredTimeHint: "We'll confirm availability on WhatsApp.",
  },
} as const;

import type { Lang } from "./guard.ts";

/** Fixed replies for price, stock, booking and delivery questions. */
const enquiry: Record<Lang, string[]> = {
  en: [
    "Ooh, good one! 🐾 Our team will confirm that for you personally. Leave your number below, or call or WhatsApp us.",
    "I'm just a small puppy, so I can't share that, not even a rough idea. Our team will happily confirm it for you by call or WhatsApp. 🐶",
    "My humans are the best ones for this! 🐾 Send us a WhatsApp or give us a call, and they'll confirm everything.",
  ],
  ta: [
    "நல்ல கேள்வி! 🐾 இதை எங்கள் குழு உங்களுக்கு நேரடியாக உறுதிப்படுத்தும். கீழே உங்கள் எண்ணைப் பதிவிடுங்கள், அல்லது எங்களை அழைக்கவும், WhatsApp செய்யவும்.",
    "நான் ஒரு சின்ன நாய்க்குட்டி, அதனால் தோராயமாகக் கூட சொல்ல முடியாது. எங்கள் குழு அழைப்பிலோ WhatsApp-லோ உறுதிப்படுத்தும். 🐶",
    "இதற்கு எங்கள் குழுதான் சரி! 🐾 WhatsApp செய்யுங்கள் அல்லது அழையுங்கள், அவர்கள் எல்லாவற்றையும் உறுதிப்படுத்துவார்கள்.",
  ],
  tanglish: [
    "Super question! 🐾 Idha namma team ungalukku nerla confirm pannuvanga. Keezha unga number kudunga, illa call or WhatsApp pannunga.",
    "Naan oru chinna puppy, rough-ah kooda solla mudiyadhu. Namma team call or WhatsApp-la confirm pannuvanga. 🐶",
    "Idhukku namma team dhaan best! 🐾 WhatsApp or call pannunga, ellam confirm pannuvanga.",
  ],
};

export const enquiryReply = (lang: Lang, earlier: number) => enquiry[lang][Math.min(earlier, 2)];

const ALL = new Set(Object.values(enquiry).flat());
export const isEnquiryReply = (text: string) => ALL.has(text);

export const unsure: Record<Lang, string> = {
  en: "Hmm, I'm not sure about that one, and I don't want to guess. 🐾 Our team can help you by call, WhatsApp or a callback.",
  ta: "ம்ம், எனக்கு அது உறுதியாகத் தெரியவில்லை. 🐾 எங்கள் குழு அழைப்பு, WhatsApp அல்லது திரும்ப அழைப்பு மூலம் உதவும்.",
  tanglish: "Hmm, adhu enakku sure-ah theriyala. 🐾 Namma team call, WhatsApp illa callback-la help pannuvanga.",
};

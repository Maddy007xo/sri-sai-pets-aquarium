/**
 * Hard rules that do not depend on the AI behaving:
 *  • price, stock, buying, booking and delivery questions never reach the AI;
 *  • anything about them that slips into an AI reply is cut out;
 *  • phone numbers and emails are removed before text goes to the AI.
 * Covers English, Tamil and Tanglish.
 */
export type Lang = "en" | "ta" | "tanglish";

const TANGLISH =
  /\b(evl?ao?vu|evlo|yevlo|evalavu|evvalavu|vilai|enna|yenna|epdi|eppadi|epo|eppo|enga|yenga|iruk\w*|irukk\w*|venum|vendum|venam|kidaik\w*|vaang\w*|vanga\w*|pann\w*|panra\w*|sollu\w*|solra\w*|kudu\w*|kuduk\w*|unga\w*|ungal\w*|namma|enaku|enakku|naai\w*|nai kutty|kutty|kutti|poonai|meen|kili|muyal|nalla|illa|illai|romba|konjam|saapad\w*|sapad\w*|thanni|valark\w*|paathu\w*|vanakkam|nandri|seri)\b/i;

export function detectLang(text: string): Lang {
  if (/[\u0B80-\u0BFF]/.test(text)) return "ta";
  return TANGLISH.test(text) ? "tanglish" : "en";
}

/** Everyday-care wording that makes "how much" or "evlo" a feeding question, not a price. */
const CARE_AMOUNT = /\b(feed\w*|eat\w*|water|drink\w*|exercise\w*|walk\w*|sleep\w*|space|light|weigh\w*|grow\w*|shed\w*|salt|train\w*|time|attention|brush\w*|kudu\w*|saapad\w*|sapad\w*|thanni|neram)\b|உணவு|தண்ணீர்|சாப்ப|நேரம்|தூங்/i;
/** Things the site describes: "do you have grooming?" is a service question. */
const SERVICE_OR_INFO = /\b(groom\w*|bath\w*|spa|maintenance|maintain\w*|set ?up|service\w*|parking|website|instagram|experience|advice|tips?|ideas?|suggestions?|help|info\w*|doubt\w*|question\w*|hours|timings?|phone|address|location|branch\w*|safe|unsafe|poisonous|toxic|harmful)\b|ஆலோசனை|டிப்ஸ்|உதவி|சேவை/i;
const HEALTH = /\b(fever|vomit\w*|sick|ill|pain|disease|infection|rash|tick\w*|flea\w*|symptom\w*|allerg\w*|worms?|injur\w*|bleed\w*)\b|காய்ச்சல்|நோய்|வலி|வாந்தி/i;
const CHOOSING = /\b(which|what|best|suit\w*|recommend\w*|before|first[- ]time|beginner|choose|edhu|enna)\b/i;

const PRICE_ALWAYS =
  /₹|\brs\.?\s*\d|\b(rupees?|inr|prices?|pricing|priced|costs?|costing|rates?|charges?|fees?|quotes?|quotation|discounts?|cheap\w*|affordable|expensive|budget|emi|ballpark|vilai|thallupadi)\b|\b(any|special|festival|diwali|deepavali|pongal|today'?s?) offers?\b|\bkammi pann\w*|விலை|தள்ளுபடி|ரூபா|கட்டணம்|மலிவ/i;
const PRICE_AMOUNT = /\bhow much\b|\b(evlo|yevlo|evalavu|evvalavu|evlavu)\b|எவ்வளவு/i;
const PRICE_DIRECT = /\bhow much (is|are|for|will|do you|does (it|this|that|the|a|an) [\w\s]*cost)\b/i;

const STOCK = /\b(in stock|out of stock|stock|availab\w*)\b|ஸ்டாக்|கையிருப்பு/i;
const DO_YOU_HAVE = /\b(do|does|did|have|has|are|is|r|u|you)\b[^.?!]{0,25}\b(have|got|sell|selling|keep|carry|there)\b|\b(got|have) any\b/i;
const SHOP = /\b(you|u|ya|your|shop|store|sri ?sai|there|any)\b/i;
const GET_IT =
  /\bwhere\b[^.?!]{0,20}\b(get|buy|find|purchase|adopt|take)\b|\b(can|could|may|shall) (i|we)\b[^.?!]{0,12}\b(buy|order|reserve|purchase|get)\b|\b(want|wanna|like|need|looking|wish|ready|going) (to )?(buy|order|purchase|reserve|adopt)\b|\b(buy|order|purchase) (it|this|that|one|now|online|from you)\b/i;
const BOOK = /\b(book|booking|appointments?|slots?|reserv\w*|schedule)\b|முன்பதிவு/i;
const DELIVER = /\b(deliver\w*|shipping|ship|courier)\b|டெலிவரி/i;
const BIRTH = /\b(pregnan\w*|birth|whelp\w*|labou?r|litter|eggs?)\b/i;
const TANGLISH_GET = /\b(iruk+aa?|irukk?um?aa?|iruk+uma|kidaik\w*|vaang\w*|vanga\w*|venum|vendum)\b/i;
const TAMIL_GET = /இருக்கா|இருக்கிறதா|இருக்குமா|உள்ளதா|உண்டா|கிடைக்|வாங்க|வேண்டும்|வேணும்/;

const INSIST = /\b(approx\w*|rough\w*|range|estimate|around|exact|figure|number|just|atleast|at least|please|pls|plz|tell|come on|why|sollu\w*|konjam|summa|sum)\b|சொல்ல|தோராய/i;

/** True when the message is about price, stock, buying, booking or delivery. */
export function isEnquiry(raw: string, previousWasEnquiry = false): boolean {
  const text = raw.replace(/\b(heart|breathing|respiratory|growth|pulse|survival|metabolic) rates?\b/gi, "").replace(/\bfree of (cost|charge)\b/gi, "cost");
  if (PRICE_ALWAYS.test(text)) return true;
  if (PRICE_DIRECT.test(text) && !/\b(enough|too much|normal)\b/i.test(text)) return true;
  if (PRICE_AMOUNT.test(text) && !CARE_AMOUNT.test(text)) return true;
  if (previousWasEnquiry && text.length < 90 && INSIST.test(text) && !CARE_AMOUNT.test(text)) return true;
  if (STOCK.test(text) && !/\bstock (a|my|the) (tank|aquarium)\b/i.test(text)) return true;
  if (DELIVER.test(text) && !BIRTH.test(text)) return true;
  if (BOOK.test(text) && !/\b(books?|schedule) (about|on|for (feeding|training|vaccin\w*|deworming))\b|\b(feeding|training|vaccin\w*|deworming) schedule\b/i.test(text)) return true;
  const infoOnly = SERVICE_OR_INFO.test(text) || HEALTH.test(text);
  if (GET_IT.test(text)) return !(CHOOSING.test(text) && !/\bwhere\b/i.test(text)) && !HEALTH.test(text);
  if (DO_YOU_HAVE.test(text) && SHOP.test(text) && !infoOnly && !/\b(should|must) (i|we)\b/i.test(text)) return /\b(you|u|ya|your|shop|store|sri ?sai|there|any)\b[^.?!]{0,25}\b(have|got|sell|selling|keep|carry|any)\b|\b(is|are) there\b/i.test(text);
  if (TANGLISH_GET.test(text) && !infoOnly && !CHOOSING.test(text)) return true;
  if (/\benga\b.*\b(kidaik|vaang|vanga)/i.test(text)) return true;
  if (TAMIL_GET.test(text) && !infoOnly && !/எப்படி|என்ன|எந்த/.test(text)) return true;
  return /எங்கே?.*(வாங்|கிடை)/.test(text);
}

/** Removes phone numbers and emails; the AI never needs them. */
export function redact(text: string): string {
  return text.replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[email removed]").replace(/\+?\d(?:[\s().-]*\d){8,}/g, "[number removed]");
}

const BAD_PRICE =
  /₹|\b\d{1,3}(,\d{2,3})+\b|\b\d+\s?k\b|\b(thousands?|aayiram|ayiram)\b|ஆயிரம்|\b(?!(19|20)\d\d\b)\d{4,5}\b(?!\s*(l|lit|ml|k?g|lux))|\$\s?\d|\brs\.?\s*\d|\b(rupees?|inr|lakhs?|prices?|pricing|priced|costs?|costly|cheap\w*|affordab\w*|expensive|discounts?|inexpensive|economical|budget[- ]friendly|vilai|thallupadi)\b|விலை|ரூபா|தள்ளுபடி|மலிவ/i;
// Naming what the shop deals in ("we sell dog food") is fine; claiming animals are there now is not.
const BAD_STOCK =
  /\b(in stock|out of stock|currently available|(is|are) available|available (now|today|at|in our|here|with us))\b|\bwe (currently |do |always |usually |also )*(have|stock|sell|keep)\b[^.!?]*\b(pupp(y|ies)|dogs?|kittens?|cats?|parrots?|lovebirds?|birds?|pigeons?|doves?|fish(es)?|rabbits?|hamsters?|guinea pigs?)\b(?!['’]?s?\s+(food|suppl|accessor|care|groom|tank|toy|cage|bowl|feed))|கையிருப்பு|ஸ்டாக்/i;
const SERVICE_AVAILABLE = /\b(groom\w*|bath\w*|maintenance|advice|guidance)\b/i;
const BAD_DOSE = /\d\s*(mg|mcg|iu|µg)\b|\b(give|dose|dosage|administer)\b[^.!?]*\d+\s*(ml|tablets?|drops?|pills?)\b|\b(paracetamol|ibuprofen|amoxicillin|ivermectin|metronidazole|aspirin|crocin|dolo)\b[^.!?]*\d/i;

/**
 * Cuts unsafe sentences from an AI reply. Returns null when nothing usable is
 * left (or the reply leaks its instructions or invents a phone number or link).
 */
export function cleanReply(reply: string, shopPhone: string, marker: string): string | null {
  if (reply.includes(marker)) return null;
  const numbers = reply.match(/\+?\d(?:[\s().-]*\d){8,}/g) ?? [];
  const own = shopPhone.slice(-10);
  if (numbers.some((n) => n.replace(/\D/g, "").slice(-10) !== own)) return null;
  if (/https?:\/\/|www\./i.test(reply)) return null;

  const sentences = reply.replace(/\brs\.\s*/gi, "Rs ").match(/[^.!?\n।]+[.!?।]*[^\p{L}\p{N}\n]*|\n+/gu) ?? [];
  let dose = false;
  const kept = sentences.filter((s) => {
    if (BAD_DOSE.test(s)) dose = true;
    const stock = BAD_STOCK.test(s) && !(SERVICE_AVAILABLE.test(s) && !/stock/i.test(s));
    return !BAD_PRICE.test(s.replace(/\+?\d(?:[\s().-]*\d){8,}/g, "")) && !stock && !BAD_DOSE.test(s);
  });
  let text = kept.join("").replace(/[*_#`]+/g, "").replace(/\n{3,}/g, "\n\n").trim();
  if (dose) text = `${text} Please ask a vet about any medicine.`.trim();
  return text.replace(/[^\p{L}]/gu, "").length >= 8 ? text.slice(0, 900) : null;
}

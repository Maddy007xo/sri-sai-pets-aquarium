export interface CallbackRequest {
  name: string;
  mobile: string;
  lookingFor: string;
  callTime: string;
  summary: string;
}

/** Returns the 10 digits of an Indian mobile number (accepts +91 / 0 in front), or null. */
export function indianMobile(value: string): string | null {
  if (!/^\+?[\d\s()-]+$/.test(value.trim())) return null;
  const digits = value.replace(/\D/g, "").replace(/^(?:91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

/**
 * Sends a callback request to Netlify Forms. The field names must match
 * public/enquiry-form.html, which is how Netlify learns about the form.
 */
export async function sendCallback(r: CallbackRequest): Promise<void> {
  const res = await fetch("/enquiry-form.html", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      "form-name": "noah-callback",
      subject: "New callback request from the website (%{submissionId})",
      "bot-field": "",
      name: r.name,
      mobile: `+91 ${r.mobile}`,
      "looking-for": r.lookingFor,
      "call-time": r.callTime,
      consent: "Yes, agreed to be contacted about this enquiry",
      "chat-summary": r.summary || "No chat before this request",
      page: window.location.pathname,
    }).toString(),
    signal: AbortSignal.timeout(20_000),
  });
  if (!res.ok) throw new Error(`Form ${res.status}`);
}

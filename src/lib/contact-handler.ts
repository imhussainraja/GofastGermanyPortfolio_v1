import { isEmail } from "./booking";
import { validateContact } from "./contact";

const MAX_BODY_BYTES = 24_576;
const unavailable = "We couldn’t send your message right now. Please try again later or contact us directly.";
const json = (body: object, status: number) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if ((origin && origin !== new URL(request.url).origin) || request.headers.get("sec-fetch-site") === "cross-site") return json({ error: "Please submit the form from this website." }, 403);
  if (!request.headers.get("content-type")?.includes("application/json")) return json({ error: "Please submit the contact form." }, 415);
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) return json({ error: "The message is too large." }, 413);
  let input: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return json({ error: "Please complete the contact form." }, 400);
    const chunks: Uint8Array[] = []; let length = 0;
    while (true) {
      const { done, value } = await reader.read(); if (done) break;
      length += value.byteLength;
      if (length > MAX_BODY_BYTES) { await reader.cancel(); return json({ error: "The message is too large." }, 413); }
      chunks.push(value);
    }
    const bytes = new Uint8Array(length); let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
    input = JSON.parse(new TextDecoder().decode(bytes));
  } catch { return json({ error: "Please submit a valid message." }, 400); }
  const { data, errors } = validateContact(input);
  if (!data) return json({ error: "Please check the highlighted fields.", errors }, 400);

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim() || process.env.CONSULTATION_TO_EMAIL?.trim();
  const from = process.env.CONSULTATION_FROM_EMAIL?.trim();
  const senderAddress = from?.match(/<([^<>]+)>$/)?.[1] || from || "";
  if (!apiKey || !to || !isEmail(to) || !from || /[\r\n]/.test(from) || !isEmail(senderAddress)) return json({ error: unavailable }, 503);

  const captchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim();
  const captchaSecret = process.env.RECAPTCHA_SECRET_KEY?.trim();
  if (!!captchaSiteKey !== !!captchaSecret) return json({ error: unavailable }, 503);
  if (captchaSecret) {
    if (!data.captchaToken) return json({ error: "Please complete the verification.", errors: { captchaToken: "Complete the reCAPTCHA verification." } }, 400);
    try {
      const verification = await fetch("https://www.google.com/recaptcha/api/siteverify", { method: "POST", body: new URLSearchParams({ secret: captchaSecret, response: data.captchaToken }), signal: AbortSignal.timeout(8000), cache: "no-store" });
      if (!verification.ok) return json({ error: "Verification is unavailable. Please try again." }, 502);
      const result = await verification.json();
      if (result.success !== true || result.hostname !== new URL(request.url).hostname) return json({ error: "Please complete verification again.", errors: { captchaToken: "Verification expired or was unsuccessful. Please try again." } }, 400);
    } catch { return json({ error: "Verification is unavailable. Please try again." }, 502); }
  }

  const text = [
    "New GOFASTGERMANY contact enquiry", "",
    `Full name: ${data.name}`, `Phone: ${data.phone}`, `WhatsApp: ${data.whatsapp || "Not provided"}`, `Email: ${data.email}`,
    `Education level: ${data.education}`, `Study completed: ${data.studyCompleted === "yes" ? "Yes" : "No — still studying"}`,
    `Degree title: ${data.degreeTitle || "Not provided"}`, `CGPA total: ${data.cgpaTotal || "Not provided"}`, `CGPA obtained: ${data.cgpaObtained || "Not provided"}`,
    "", "Message:", data.message, "", `Request reference: ${data.submissionId}`,
  ].join("\n");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": `contact/${data.submissionId}` },
      body: JSON.stringify({ from, to: [to], reply_to: data.email, subject: "New contact enquiry — GOFASTGERMANY", text }),
      signal: AbortSignal.timeout(12_000), cache: "no-store",
    });
    if (!response.ok) { console.error("Contact email provider rejected the request.", { status: response.status }); return json({ error: unavailable }, 502); }
    const result = await response.json();
    if (typeof result.id !== "string" || !result.id) return json({ error: unavailable }, 502);
    return json({ success: true, reference: data.submissionId }, 200);
  } catch { console.error("Contact email provider could not be reached."); return json({ error: unavailable }, 502); }
}

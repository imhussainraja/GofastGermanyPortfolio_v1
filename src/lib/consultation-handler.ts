import { bookingConfig, formatBookingDate, formatTimeRange, isEmail, validateConsultation } from "./booking";

const MAX_BODY_BYTES = 16_384;
const unavailable = "We couldn’t send your request right now. Please try again later or contact us directly.";
const json = (body: object, status: number) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return json({ error: "Please submit the form from this website." }, 403);
  if (request.headers.get("sec-fetch-site") === "cross-site") return json({ error: "Please submit the form from this website." }, 403);
  if (!request.headers.get("content-type")?.includes("application/json")) return json({ error: "Please submit the consultation form." }, 415);
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) return json({ error: "The request is too large." }, 413);

  let input: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return json({ error: "Please complete the consultation form." }, 400);
    const chunks: Uint8Array[] = [];
    let length = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_BODY_BYTES) { await reader.cancel(); return json({ error: "The request is too large." }, 413); }
      chunks.push(value);
    }
    const bytes = new Uint8Array(length);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.length; }
    input = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return json({ error: "Please submit a valid consultation request." }, 400);
  }

  const { data, errors } = validateConsultation(input);
  if (!data) return json({ error: "Please check the highlighted fields.", errors }, 400);

  // Server-only configuration: the visitor cannot choose the recipient or sender.
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONSULTATION_TO_EMAIL?.trim();
  const from = process.env.CONSULTATION_FROM_EMAIL?.trim();
  const senderAddress = from?.match(/<([^<>]+)>$/)?.[1] || from || "";
  if (!apiKey || !to || !isEmail(to) || !from || /[\r\n]/.test(from) || !isEmail(senderAddress)) return json({ error: unavailable }, 503);

  const text = [
    `New consultation request for ${bookingConfig.consultant}`,
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `WhatsApp: ${data.whatsapp}`,
    `Highest qualification: ${data.qualification}`,
    `Destination country: ${data.destination}`,
    `Desired program: ${data.program}`,
    "",
    `Preferred day: ${formatBookingDate(data.date)} (${data.date})`,
    `Preferred time: ${formatTimeRange(data.time)} (${bookingConfig.timeZone})`,
    `Session length: ${bookingConfig.durationMinutes} minutes`,
    "This is a request. Please confirm the appointment directly with the applicant.",
    "",
    `Additional information:\n${data.message || "Not provided"}`,
    "",
    `Request reference: ${data.submissionId}`,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": `consultation/${data.submissionId}` },
      body: JSON.stringify({ from, to: [to], reply_to: data.email, subject: `Consultation request — ${bookingConfig.consultant}`, text }),
      signal: AbortSignal.timeout(12_000),
      cache: "no-store",
    });
    if (!response.ok) {
      console.error("Consultation email provider rejected the request.", { status: response.status });
      return json({ error: unavailable }, 502);
    }
    const result = await response.json();
    if (typeof result.id !== "string" || !result.id) return json({ error: unavailable }, 502);
    return json({ success: true, reference: data.submissionId }, 200);
  } catch {
    console.error("Consultation email provider could not be reached.");
    return json({ error: unavailable }, 502);
  }
}

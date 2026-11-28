export const bookingConfig = {
  consultant: "Muhammad Tayyab",
  sessionName: "Personal consultation",
  durationMinutes: 15,
  timeZone: "Europe/Berlin",
  // Requested windows, not a live availability calendar. Update these as needed.
  timeSlots: ["15:00", "15:15", "15:30", "15:45", "16:00", "16:15", "18:30", "18:45", "19:00", "19:15", "22:00", "22:15", "22:30", "22:45"],
  daysAhead: 28,
} as const;

export type ConsultationRequest = {
  name: string;
  email: string;
  whatsapp: string;
  qualification: string;
  destination: string;
  program: string;
  message: string;
  date: string;
  time: string;
  website: string;
  submissionId: string;
};

export type BookingErrors = Partial<Record<keyof ConsultationRequest, string>>;

export function todayInGermany(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: bookingConfig.timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  const part = (type: string) => parts.find(item => item.type === type)?.value;
  return `${part("year")}-${part("month")}-${part("day")}`;
}

export function getBookingDays(now = new Date()) {
  const start = new Date(`${todayInGermany(now)}T12:00:00Z`);
  return Array.from({ length: bookingConfig.daysAhead }, (_, index) => {
    const date = new Date(start);
    date.setUTCDate(start.getUTCDate() + index + 1);
    return { value: date.toISOString().slice(0, 10), enabled: date.getUTCDay() !== 0 };
  });
}

export function formatBookingDate(date: string, options: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long", year: "numeric" }) {
  return new Intl.DateTimeFormat("en-GB", { ...options, timeZone: bookingConfig.timeZone }).format(new Date(`${date}T12:00:00Z`));
}

export function formatTimeRange(time: string) {
  const [hours, minutes] = time.split(":").map(Number);
  const start = hours * 60 + minutes;
  const display = (total: number) => `${String(Math.floor(total / 60) % 24).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
  return `${display(start)} – ${display(start + bookingConfig.durationMinutes)}`;
}

export function isEmail(value: string) {
  return value.length <= 254 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value);
}

export function validateConsultation(input: unknown, now = new Date()): { data?: ConsultationRequest; errors: BookingErrors } {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { errors: { name: "Please complete the consultation form." } };
  const raw = input as Record<string, unknown>;
  const keys = ["name", "email", "whatsapp", "qualification", "destination", "program", "message", "date", "time", "website", "submissionId"] as const;
  const data = Object.fromEntries(keys.map(key => [key, typeof raw[key] === "string" ? raw[key].trim() : ""])) as ConsultationRequest;
  const errors: BookingErrors = {};
  const limits = { name: 100, qualification: 160, destination: 80, program: 160 } as const;
  for (const [key, max] of Object.entries(limits) as [keyof typeof limits, number][]) {
    if (data[key].length < 2 || data[key].length > max || /[\u0000-\u001f\u007f]/.test(data[key])) errors[key] = `Enter between 2 and ${max} characters.`;
  }
  if (!isEmail(data.email)) errors.email = "Enter a valid email address.";
  if (!/^\+?[\d ().-]+$/.test(data.whatsapp) || data.whatsapp.replace(/\D/g, "").length < 7 || data.whatsapp.replace(/\D/g, "").length > 15 || data.whatsapp.length > 30) errors.whatsapp = "Enter a valid number, including your country code.";
  if (data.message.length > 2000 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(data.message)) errors.message = "Keep your message under 2,000 characters.";
  if (!getBookingDays(now).some(day => day.value === data.date && day.enabled)) errors.date = "Choose a future day from the calendar.";
  if (!(bookingConfig.timeSlots as readonly string[]).includes(data.time)) errors.time = "Choose a preferred time.";
  if (data.website) errors.website = "We could not process this request.";
  if (!/^[a-f\d]{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i.test(data.submissionId)) errors.submissionId = "Please refresh the page and try again.";
  return Object.keys(errors).length ? { errors } : { data, errors };
}

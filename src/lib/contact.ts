import { isEmail } from "./booking";

export const educationLevels = ["MS", "BS", "FSC", "Intermediate"] as const;

export type ContactRequest = {
  name: string;
  phone: string;
  whatsapp: string;
  email: string;
  education: string;
  studyCompleted: string;
  degreeTitle: string;
  cgpaTotal: string;
  cgpaObtained: string;
  message: string;
  website: string;
  submissionId: string;
  captchaToken: string;
};

export type ContactErrors = Partial<Record<keyof ContactRequest, string>>;

function validPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  return /^\+?[\d ().-]+$/.test(value) && digits.length >= 7 && digits.length <= 15 && value.length <= 30;
}

export function validateContact(input: unknown): { data?: ContactRequest; errors: ContactErrors } {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { errors: { name: "Please complete the contact form." } };
  const raw = input as Record<string, unknown>;
  const keys = ["name", "phone", "whatsapp", "email", "education", "studyCompleted", "degreeTitle", "cgpaTotal", "cgpaObtained", "message", "website", "submissionId", "captchaToken"] as const;
  const data = Object.fromEntries(keys.map(key => [key, typeof raw[key] === "string" ? raw[key].trim() : ""])) as ContactRequest;
  const errors: ContactErrors = {};
  if (data.name.length < 2 || data.name.length > 100 || /[\u0000-\u001f\u007f]/.test(data.name)) errors.name = "Enter your full name (2–100 characters).";
  if (!validPhone(data.phone)) errors.phone = "Enter a valid phone number with country code.";
  if (data.whatsapp && !validPhone(data.whatsapp)) errors.whatsapp = "Enter a valid WhatsApp number or leave it blank.";
  if (!isEmail(data.email)) errors.email = "Enter a valid email address.";
  if (!(educationLevels as readonly string[]).includes(data.education)) errors.education = "Select your education level.";
  if (!["yes", "no"].includes(data.studyCompleted)) errors.studyCompleted = "Tell us whether you have completed your studies.";
  if (data.degreeTitle.length > 160 || /[\u0000-\u001f\u007f]/.test(data.degreeTitle)) errors.degreeTitle = "Keep your degree title under 160 characters.";
  if (data.cgpaTotal || data.cgpaObtained) {
    const total = Number(data.cgpaTotal), obtained = Number(data.cgpaObtained);
    if (!data.cgpaTotal || data.cgpaTotal.length > 20 || !Number.isFinite(total) || total <= 0) errors.cgpaTotal = "Enter the positive total for your grading scale.";
    if (!data.cgpaObtained || data.cgpaObtained.length > 20 || !Number.isFinite(obtained) || obtained < 0 || obtained > total) errors.cgpaObtained = "Enter a result between zero and your grading-scale total.";
  }
  if (data.message.length < 10 || data.message.length > 3000 || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(data.message)) errors.message = "Write a message between 10 and 3,000 characters.";
  if (data.website) errors.website = "We could not process this message.";
  if (!/^[a-f\d]{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i.test(data.submissionId)) errors.submissionId = "Please refresh the page and try again.";
  if (data.captchaToken.length > 4096) errors.captchaToken = "Please complete verification again.";
  return Object.keys(errors).length ? { errors } : { data, errors };
}

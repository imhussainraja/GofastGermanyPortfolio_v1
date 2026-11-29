// Owner-defined preparation guides, not university admission thresholds.
export const mastersAssessmentCriteria = { ieltsGreenAbove: 6.5, redCgpaBelow: 2.0 };
export type MastersAssessmentCriteria = typeof mastersAssessmentCriteria;

export const mastersPrograms = [
  "Public Health and Epidemiology", "Mechanical Engineering", "Religious / Ethics / Islamic Studies", "Information Technology",
  "Electrical Engineering", "Agriculture", "Civil Engineering", "LLB", "Nutrition and Dietetics", "Biochemistry / Molecular Biology",
  "Industrial & Manufacturing Engineering", "Chemistry", "Information Systems", "Physics", "Software Engineering", "Chemical Engineering",
  "Computer Engineering", "Management", "Environmental Sciences", "Artificial Intelligence", "Physiotherapy", "MBBS", "Mechatronics Engineering",
  "Political Science", "Game Development & Graphics", "Environmental Engineering", "Energy Engineering", "Aerospace Engineering", "Food Science",
  "BBA", "Quantum Computing", "Soil Sciences", "Pharmacy / Medicine", "Botany / Plant Sciences", "Biotechnology", "Microbiology",
  "Computer Networks & Communication", "Electronics & Communication Engineering", "Medical Imaging / Radiology", "International Relations",
  "Statistics", "Mathematics", "B.Ed Hons", "English", "Computer Science", "Meteorology", "Materials Science & Engineering", "LLM",
  "Accounting and Finance", "Textile Engineering", "Mining Engineering", "Petroleum & Gas Engineering", "Cybersecurity", "Medical Lab Technology",
  "Data Science and Analytics", "MBA", "Robotics and Automation", "Economics / Econometrics", "M.Com / Commerce", "Dentistry", "Zoology / Biology",
  "Architecture", "DVM (Doctor of Veterinary Medicine)",
] as const;

export const ieltsBands = Array.from({ length: 19 }, (_, index) => (9 - index * 0.5).toFixed(1));
export type PreparationZone = "green" | "grey" | "red";
export type MastersProfile = { country: "Germany"; level: "masters"; program: string; cgpa: number; ieltsOverall: number | null };
export type MastersAssessment = { zone: PreparationZone; description: string };
export type ProfileErrors = Partial<Record<keyof MastersProfile, string>>;

export function validateMastersProfile(input: Record<string, unknown>): { data?: MastersProfile; errors: ProfileErrors } {
  const errors: ProfileErrors = {};
  if (input.country !== "Germany") errors.country = "Select Germany.";
  if (input.level !== "masters") errors.level = "Select Master’s degree.";
  if (typeof input.program !== "string" || !(mastersPrograms as readonly string[]).includes(input.program)) errors.program = "Select a course / programme.";
  const cgpa = typeof input.cgpa === "string" && input.cgpa.trim() !== "" ? Number(input.cgpa) : typeof input.cgpa === "number" ? input.cgpa : NaN;
  if (!Number.isFinite(cgpa) || cgpa < 0 || cgpa > 4) errors.cgpa = "Enter a CGPA between 0.00 and 4.00.";
  let ieltsOverall: number | null = null;
  if (input.ieltsOverall !== "no") {
    const raw = input.ieltsOverall;
    const value = typeof raw === "string" && raw.trim() !== "" ? Number(raw) : typeof raw === "number" ? raw : NaN;
    if (!Number.isFinite(value) || value < 0 || value > 9 || !Number.isInteger(value * 2)) errors.ieltsOverall = "Select your IELTS band or No / not yet.";
    else ieltsOverall = value;
  }
  if (Object.keys(errors).length) return { errors };
  return { errors, data: { country: "Germany", level: "masters", program: input.program as string, cgpa, ieltsOverall } };
}

export function assessMastersProfile(profile: MastersProfile, criteria: MastersAssessmentCriteria = mastersAssessmentCriteria): MastersAssessment {
  if (profile.cgpa < criteria.redCgpaBelow) return { zone: "red", description: `Your CGPA is below our ${criteria.redCgpaBelow.toFixed(1)} preparation guide. A personal review can help you explore suitable study options and next steps.` };
  if (profile.ieltsOverall !== null && profile.ieltsOverall > criteria.ieltsGreenAbove) return { zone: "green", description: "Your profile meets our green preparation guide. Book a session to review suitable master’s programmes and their requirements." };
  return { zone: "grey", description: "Your profile needs a closer review of language and course requirements. Book a session so we can help you plan your next steps." };
}

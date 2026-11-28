import type { IconName } from "@/components/icon";

type OfficialSource = { title: string; url: string };
type Requirement = { title: string; description: string; sourceIds: number[] };
export type Service = {
  slug: string;
  title: string;
  icon: IconName;
  description: string;
  seoTitle: string;
  introduction: string;
  highlights: string[];
  requirements: Requirement[];
  documents: string[];
  documentNote: string;
  pakistanNote: string;
  steps: { title: string; description: string }[];
  support: string[];
  sources: OfficialSource[];
  guide?: { href: string; label: string };
};

export const requirementsReviewedAt = "2026-11-29";
export const requirementsReviewLabel = "29 November 2026";

const studentVisaSource = { title: "German Missions in Pakistan: student visa procedure", url: "https://pakistan.diplo.de/pk-en/service/2-study-visa-seite-1676104" };
const studyRequirementsSource = { title: "Make it in Germany: visa for studying", url: "https://www.make-it-in-germany.com/en/visa-recognition/visa-types/studying" };
const pakistanAdmissionsSource = { title: "DAAD Pakistan: admission requirements", url: "https://www.daad.pk/en/study-research-in-germany/eight-steps-to-germany/getting-started/" };
const pakistanDocumentsSource = { title: "uni-assist: documents from Pakistan", url: "https://www.uni-assist.de/en/tools/info-country-by-country/details-country/country/pk/" };
const translationsSource = { title: "uni-assist: educational certificates and translations", url: "https://www.uni-assist.de/en/how-to-apply/plan-your-application/educational-certificates-translations/" };

export const services: Service[] = [
  {
    slug: "study-visa",
    title: "Study Visa",
    icon: "passport",
    description: "Complete visa guidance — from documentation to interview preparation.",
    seoTitle: "Germany Study Visa Requirements for Pakistani Students",
    introduction: "Prepare for your German student visa from Pakistan with a clear overview of admission, funding, language evidence, and application documents.",
    highlights: ["Pakistani applicants", "National study visa", "Admission & documentation"],
    requirements: [
      { title: "An appropriate admission offer", description: "Prepare the German institution’s admission letter. A preparatory course or conditional offer may need a different document set from a full degree admission.", sourceIds: [1] },
      { title: "Evidence of living costs", description: "Accepted routes can include a blocked account, scholarship, or formal declaration of commitment. Confirm the current amount and accepted evidence before arranging funds.", sourceIds: [1, 2] },
      { title: "Language evidence for your course", description: "Meet the language conditions of your offer and visa category. English- and German-taught courses have different requirements; there is no single IELTS score for every applicant.", sourceIds: [1] },
      { title: "Complete academic records", description: "Upload previous certificates and transcripts, plus tuition payment evidence where applicable. The mission identifies these as mandatory even if the portal labels them optional.", sourceIds: [0] },
      { title: "The correct application procedure", description: "Student visa applications for Islamabad and Karachi use the Consular Services Portal. Complete its questionnaire and respond to any request for corrections before the appointment stage.", sourceIds: [0] },
    ],
    documents: ["Passport, identity documents, application forms, and photographs requested in the portal", "Admission letter and any conditions or updated enrolment evidence", "School and university certificates, transcripts, and requested attestations", "Language certificate or other evidence accepted for your course", "Funding evidence and tuition payment confirmation where applicable", "Study plan, CV, and insurance evidence if requested by your checklist"],
    documentNote: "Use the portal’s personalised checklist for the final document list. Keep originals available and upload clear, complete scans.",
    pakistanNote: "Check the mission responsible for your residence. The Pakistan student visa page assigns Punjab, ICT, KP, AJK, and Gilgit-Baltistan to Islamabad, and Sindh and Balochistan to Karachi. Recheck the current instructions before applying.",
    steps: [
      { title: "Review your admission", description: "Check the course, intake, admission conditions, and language evidence together." },
      { title: "Prepare your file", description: "Arrange funding evidence and organise documents against your portal checklist." },
      { title: "Submit and follow instructions", description: "Complete the official process and prepare to discuss your study plans." },
    ],
    support: ["Admission and document review", "Application checklist planning", "Study plan and interview preparation"],
    sources: [studentVisaSource, studyRequirementsSource, { title: "German Missions in Pakistan: financing your stay", url: "https://pakistan.diplo.de/pk-en/service/1995528-1995528" }],
    guide: { href: "/blog/germany-student-visa-checklist/", label: "Read our student visa guide" },
  },
  {
    slug: "bachelors-admissions",
    title: "Bachelor’s Admissions",
    icon: "graduation",
    description: "Find the right bachelor’s program, meet admission requirements, and apply with confidence.",
    seoTitle: "Bachelor’s in Germany: Requirements for Pakistani Applicants",
    introduction: "Understand how your Pakistani school qualifications can lead to a bachelor’s degree in Germany, including direct entry and Studienkolleg preparation.",
    highlights: ["HSSC / FSc / A levels", "Entrance qualification check", "Course-specific admission"],
    requirements: [
      { title: "Check your entrance qualification", description: "HSSC/FSc alone generally does not provide direct university entry. DAAD Pakistan describes Studienkolleg plus its final examination, or one successful undergraduate year in Pakistan followed by application in the same field, as possible routes.", sourceIds: [0] },
      { title: "Review A-level subjects separately", description: "A-level holders may qualify for direct admission depending on their subjects and results. Ask the receiving university to assess your exact combination.", sourceIds: [0] },
      { title: "Meet the teaching-language requirement", description: "Check the programme’s accepted German or English certificates and minimum scores. Studienkolleg has its own language and entrance requirements.", sourceIds: [0, 1] },
      { title: "Prepare complete education records", description: "Include your school certificate and subject marks, plus previous university records when relevant. Follow Pakistan-specific document instructions and the university’s attestation requirements.", sourceIds: [2, 3] },
      { title: "Follow the programme’s application route", description: "Confirm whether to apply directly or through uni-assist, and check the applicable intake, selection rules, and deadline with the university.", sourceIds: [0, 1] },
    ],
    documents: ["Passport identification page", "SSC and HSSC/FSc records, or O/A-level records as applicable", "University enrolment and transcripts if using previous studies for entry", "Accepted language evidence", "Required attestations, certified copies, and translations", "Any programme-specific portfolio, entrance test, or supporting statement"],
    documentNote: "For uni-assist, submit complete certificates in the original language, with an accepted German or English translation when needed. English-issued certificates normally do not need translation.",
    pakistanNote: "Your qualification pathway must be checked before course shortlisting. One year of prior study does not automatically make every German programme available; subject restrictions and the university’s assessment still matter.",
    steps: [
      { title: "Check your qualification pathway", description: "Share your school records and any completed university studies for an initial review." },
      { title: "Shortlist suitable programmes", description: "Compare subjects, teaching language, selection criteria, and intake dates." },
      { title: "Prepare your applications", description: "Organise each university’s file, then plan the student visa stage after admission." },
    ],
    support: ["Entrance-route and profile review", "University and programme shortlisting", "Application preparation and tracking"],
    sources: [pakistanAdmissionsSource, { title: "DAAD: study admission and language requirements", url: "https://www.daad.de/en/studying-in-germany/requirements/overview/" }, pakistanDocumentsSource, translationsSource],
  },
  {
    slug: "masters-admissions",
    title: "Master’s Admissions",
    icon: "graduation",
    description: "Personalized support for selecting, shortlisting, and applying to the best master’s programs in Germany.",
    seoTitle: "Master’s in Germany: Requirements for Pakistani Applicants",
    introduction: "Plan a master’s application around your degree, academic subjects, grades, and language evidence, with document guidance for Pakistani graduates.",
    highlights: ["Bachelor’s degree review", "Academic subject match", "Programme-specific criteria"],
    requirements: [
      { title: "A suitable recognised first degree", description: "You generally need a related undergraduate qualification equivalent to a German bachelor’s degree. DAAD Pakistan describes 16 years of education as the usual starting point for Pakistani master’s applicants.", sourceIds: [0, 1] },
      { title: "Match the course’s academic criteria", description: "Each university sets its subject, grade, and additional admission conditions. Check your degree and transcript against the specific programme; no single CGPA threshold applies to all courses.", sourceIds: [0] },
      { title: "Provide accepted language evidence", description: "English-taught and German-taught degrees set their own language conditions. Check whether your proposed certificate or previous teaching-language evidence is accepted.", sourceIds: [0, 1] },
      { title: "Prepare Pakistan-specific documents", description: "uni-assist requests HEC-attested degree records and the minimum CGPA or percentage required to earn your degree. A single course’s passing mark is not sufficient.", sourceIds: [2] },
      { title: "Confirm the route and deadline", description: "Check whether the programme uses a direct application, uni-assist assessment, or a preliminary document review. Confirm rules for applications before graduation individually.", sourceIds: [0] },
    ],
    documents: ["Passport identification page", "Degree certificate and complete transcripts, with required HEC attestations", "Official grading scale and minimum grade required for the award of your degree", "Accepted English or German language evidence", "CV, motivation letter, references, or experience records when requested", "Complete originals and accepted translations where applicable"],
    documentNote: "A VPD or uni-assist evaluation, where requested, is a document assessment rather than an admission offer. Follow the university’s final application instructions.",
    pakistanNote: "HEC attestation and German qualification recognition serve different purposes. Your university and degree must also meet the receiving institution’s recognition and academic requirements.",
    steps: [
      { title: "Map your academic background", description: "Review your degree, transcript, grading scale, and intended specialisation." },
      { title: "Build a realistic shortlist", description: "Compare course requirements with your subjects, grades, and language evidence." },
      { title: "Prepare and submit", description: "Assemble tailored applications and track each university’s conditions and replies." },
    ],
    support: ["Transcript and profile review", "Programme matching and shortlisting", "Application and supporting-document guidance"],
    sources: [{ title: "uni-assist: master’s admission criteria", url: "https://www.uni-assist.de/en/how-to-apply/get-information/master/" }, pakistanAdmissionsSource, pakistanDocumentsSource, translationsSource],
    guide: { href: "/blog/masters-in-germany-application-guide/", label: "Read our master’s application guide" },
  },
  {
    slug: "ausbildung",
    title: "Ausbildung Guidance",
    icon: "gear",
    description: "Get step-by-step support for vocational training (Ausbildung) — applications, contracts, and visa.",
    seoTitle: "Ausbildung in Germany: Requirements for Pakistani Applicants",
    introduction: "Explore vocational training in Germany and prepare for the employer, language, document, and visa requirements from Pakistan.",
    highlights: ["Vocational training", "Usually German B1 or higher", "Training place & funding"],
    requirements: [
      { title: "A confirmed training place", description: "For the training visa, provide evidence of an in-company or school-based training place. Review the contract or admission details and the training plan where requested.", sourceIds: [0, 3] },
      { title: "Sufficient German for training", description: "B1 is generally expected for qualified vocational training. The employer or school may require more; specific preparatory-language arrangements can apply under the official visa rules.", sourceIds: [0, 2] },
      { title: "The employer or school’s entry criteria", description: "Education requirements vary by training type. Dual training has no single legally prescribed school certificate; employers select applicants, while school-based routes can require certificate recognition.", sourceIds: [2] },
      { title: "A plan to cover living expenses", description: "Training pay may count towards financial evidence. If it does not meet the relevant threshold, additional accepted funding can be needed; school-based training has separate funding conditions.", sourceIds: [0, 3] },
      { title: "Follow your mission’s instructions", description: "The Pakistan vocational training page directs Islamabad applications to the Consular Services Portal and currently describes an in-person procedure for Karachi. Check the live instructions before booking or submitting.", sourceIds: [1] },
    ],
    documents: ["Passport, identity documents, forms, and photographs from your checklist", "Training contract or school admission and any required training plan", "School certificates, vocational records, and requested attestations", "German language evidence accepted for your route", "Training allowance details and any additional funding evidence", "CV, relevant experience, and insurance evidence requested by the mission"],
    documentNote: "Keep the start date, salary, job title, and personal details consistent across the contract and application. Use the current mission or portal checklist for the final list.",
    pakistanNote: "A visa to search for a training place is a separate route with additional conditions. Its age rules should not be treated as a universal age limit for applicants who already have a training place.",
    steps: [
      { title: "Choose a training field", description: "Discuss your education, interests, and German language preparation." },
      { title: "Prepare employer applications", description: "Build a CV and supporting file for suitable advertised training positions." },
      { title: "Review the offer and visa file", description: "Check the training documents, funding evidence, and responsible mission’s process." },
    ],
    support: ["Training pathway and profile guidance", "CV and employer-application preparation", "Contract and visa-document review"],
    sources: [{ title: "Make it in Germany: vocational training visa", url: "https://www.make-it-in-germany.com/en/visa-recognition/visa-types/training" }, { title: "German Missions in Pakistan: vocational training procedure", url: "https://pakistan.diplo.de/pk-en/service/2632952-2632952" }, { title: "Make it in Germany: training entry requirements", url: "https://www.make-it-in-germany.com/en/study-vocational-training/training-in-germany/requirements" }, { title: "Consular Services Portal: vocational training", url: "https://digital.diplo.de/aus-und-weiterbildung?ui_locales=en" }],
    guide: { href: "/blog/ausbildung-in-germany-requirements-application/", label: "Read our Ausbildung guide" },
  },
  {
    slug: "opportunity-card",
    title: "Opportunity Card",
    icon: "card",
    description: "Your pathway to Germany for job search and career opportunities — eligibility, documents, and application support.",
    seoTitle: "Germany Opportunity Card Requirements for Pakistani Applicants",
    introduction: "Understand the two Opportunity Card pathways and prepare evidence for your qualifications, language skills, finances, and job-search plans.",
    highlights: ["Chancenkarte", "Two qualification routes", "Job-search preparation"],
    requirements: [
      { title: "Check the recognised-qualification route", description: "A German qualification or a foreign qualification fully recognised in Germany can qualify you as a skilled worker without the points test. This route does not require formal language proof, although German helps with job searching.", sourceIds: [0] },
      { title: "Check the points-based route", description: "Otherwise, you need an eligible qualification recognised in its country of award; non-academic vocational training must last at least two years. You must also satisfy the language, points, and funding requirements.", sourceIds: [1] },
      { title: "Meet language and points conditions", description: "For the points route, show German at least A1 or English at least B2, and at least six points. Support each claimed criterion with evidence.", sourceIds: [1] },
      { title: "Document your qualification properly", description: "For academic qualifications, check the required anabin results or ZAB Statement of Comparability. For vocational qualifications, follow the relevant recognition or Digital Statement on Professional Qualification route.", sourceIds: [0] },
      { title: "Show sufficient financial means", description: "Prepare accepted evidence for the job-search stay, such as a blocked account or declaration of commitment. Check the current amount and the application checklist before transferring funds.", sourceIds: [0, 1] },
    ],
    documents: ["Passport and identity/application records requested by the portal", "Academic degree or vocational qualification and transcripts", "Recognition, anabin, or ZAB evidence appropriate to your route", "Language certificates for the points route", "Evidence supporting points claimed, such as relevant experience", "Funding evidence and other documents requested for your application"],
    documentNote: "Use the official Opportunity Card portal and self-check to identify your route. A points estimate is useful for preparation but is not a visa decision.",
    pakistanNote: "Pakistani qualifications need the evidence specified for your chosen route. HEC attestation alone is not a substitute for the German recognition or comparability evidence required for that route. The card supports a job search; it does not promise employment.",
    steps: [
      { title: "Identify your route", description: "Review your qualification status and use the official eligibility self-check." },
      { title: "Organise supporting evidence", description: "Prepare recognition, language, experience, and funding records for your application." },
      { title: "Prepare your job search", description: "Build an employer-focused CV and plan realistic target roles alongside the visa process." },
    ],
    support: ["Qualification-route and profile review", "Document and points-evidence planning", "CV and job-search preparation"],
    sources: [{ title: "Make it in Germany: Opportunity Card requirements and self-check", url: "https://www.make-it-in-germany.com/en/visa-recognition/opportunity-card/job-search" }, { title: "Consular Services Portal: Opportunity Card application", url: "https://digital.diplo.de/chancenkarte" }],
  },
];

export function getService(slug: string) {
  return services.find(service => service.slug === slug);
}

export type BlogSection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  sourceIds?: number[];
};

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  image: string;
  imageAlt: string;
  imageLabel: string;
  publishedAt: string;
  updatedAt: string;
  introduction: string;
  takeaway: string;
  sections: BlogSection[];
  faqs: { question: string; answer: string }[];
  sources: { title: string; url: string }[];
  toolLink?: { label: string; href: string };
};

const publicationDate = "2026-11-29T00:00:00+04:00";

export const blogPosts: BlogPost[] = [
  {
    slug: "germany-student-visa-checklist",
    title: "Germany Student Visa Checklist: Documents and Application Steps",
    seoTitle: "Germany Student Visa Checklist & Application Steps",
    description: "Prepare your Germany student visa application with a practical document checklist, funding and insurance guidance, and links to official requirements.",
    category: "Student Visa",
    image: "/images/visa-guide.jpg",
    imageAlt: "Applicant reviewing and signing documents at a desk",
    imageLabel: "STUDENT VISA GUIDE",
    publishedAt: publicationDate,
    updatedAt: publicationDate,
    introduction: "A Germany student visa application is easier to manage when you treat it as a document project rather than a last-minute appointment. This guide helps international students organize the main preparation tasks, identify the right official checklist, and keep university admission separate from the visa decision.",
    takeaway: "Use the checklist from the German mission responsible for your place of residence. A general online checklist helps you prepare, but it cannot replace that mission’s current instructions.",
    sections: [
      {
        id: "confirm-your-route", title: "Start by confirming the right study route",
        paragraphs: ["First establish whether you need an entry visa and which study-related category fits your situation. An offer for a degree course, a preparatory course, and a plan to seek a university place are different starting points. The official Make it in Germany study-visa guidance explains the main categories and links to the application process.", "Save the exact checklist and application instructions relevant to your circumstances, including the date you accessed them. Create a simple tracker with columns for each requested item, the required format, its status, and the next action. This makes missing documents easier to spot."],
        sourceIds: [0],
      },
      {
        id: "document-checklist", title: "Build your student visa document checklist",
        paragraphs: ["Use these categories to organize your folder, then match every category against the responsible mission’s list. The documents and formats requested can differ by application route and location. Do not assume that a checklist shared by another applicant applies to you."],
        bullets: ["Identity and application: passport, application forms, photographs, and any declarations requested.", "Study plans: admission or other evidence appropriate to your route, plus academic records where requested.", "Language evidence: certificates or other proof accepted for your course and application.", "Living costs and insurance: the financial and health-insurance evidence specified for your application.", "Supporting records: translations, certifications, and country-specific documents if listed."],
        sourceIds: [0, 2],
      },
      {
        id: "proof-of-funding", title: "Check proof of funding before choosing a provider",
        paragraphs: ["Proof of funding is not limited to one commercial product. The Federal Foreign Office explains several possible forms of evidence, including qualifying scholarships, a blocked account, and other accepted arrangements. Which evidence works for your case must be checked with the mission.", "Verify the current financial threshold directly before arranging funds. Compare account setup instructions, transfer time, charges, and the format of the confirmation. Keep a copy of the confirmation and check that your name matches your passport. Avoid relying on an amount quoted in an old video or social post."],
        sourceIds: [1],
      },
      {
        id: "health-insurance", title: "Plan insurance for your arrival and enrolment",
        paragraphs: ["Ask your insurer how the proposed coverage fits your visa period and the transition into university enrolment. The Federal Foreign Office distinguishes insurance for the entry period from the coverage required when living and studying in Germany. Confirm the relevant dates and evidence before buying a policy.", "A useful question to send the provider is: ‘Can you confirm the period covered and whether this certificate meets the requirements stated in my mission’s checklist?’ Retain the written response with your application records."],
        sourceIds: [2],
      },
      {
        id: "submission-and-tracking", title: "Review the application and keep a submission record",
        paragraphs: ["Before submission, compare names, dates, course details, and document versions across the complete folder. Open every uploaded file and check that all pages are readable. Follow the mission’s instructions for online steps and any in-person appointment.", "Keep your submission confirmation, reference numbers, and copies of correspondence in one place. Coordinate with your university about enrolment dates while your application is being processed; do not build your plans around a promised visa date from an unofficial source. GOFASTGERMANY can help you organize preparation, while the competent authorities decide applications."],
      },
    ],
    faqs: [
      { question: "Is a blocked account the only way to prove student funding?", answer: "No. The Federal Foreign Office lists several possible forms of evidence. Check which option and current amount the responsible German mission will accept for your application." },
      { question: "Does university admission guarantee a German student visa?", answer: "No. Admission and the visa application are separate decisions. You still need to meet the requirements of the relevant visa category." },
      { question: "Where should I get my final document checklist?", answer: "Use the current instructions from the German mission responsible for your residence and your application route. Treat this article as a preparation guide." },
    ],
    sources: [
      { title: "Make it in Germany: visa for studying", url: "https://www.make-it-in-germany.com/en/visa-recognition/visa-types/studying" },
      { title: "Federal Foreign Office: proof of student financing", url: "https://www.auswaertiges-amt.de/en/visa-service/buergerservice/faq/08-finanzierung-606696" },
      { title: "Federal Foreign Office: health insurance for national visas", url: "https://www.auswaertiges-amt.de/en/2804434-2804434" },
    ],
  },
  {
    slug: "masters-in-germany-application-guide",
    title: "How to Apply for a Master’s in Germany: A Step-by-Step Guide",
    seoTitle: "Master’s in Germany: Application & Document Guide",
    description: "Plan your master’s application in Germany: shortlist suitable courses, check entry requirements, prepare documents, and understand application routes.",
    category: "University Admissions",
    image: "/images/language-guide.jpg",
    imageAlt: "Open books and study materials for university application research",
    imageLabel: "MASTER’S IN GERMANY",
    publishedAt: publicationDate,
    updatedAt: publicationDate,
    introduction: "Applying for a master’s in Germany starts with finding a course that fits your academic background. A famous university name or an attractive city is only part of the decision. Your subject preparation, the course’s published criteria, and a complete application matter more than sending the same documents to a large number of programs.",
    takeaway: "Make a separate requirements sheet for every course. Germany does not have one universal master’s admission checklist or application deadline.",
    sections: [
      {
        id: "course-shortlist", title: "Shortlist courses around your academic background",
        paragraphs: ["Start with what you want to study and the work you hope to do after graduation. Compare the course curriculum, required prior subjects, language of instruction, and application route. Read the department’s information as well as the general international admissions page.", "Uni-assist explains that master’s applicants generally need a relevant first degree equivalent to a German bachelor’s degree. Additional conditions depend on the university and course. A degree title alone may not show whether you have studied the required content, so keep your transcript and module descriptions available while researching."],
        sourceIds: [0],
      },
      {
        id: "admission-requirements", title: "Compare entry and language requirements carefully",
        paragraphs: ["For each course, record the academic conditions, any published grade criteria, required language evidence, and additional selection steps. Do not transfer a requirement from one course to another simply because the subjects look similar. The institution makes the admission decision.", "Separate ‘required’, ‘recommended’, and ‘unclear’ items in your notes. If a requirement is unclear, ask the admissions office a precise question and keep its answer. DAAD’s requirements overview is a useful starting point for understanding recognition and the role of the university’s International Office."],
        sourceIds: [1],
      },
      {
        id: "application-documents", title: "Prepare a course-specific application folder",
        paragraphs: ["Build a master folder with your documents, then create a submission checklist for each university. The university’s current instructions determine what you actually need. Label files consistently and retain the originals alongside any requested translations."],
        bullets: ["Academic evidence: degree certificate or permitted provisional evidence, transcripts, and grading-scale information.", "Language evidence: certificates that match the course’s accepted tests and validity rules.", "Application materials: a CV, motivation statement, references, or portfolio when requested.", "Course evidence: module descriptions or other material needed to explain your academic preparation.", "Additional requirements: any country-specific verification or certification named in the official instructions."],
      },
      {
        id: "application-route", title: "Check whether you apply directly or through uni-assist",
        paragraphs: ["Follow the route stated by the university. Some applications involve uni-assist; others are handled directly. If the university asks for a VPD, read both sets of instructions carefully: obtaining that preliminary review document does not, by itself, complete an application to the university.", "Create a timeline working backwards from the course’s actual deadline. Add your own earlier targets for tests, document preparation, review, and submission. These are planning buffers, not official processing-time promises. Leave space to fix incomplete records instead of aiming to upload everything on the last day."],
        sourceIds: [2],
      },
      {
        id: "motivation-and-review", title: "Write a specific motivation statement and review the whole application",
        paragraphs: ["Explain why your previous studies prepare you for this course. Refer to relevant projects, methods, or academic interests and connect them to the curriculum. A concrete example is more useful than repeated claims that you are passionate or hardworking. Follow the requested length and format.", "Before submission, check that the course name, dates, and qualification details are consistent throughout your files. Keep receipts and application references. Once you receive an offer, review its conditions, your funding plan, and the separate steps for enrolment and any required visa. An offer is an important milestone, not the end of preparation."],
      },
    ],
    faqs: [
      { question: "Do all German master’s courses use uni-assist?", answer: "No. The application route depends on the university and course. Follow the official course page rather than assuming one portal works for every application." },
      { question: "Can I use one motivation letter for every university?", answer: "You can reuse your factual background, but tailor the explanation of academic fit to each course and follow its instructions. Check every institution and course name before submitting." },
      { question: "Is a German grade estimate enough to decide admission eligibility?", answer: "No. The receiving institution decides how to assess your qualifications, and a course may have subject, language, or other selection criteria alongside grades." },
    ],
    sources: [
      { title: "uni-assist: master’s application criteria", url: "https://www.uni-assist.de/en/how-to-apply/get-information/master/" },
      { title: "DAAD: requirements for studying in Germany", url: "https://www.daad.de/en/studying-in-germany/requirements/overview/" },
      { title: "uni-assist: preliminary review documentation (VPD)", url: "https://www.uni-assist.de/en/how-to-apply/plan-your-application/vpd/" },
    ],
    toolLink: { label: "Explore our study preparation tools", href: "/#tools" },
  },
  {
    slug: "ausbildung-in-germany-requirements-application",
    title: "Ausbildung in Germany: Requirements and Application Guide",
    seoTitle: "Ausbildung in Germany: Requirements & How to Apply",
    description: "Explore Ausbildung in Germany, including training routes, German language preparation, application documents, and visa planning for international applicants.",
    category: "Ausbildung",
    image: "/images/study-desk.jpg",
    imageAlt: "Organized workspace for researching vocational training opportunities",
    imageLabel: "YOUR AUSBILDUNG PATH",
    publishedAt: publicationDate,
    updatedAt: publicationDate,
    introduction: "Ausbildung is a vocational training pathway for building practical skills in a profession in Germany. For an international applicant, the most useful first step is to identify a suitable occupation and understand its training route. Language preparation, employer or school selection, and immigration planning then become easier to organize.",
    takeaway: "A training place, language readiness, and permission to enter or stay in Germany are related but separate questions. Check each one instead of treating an offer as a complete relocation plan.",
    sections: [
      {
        id: "training-routes", title: "Understand dual and school-based vocational training",
        paragraphs: ["Company-based and school-based training do not have identical entry conditions. The official Make it in Germany requirements page explains that employers set selection criteria for dual training, while school-based routes have their own qualification and recognition conditions. Research the exact occupation before collecting documents.", "Make a comparison sheet for the roles that interest you. Include the working environment, training provider, location, start date, and selection process. Think about whether you would enjoy the everyday tasks, not only the idea of moving abroad. Use that research to narrow your choices before applying."],
        sourceIds: [0],
      },
      {
        id: "language-preparation", title: "Prepare German for learning and working",
        paragraphs: ["German is important for understanding lessons, communicating at work, and following instructions. The vocational-training visa guidance says B1 is normally required, with the assessment depending on the circumstances described there. An employer or school may expect stronger skills for a particular role.", "Build your language plan around real situations: introducing yourself, explaining your background, asking for clarification, and understanding workplace vocabulary. Schedule speaking practice as well as exam preparation. A certificate can document a level, but you also need the confidence to use the language during interviews and training."],
        sourceIds: [0, 1],
      },
      {
        id: "application-folder", title: "Create an application that explains your interest in the profession",
        paragraphs: ["Read each vacancy or school application page and build a checklist from its instructions. Prepare clear, accurate documents rather than an identical bundle for every role. Your cover letter should connect your interests and experience to the specific training opportunity."],
        bullets: ["A concise CV with consistent education and employment dates.", "A targeted cover letter explaining why you chose the profession and provider.", "School certificates and any translations or recognition evidence specifically requested.", "Language certificates and relevant practical experience, where available.", "A tracker for submitted applications, replies, interviews, and follow-up tasks."],
      },
      {
        id: "offer-and-finances", title: "Review the offer and plan your living costs",
        paragraphs: ["When you receive an offer, read the conditions and ask about anything unclear before making commitments. Record the training start date, workplace or school location, and any documents you still need to provide. Keep the signed agreement and related correspondence together.", "If you need a training visa, the official guidance covers evidence of the training place, language, and ability to support yourself. It also explains how training income can be considered and when additional financial evidence may be necessary. Check the current amounts for your route rather than assuming every training allowance covers the requirement. Separately, budget for housing, travel, and initial setup costs."],
        sourceIds: [1],
      },
      {
        id: "interview-and-arrival", title: "Prepare for interviews and a practical arrival plan",
        paragraphs: ["Practice explaining why you chose the profession, what you know about the provider, and how you have prepared for training in German. Give honest examples from school, work, volunteering, or personal projects. Prepare questions about supervision, the learning schedule, and the first weeks.", "Once your plans are confirmed, coordinate your arrival with the training provider. Make a checklist for accommodation, documents to carry, insurance questions, and local administrative steps. GOFASTGERMANY can help you organize your preparation and questions; selection and immigration decisions remain with the relevant employer, school, and authorities."],
      },
    ],
    faqs: [
      { question: "Is Ausbildung the same as a university degree?", answer: "No. Ausbildung is vocational training focused on a profession. Choose between vocational and academic pathways based on your goals and the actual course or training structure." },
      { question: "Is B1 German always enough for Ausbildung?", answer: "Do not assume it is. B1 is the normal level described in the vocational-training visa guidance, but the provider, occupation, and your circumstances can affect what is needed." },
      { question: "Does a training contract automatically provide a visa?", answer: "No. If you require a visa, you must complete the relevant application and satisfy its conditions. The training agreement is one part of that process." },
    ],
    sources: [
      { title: "Make it in Germany: requirements for vocational training", url: "https://www.make-it-in-germany.com/en/study-vocational-training/training-in-germany/requirements" },
      { title: "Make it in Germany: visa for vocational training", url: "https://www.make-it-in-germany.com/en/visa-recognition/visa-types/training" },
    ],
  },
  {
    slug: "german-grade-conversion-bavarian-formula",
    title: "German Grade Conversion: How the Bavarian Formula Works",
    seoTitle: "German Grade Conversion: Bavarian Formula Explained",
    description: "Learn how to estimate a German grade using the modified Bavarian formula, with a worked example, common mistakes, and a free grade calculator.",
    category: "Application Tools",
    image: "/images/sop-guide.jpg",
    imageAlt: "Notes and writing materials for checking academic application details",
    imageLabel: "GERMAN GRADE CONVERSION",
    publishedAt: publicationDate,
    updatedAt: publicationDate,
    introduction: "A German grade conversion can help you understand how your academic result might be expressed on a different scale. The modified Bavarian formula is one method used for this purpose. The useful distinction is between an estimate you calculate yourself and the official assessment made by a receiving university or evaluation body.",
    takeaway: "Use the best possible grade, the lowest passing grade, and your result from the same grading scale. An estimate is a planning aid, not an admission decision.",
    sections: [
      {
        id: "understand-the-formula", title: "What is the modified Bavarian formula?",
        paragraphs: ["TUM publishes the modified Bavarian formula as a method for converting grades earned outside Germany. It uses three values: the best possible result, the minimum result that counts as a pass, and the grade you obtained. On the resulting German scale, 1.0 represents the best result and 4.0 the passing boundary in this calculation.", "The formula is: German grade = 1 + 3 × (best grade − obtained grade) ÷ (best grade − lowest passing grade). The best and passing grades must differ; otherwise the calculation would divide by zero."],
        sourceIds: [0],
      },
      {
        id: "worked-example", title: "Worked example: converting 80 out of 100",
        paragraphs: ["Suppose a particular grading system has a best possible score of 100 and a lowest passing score of 40. A student receives 80. This example uses those stated boundaries; it does not assume that every percentage-based institution has a passing score of 40."],
        bullets: ["Find the difference between the best and obtained results: 100 − 80 = 20.", "Find the passing range: 100 − 40 = 60.", "Divide the first difference by the range: 20 ÷ 60 = one third.", "Multiply by three and add one: 1 + 3 × one third = 2.00."],
      },
      {
        id: "choose-correct-inputs", title: "Get the grading scale before entering numbers",
        paragraphs: ["Look for an official explanation on your transcript, a grading key, or a statement from your institution. The lowest passing grade is not necessarily zero, and the best possible grade is not necessarily the highest mark someone in your class received.", "Keep the evidence explaining your scale with your academic records. If you cannot identify a required value, ask your institution rather than guessing. This is particularly useful when you later need to explain how an estimate was produced or provide grading information with an application."],
      },
      {
        id: "common-mistakes", title: "Avoid mixing scales, letters, and unofficial conversions",
        paragraphs: ["Do not combine a percentage result with a GPA passing boundary. All three inputs must describe the same system. A letter grade also needs an appropriate numerical interpretation before it can be used; assigning arbitrary numbers to letters creates a misleading result.", "TUM’s School of Computation, Information and Technology explains that some grading systems require additional handling, such as interpreting letter grades or linearizing non-linear scales. Those institutional rules are a reason to keep a simple online calculation separate from the official assessment."],
        bullets: ["Check that your result lies between the best and lowest passing grades.", "Do not round your original result early just to improve the estimate.", "Do not assume that a university uses your calculator’s display precision as its official rounding rule.", "Review subject and language criteria even when your estimated grade looks suitable."],
        sourceIds: [1],
      },
      {
        id: "use-the-calculator", title: "Use the calculator, then check the course’s assessment rules",
        paragraphs: ["Our free German Grade Calculator applies the modified Bavarian formula to the values you supply. You can enter the example above to check your understanding, then calculate an indicative result using your own documented scale.", "Save the inputs and result with your application notes. Compare them with the university’s published assessment instructions, and ask admissions staff about unfamiliar systems. Your grade is one part of your academic profile; a numerical conversion alone cannot establish recognition of your qualification or guarantee admission."],
      },
    ],
    faqs: [
      { question: "Does 80 percent always convert to a German grade of 2.0?", answer: "No. It does in the example with a maximum of 100 and a passing boundary of 40. A different passing boundary changes the calculation." },
      { question: "Can I directly enter a letter grade into the formula?", answer: "No. The calculation requires numerical values on a consistent scale. Follow the receiving institution’s guidance for the interpretation of letter grades." },
      { question: "Is the calculator’s result an official German grade?", answer: "No. It is an estimate based on your inputs. The university or evaluation body determines the official conversion and assessment." },
    ],
    sources: [
      { title: "TUM: grade conversion using the Bavarian formula", url: "https://www.tum.de/en/studies/application/application-info-portal/grade-conversion-formula-for-grades-earned-outside-germany" },
      { title: "TUM School of CIT: conversion of grades for recognition", url: "https://www.cit.tum.de/en/cit/studies/students/examination-matters-modules/recognition-conversion/" },
    ],
    toolLink: { label: "Open the free German Grade Calculator", href: "/#tools" },
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find(post => post.slug === slug);
}

export function getPostWordCount(post: BlogPost) {
  return [post.introduction, post.takeaway, ...post.sections.flatMap(section => [section.title, ...section.paragraphs, ...(section.bullets || [])]), ...post.faqs.flatMap(faq => [faq.question, faq.answer])].join(" ").trim().split(/\s+/).length;
}

export function getReadingTime(post: BlogPost) {
  return Math.max(1, Math.ceil(getPostWordCount(post) / 200));
}

export function formatBlogDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Baku" }).format(new Date(date));
}

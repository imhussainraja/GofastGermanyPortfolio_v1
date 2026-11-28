import husnainImage from "../../public/success_Stories/Muhammad Husnain.webp";
import zainImage from "../../public/success_Stories/Muhammad Zain Ul Abidin.webp";
import usmanImage from "../../public/success_Stories/Muhammad Usman.webp";

export const successStories = [
  {
    slug: "muhammad-husnain",
    name: "Muhammad Husnain",
    hometown: "Sahiwal",
    headline: "From Sahiwal to Germany: Muhammad Husnain Secures His Study Visa!",
    description: "Another proud milestone for Go Fast Germany! Huge congratulations to Muhammad Husnain from Sahiwal on receiving his German National Study Visa (Type D) issued through the German Embassy in Islamabad. With step-by-step guidance from our team, Husnain successfully navigated the admission and embassy documentation process to begin his academic journey in Germany for the 2026 intake. We wish him every success in his studies and future career!",
    quote: "Thank you so much 😍🥰",
    caption: "Muhammad Husnain (Sahiwal) | Germany Study Visa Approved (Embassy of Germany, Islamabad)",
    image: husnainImage,
  },
  {
    slug: "muhammad-zain-ul-abidin",
    name: "Muhammad Zain Ul Abidin",
    hometown: null,
    headline: "Turning Study Abroad Dreams into Reality: Congratulations to Muhammad Zain Ul Abidin!",
    description: "Go Fast Germany is thrilled to celebrate the visa approval of Muhammad Zain Ul Abidin for higher studies in Germany. Issued by the German Embassy in Islamabad for the 2026 intake, Zain’s Type D Student Visa marks the start of an exciting international chapter. From university application strategy to complete visa file preparation, our team ensured a smooth and stress-free process from start to finish. Best of luck on your upcoming journey to Germany, Zain!",
    quote: null,
    caption: "Muhammad Zain Ul Abidin | Germany Study Visa Approved (2026 Intake – Embassy of Germany, Islamabad)",
    image: zainImage,
  },
  {
    slug: "muhammad-usman",
    name: "Muhammad Usman",
    hometown: null,
    headline: "Another Success Story: Muhammad Usman Approved for His Germany Study Visa!",
    description: "Congratulations to Muhammad Usman on officially receiving his German National Study Visa (Type D) through the German Embassy in Islamabad! With dedicated end-to-end support from Go Fast Germany, Usman completed every requirement smoothly and is now set to begin his studies in Germany for the 2026 intake. We are proud to be part of his academic journey and wish him a bright future ahead!",
    quote: null,
    caption: "Muhammad Usman | Germany Study Visa Approved (2026 Intake – Embassy of Germany, Islamabad)",
    image: usmanImage,
  },
] as const;

export type SuccessStory = (typeof successStories)[number];

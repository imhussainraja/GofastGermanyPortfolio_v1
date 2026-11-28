import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header, SiteProvider, ActionButton } from "@/components/site-interactions";
import { ContentFooter } from "@/components/content-footer";
import { Icon } from "@/components/icon";
import { successStories } from "@/lib/success-stories";
import { absoluteUrl } from "@/lib/site-url";
import "./stories.css";

const title = "Germany Study Visa Success Stories | GOFASTGERMANY";
const description = "Celebrate Muhammad Husnain, Muhammad Zain Ul Abidin, and Muhammad Usman’s Germany study visa approvals for the 2026 intake with Go Fast Germany.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/success-stories/" },
  openGraph: { title, description, url: "/success-stories/", type: "website" },
};

export default function SuccessStoriesPage() {
  const structuredData = {
    "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url: absoluteUrl("/success-stories/"),
    mainEntity: { "@type": "ItemList", itemListElement: successStories.map((story, index) => ({ "@type": "ListItem", position: index + 1, name: story.headline, url: absoluteUrl(`/success-stories/#${story.slug}`) })) },
  };
  return <SiteProvider><a href="#main-content" className="skip-link">Skip to content</a><Header activePage="stories" />
    <main id="main-content" className="success-stories-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <section className="success-stories-intro"><div className="container"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Success Stories</span></nav><p className="eyebrow">Our students. Their next chapter.</p><h1>Big dreams.<br /><span>Milestones worth celebrating.</span></h1><p>Meet the students taking their next step towards Germany with Go Fast Germany. These are their study visa success stories for the 2026 intake.</p><div className="success-stories-pills"><span><Icon name="graduation" />2026 intake</span><span><Icon name="passport" />Germany study visa approvals</span></div></div></section>
      <section className="container success-stories-list" aria-label="Student success stories">{successStories.map((story, index) => <article key={story.slug} id={story.slug} className="success-feature">
        <figure className="success-feature-image"><Image src={story.image} alt={`${story.name}’s German study visa approval shared with Go Fast Germany`} sizes="(max-width: 700px) 100vw, 380px" priority={index === 0} /></figure>
        <div className="success-feature-copy"><span className="success-approved"><Icon name="check" />Germany Study Visa Approved</span><p className="success-student-name">{story.name}{story.hometown ? ` · ${story.hometown}` : ""}</p><h2>{story.headline}</h2><div className="success-facts"><span><Icon name="calendar" />2026 intake</span><span><Icon name="passport" />National Study Visa · Type D</span><span><Icon name="building" />German Embassy, Islamabad</span></div><p className="success-description">{story.description}</p>{story.quote && <blockquote><p>“{story.quote}”</p><cite>— {story.name}, {story.hometown}</cite></blockquote>}</div>
      </article>)}</section>
      <section className="container success-next-step"><div><p className="eyebrow">Your journey starts with a conversation</p><h2>Ready to plan your next step?</h2><p>Talk to Muhammad Tayyab about your study plans and application preparation.</p></div><ActionButton kind="consultation">Book a Consultation <Icon name="plane" /></ActionButton></section>
    </main><ContentFooter />
  </SiteProvider>;
}

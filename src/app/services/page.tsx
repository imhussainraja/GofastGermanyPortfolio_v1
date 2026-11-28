import type { Metadata } from "next";
import Link from "next/link";
import { ServiceCard } from "@/components/service-card";
import { ActionButton } from "@/components/site-interactions";
import { Icon } from "@/components/icon";
import { services, requirementsReviewLabel, requirementsReviewedAt } from "@/lib/services";
import { absoluteUrl } from "@/lib/site-url";

const title = "Germany Services & Requirements for Pakistani Applicants | GOFASTGERMANY";
const description = "Explore Germany study visa, bachelor’s, master’s, Ausbildung, and Opportunity Card requirements for applicants from Pakistan, with official guidance and personal support.";

export const metadata: Metadata = { title, description, alternates: { canonical: "/services/" }, openGraph: { title, description, url: "/services/", type: "website" } };

export default function ServicesIndex() {
  const structuredData = {
    "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url: absoluteUrl("/services/"), dateModified: requirementsReviewedAt,
    mainEntity: { "@type": "ItemList", itemListElement: services.map((service, index) => ({ "@type": "ListItem", position: index + 1, name: service.title, url: absoluteUrl(`/services/${service.slug}/`) })) },
  };
  return <main id="main-content" className="services-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <section className="service-page-hero"><div className="container"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Services</span></nav><p className="eyebrow">Pakistan to Germany</p><h1>Your next step.<br /><span>A clearer path to Germany.</span></h1><p className="service-page-introduction">Explore our services and the general requirements for Pakistani applicants. Choose your pathway for an eligibility overview, document preparation, and official sources.</p><p className="service-reviewed"><Icon name="calendar" />Requirements reviewed <time dateTime={requirementsReviewedAt}>{requirementsReviewLabel}</time></p></div></section>
    <section className="container services-directory" aria-labelledby="choose-pathway"><div className="services-directory-heading"><h2 id="choose-pathway">Choose your pathway</h2><p>Study, train, or prepare for your next career move.</p></div><div className="services-grid">{services.map((service, index) => <ServiceCard key={service.slug} service={service} index={index} />)}</div></section>
    <section className="container service-index-help"><div><p className="eyebrow">Start with your profile</p><h2>Unsure which route fits?</h2><p>Bring your education records, language level, and goals to a consultation with Muhammad Tayyab.</p></div><ActionButton kind="consultation">Book a Consultation <Icon name="plane" /></ActionButton></section>
  </main>;
}

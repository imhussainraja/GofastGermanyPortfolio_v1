import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/icon";
import { ActionButton } from "@/components/site-interactions";
import { getService, services, requirementsReviewLabel, requirementsReviewedAt } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";
import { absoluteUrl } from "@/lib/site-url";

export const dynamicParams = false;
type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(service => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) notFound();
  const title = `${service.seoTitle} | GOFASTGERMANY`;
  const path = `/services/${service.slug}/`;
  return { title, description: service.introduction, alternates: { canonical: path }, openGraph: { title, description: service.introduction, url: path, type: "website" } };
}

export default async function ServicePage({ params }: PageProps) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const url = absoluteUrl(`/services/${service.slug}/`);
  const structuredData = {
    "@context": "https://schema.org", "@graph": [
      { "@type": "WebPage", "@id": url, url, name: service.seoTitle, description: service.introduction, dateModified: requirementsReviewedAt, inLanguage: "en", citation: service.sources.map(source => source.url), mainEntity: { "@type": "Service", name: service.title, description: service.description, provider: { "@type": "Organization", name: "GOFASTGERMANY", url: absoluteUrl("/") }, areaServed: { "@type": "Country", name: "Pakistan" } } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: "Services", item: absoluteUrl("/services/") }, { "@type": "ListItem", position: 3, name: service.title, item: url }] },
    ],
  };
  return <main id="main-content" className="services-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <section className="service-page-hero"><div className="container"><nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/services/">Services</Link><span aria-hidden="true">/</span><span aria-current="page">{service.title}</span></nav><p className="eyebrow">General requirements · Pakistan</p><h1>{service.title}<br /><span>Your pathway to Germany.</span></h1><p className="service-page-introduction">{service.introduction}</p><div className="service-highlight-list">{service.highlights.map(highlight => <span key={highlight}><Icon name="check" />{highlight}</span>)}</div><p className="service-reviewed"><Icon name="calendar" />Reviewed <time dateTime={requirementsReviewedAt}>{requirementsReviewLabel}</time></p></div></section>
    <div className="container service-detail-layout"><div className="service-main-content">
      <section id="general-requirements" className="service-detail-section" aria-labelledby="requirements-title"><p className="eyebrow">Before you apply</p><h2 id="requirements-title">General requirements for Pakistan</h2><p className="service-section-description">Use this overview to prepare. Your programme, employer, and responsible German mission determine the final requirements for your application.</p><div className="service-requirement-grid">{service.requirements.map((requirement, index) => <article className="service-requirement" key={requirement.title}><span className="service-requirement-number">{String(index + 1).padStart(2, "0")}</span><h3>{requirement.title}</h3><p>{requirement.description}</p><div className="service-requirement-sources">Official guidance: {requirement.sourceIds.map(sourceId => <a key={sourceId} href={service.sources[sourceId].url} target="_blank" rel="noopener noreferrer" aria-label={service.sources[sourceId].title}>[{sourceId + 1}]</a>)}</div></article>)}</div></section>
      <section id="documents" className="service-detail-section service-documents" aria-labelledby="documents-title"><div className="service-section-title"><span className="icon-circle"><Icon name="clipboard" /></span><div><p className="eyebrow">Build your file</p><h2 id="documents-title">Documents to prepare</h2></div></div><ul>{service.documents.map(document => <li key={document}><Icon name="check" /><span>{document}</span></li>)}</ul><p className="service-document-note">{service.documentNote}</p><div className="service-pakistan-note"><strong>For applicants from Pakistan</strong><p>{service.pakistanNote}</p></div></section>
      <section id="your-next-steps" className="service-detail-section" aria-labelledby="steps-title"><p className="eyebrow">From planning to preparation</p><h2 id="steps-title">Your next steps with us</h2><ol className="service-process">{service.steps.map((step, index) => <li key={step.title}><span>{index + 1}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></li>)}</ol></section>
      <section id="official-sources" className="service-detail-section service-official-sources" aria-labelledby="sources-title"><h2 id="sources-title">Official sources & current checklists</h2><p>Check the latest instructions before submitting. Financial thresholds, document lists, and application procedures can change.</p><ol>{service.sources.map(source => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.title} <span aria-hidden="true">↗</span></a></li>)}</ol>{service.guide && <Link className="text-link" href={service.guide.href}>{service.guide.label} <span aria-hidden="true">→</span></Link>}</section>
    </div><aside className="service-sidebar"><div className="service-sidebar-inner"><section className="service-support-card"><span className="service-support-icon"><Icon name={service.icon} /></span><h2>How we help</h2><ul>{service.support.map(item => <li key={item}><Icon name="check" /><span>{item}</span></li>)}</ul><ActionButton kind="consultation">Review My Profile <Icon name="plane" /></ActionButton><a className="service-whatsapp-link" href={`${siteConfig.whatsappUrl}?text=${encodeURIComponent(`Hi GoFast Germany, I’m applying from Pakistan and would like guidance on ${service.title}.`)}`} target="_blank" rel="noopener noreferrer"><Icon name="chat" />Ask on WhatsApp</a><p>Admission, visa, and employment decisions are made by the relevant institutions and authorities.</p></section><nav className="service-pathways" aria-label="Explore our services"><h2>Explore our services</h2>{services.map(item => <Link key={item.slug} href={`/services/${item.slug}/`} className={item.slug === service.slug ? "is-current" : undefined} aria-current={item.slug === service.slug ? "page" : undefined}><Icon name={item.icon} />{item.title}<span aria-hidden="true">→</span></Link>)}</nav><nav className="service-on-this-page" aria-label="On this page"><h2>On this page</h2><a href="#general-requirements">General requirements</a><a href="#documents">Documents to prepare</a><a href="#your-next-steps">Your next steps</a><a href="#official-sources">Official sources</a></nav></div></aside></div>
  </main>;
}

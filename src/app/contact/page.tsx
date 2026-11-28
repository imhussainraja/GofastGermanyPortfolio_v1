import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { ContentFooter } from "@/components/content-footer";
import { Header, SiteProvider } from "@/components/site-interactions";
import { Icon } from "@/components/icon";
import { siteConfig } from "@/lib/site-config";
import "./contact.css";

const title = "Contact Us | GOFASTGERMANY";
const description = "Contact GOFASTGERMANY for guidance on studying, vocational training, and your future in Germany. Share your background and questions with our team.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: "/contact/" },
  openGraph: { title, description, url: "/contact/", type: "website" },
};

export default function ContactPage() {
  return <SiteProvider><a className="skip-link" href="#main-content">Skip to content</a><Header activePage="contact" />
    <main id="main-content" className="contact-page"><div className="container contact-layout">
      <section className="contact-intro" aria-labelledby="contact-title"><span className="contact-kicker">Let’s Talk</span><h1 id="contact-title">Book Your <span>Free<br />Consultation</span></h1><p className="contact-intro-description">Tell us about your background and goals. We’ll help you understand your next step towards studying, training, or working in Germany.</p>
        <div className="contact-info-cards">
          <a className="contact-info-card" href={`tel:+${siteConfig.whatsappNumber}`}><span className="contact-info-icon"><Icon name="phone" /></span><span><small>Germany support</small><strong>{siteConfig.displayPhone}</strong></span></a>
          {siteConfig.officeAddress ? <div className="contact-info-card"><span className="contact-info-icon"><Icon name="pin" /></span><span><small>Our office</small><strong>{siteConfig.officeAddress}</strong></span></div> : <Link className="contact-info-card" href="/book-consultation/"><span className="contact-info-icon"><Icon name="calendar" /></span><span><small>Personal consultations</small><strong>Online with Muhammad Tayyab</strong></span></Link>}
          <a className="contact-info-card" href={`mailto:${siteConfig.email}`}><span className="contact-info-icon"><Icon name="mail" /></span><span><small>Email</small><strong>{siteConfig.email}</strong></span></a>
        </div>
        <a className="contact-whatsapp" href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer"><Icon name="chat" />WhatsApp: Germany support</a>
        <p className="contact-booking-link">Prefer to choose a day and time? <Link href="/book-consultation/">Book a session with Muhammad Tayyab.</Link></p>
      </section>
      <ContactForm />
    </div></main>
    <ContentFooter />
  </SiteProvider>;
}

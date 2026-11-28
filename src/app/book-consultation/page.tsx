import type { Metadata } from "next";
import Link from "next/link";
import { ConsultationBookingForm } from "@/components/consultation-booking-form";
import { ContentFooter } from "@/components/content-footer";
import { Header, SiteProvider } from "@/components/site-interactions";
import { Icon } from "@/components/icon";
import { bookingConfig } from "@/lib/booking";
import { siteConfig } from "@/lib/site-config";
import "./booking.css";

export const metadata: Metadata = {
  title: "Book a Session with Muhammad Tayyab | GOFASTGERMANY",
  description: "Request a personal consultation with Muhammad Tayyab. Choose a preferred day and time and tell us about your study or career plans in Germany.",
  alternates: { canonical: "/book-consultation/" },
};

export default function BookConsultation() {
  return <SiteProvider>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <Header activePage="booking" />
    <main className="booking-page" id="main-content">
      <section className="booking-intro container"><nav aria-label="Breadcrumb" className="breadcrumbs"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Book a Session</span></nav><span className="eyebrow">Your next step, together</span><h1>Book a session with<br /><span>{bookingConfig.consultant}</span></h1><p>Choose a preferred day and time, share your plans, and let’s work out your next step towards Germany.</p></section>
      <div className="container booking-layout"><div className="booking-main-card"><div className="booking-card-heading"><h2><Icon name="calendar" />Choose your time. Tell us your plans.</h2><p>Your consultation request will be sent directly to our team for confirmation.</p></div><ConsultationBookingForm /></div>
        <aside className="booking-sidebar"><section className="booking-side-card"><h2>How this works</h2><ol><li><span>1</span><p>Your one-to-one session is with <strong>{bookingConfig.consultant}</strong>.</p></li><li><span>2</span><p>Choose a preferred day and a {bookingConfig.durationMinutes}-minute time window.</p></li><li><span>3</span><p>Share your contact details, qualifications, and desired program.</p></li><li><span>4</span><p>Submit your request. We’ll contact you to confirm availability.</p></li></ol></section><section className="booking-side-card booking-help"><h2>Need a hand?</h2><p>Our team is here to help you take the first step.</p><a href={`tel:+${siteConfig.whatsappNumber}`}><Icon name="phone" />{siteConfig.displayPhone}</a><a href={`mailto:${siteConfig.email}`}><Icon name="mail" />{siteConfig.email}</a><a className="booking-whatsapp-link" href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer"><Icon name="chat" />Talk on WhatsApp</a></section><div className="booking-availability-note"><Icon name="calendar" /><p>Times are shown in <strong>Germany’s local time</strong>. Your selection is a preferred time, and your appointment will be confirmed personally.</p></div></aside>
      </div>
    </main>
    <ContentFooter />
  </SiteProvider>;
}

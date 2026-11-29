import Image from "next/image";
import { Brand } from "@/components/brand";
import { Icon, type IconName } from "@/components/icon";
import { ActionButton, Header, SiteProvider } from "@/components/site-interactions";
import { siteConfig } from "@/lib/site-config";

const services: { title: string; icon: IconName; description: string; bullets: string[] }[] = [
  { title: "Study Visa", icon: "passport", description: "Complete visa guidance — from documentation to interview preparation.", bullets: ["Organize your application documents", "Understand the application process", "Prepare confidently for your interview"] },
  { title: "Bachelor’s Admissions", icon: "graduation", description: "Find the right bachelor’s program, meet admission requirements, and apply with confidence.", bullets: ["Explore courses that match your interests", "Review academic and language requirements", "Build a clear application timeline"] },
  { title: "Master’s Admissions", icon: "graduation", description: "Personalized support for selecting, shortlisting, and applying to the best master’s programs in Germany.", bullets: ["Shortlist programs for your background", "Prepare a strong application", "Keep track of deadlines and next steps"] },
  { title: "Ausbildung Guidance", icon: "gear", description: "Get step-by-step support for vocational training (Ausbildung) — applications, contracts, and visa.", bullets: ["Explore vocational training options", "Get support with application preparation", "Plan your next steps with an advisor"] },
  { title: "Opportunity Card", icon: "card", description: "Your pathway to Germany for job search and career opportunities — eligibility, documents, and application support.", bullets: ["Arrange an individual profile review", "Organize supporting documents", "Discuss your career plans in Germany"] },
];

const benefits: { title: string; description: string; icon: IconName }[] = [
  { title: "Personalized Guidance", description: "Tailored advice based on your profile, goals, and timeline.", icon: "person" },
  { title: "Documentation Support", description: "Complete help with preparing, reviewing, and organizing your documents.", icon: "document" },
  { title: "Fast Communication", description: "Quick, clear, and reliable support — especially on WhatsApp.", icon: "chat" },
  { title: "Proven Europe Pathways", description: "A trusted, result-driven approach to help you study, train, and build a career in Germany.", icon: "rocket" },
];

const journey: { title: string; description: string; icon: IconName }[] = [
  { title: "Consultation", description: "Understand your profile, goals, and the best pathway for you.", icon: "users" },
  { title: "Documentation", description: "Get a clear checklist and expert support to prepare your documents.", icon: "document" },
  { title: "Applications & Visa", description: "Apply to universities / programs and complete your visa process with our guidance.", icon: "plane" },
  { title: "Arrival in Germany", description: "Travel, settle in, and get post-arrival support for a smooth start.", icon: "building" },
];

const stories = [
  { name: "Arjun Mehta", city: "Berlin", initials: "AM", quote: "GOFASTGERMANY made my master’s application and visa process so smooth. The team was always available, clear, and super supportive. I’m now studying at my dream university in Berlin!" },
  { name: "Priya Sharma", city: "Munich", initials: "PS", quote: "I got admitted to an Ausbildung program with their guidance. From documents to visa and even pre-departure tips, everything was well organized. Highly recommend them!" },
  { name: "Rohit Verma", city: "Hamburg", initials: "RV", quote: "The team helped me from shortlisting universities to my visa approval. Their personalized guidance and quick responses really made a difference. A truly reliable partner for Germany!" },
];

const resources = [
  { title: "Visa Checklist for Germany", description: "A practical checklist to help organize your German student visa preparation.", image: "visa-guide.jpg", imageLabel: "VISA CHECKLIST", bullets: ["Start with the current checklist from your German mission", "Organize identity and academic documents", "Collect admission, language, and financial records as requested", "Check translation, certification, and appointment instructions"] },
  { title: "German Language Tips", description: "Practical tips, resources, and strategies to improve your German effectively.", image: "language-guide.jpg", imageLabel: "Learn German.", bullets: ["Build a small, consistent daily learning habit", "Practice listening and speaking together", "Learn vocabulary around everyday situations", "Choose a course and exam that fit your study goals"] },
  { title: "How to Prepare Your SOP", description: "Learn how to write a strong and effective Statement of Purpose for German universities.", image: "sop-guide.jpg", imageLabel: "YOUR STORY. YOUR FUTURE.", bullets: ["Explain your academic background and motivation", "Connect your experience to your chosen course", "Give specific reasons for your university choice", "Write clearly, use your own voice, and proofread carefully"] },
];

function SectionHeading({ title, description }: { title: string; description: string }) {
  return <div className="section-heading"><h2><span>{title}</span></h2><p>{description}</p></div>;
}

export default function Home() {
  return <SiteProvider>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header />
    <main id="main-content">
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-image"><Image src="/images/germany-students-hero.webp" alt="Two students with a laptop and passport in front of the Berlin skyline" fill priority sizes="100vw" /></div>
        <div className="container hero-inner"><div className="hero-copy">
          <h1 id="hero-title">Your Future in<br /><span className="highlight">Germany</span><br />Starts Here</h1>
          <p>Expert guidance for Study Visa, Bachelor’s,<br className="desktop-break" /> Master’s, Ausbildung and<br className="desktop-break" /> Opportunity Card.</p>
          <div className="hero-actions"><ActionButton kind="eligibility">Check Your Eligibility</ActionButton><a href="#services" className="button button-outline">Explore Services</a></div>
          <div className="hero-footnote"><span className="german-flag" />Study <b>·</b> Train <b>·</b> Work <b>·</b> Build Your Career in Germany</div>
        </div>
        <div className="hero-badge badge-study"><Icon name="graduation" /><span>Study in<br />Germany</span></div>
        <div className="hero-badge badge-visa"><Icon name="card" /><span>Visa<br />Guidance</span></div>
        <div className="hero-badge badge-work"><Icon name="briefcase" /><span>Work &<br />Career Opportunities</span></div>
        </div>
        <svg className="german-ribbon" viewBox="0 0 900 180" preserveAspectRatio="none" aria-hidden="true"><path d="M0 180C360 200 510 100 900 0v55C540 140 350 220 0 210Z" fill="#20232a"/><path d="M0 210C350 220 540 140 900 55v35C540 175 350 255 0 245Z" fill="#d72d30"/><path d="M0 245C350 255 540 175 900 90v35C540 210 350 290 0 280Z" fill="#f8c526"/></svg>
      </section>

      <div className="container stats-grid" aria-label="Our experience and support">
        {([{ icon: "users", value: "700+", label: "Students Guided" }, { icon: "calendar", value: "5+", label: "Years Experience" }, { icon: "chat", value: "Fast", label: "WhatsApp Support" }, { icon: "layers", value: "End-to-End", label: "Guidance" }] as const).map(stat => <div className="stat-card" key={stat.label}><span className="icon-circle"><Icon name={stat.icon} /></span><div><strong>{stat.value}</strong><span>{stat.label}</span></div></div>)}
      </div>

      <section className="section container tools-section" id="tools">
        <SectionHeading title="Smart Assessment Tools" description="Make informed decisions with our free, easy-to-use tools before you apply." />
        <div className="tools-grid">
          <article className="tool-card tool-yellow"><Icon name="clipboard" /><h3>Eligibility Checker</h3><p>Find out where to start with your desired program in Germany.</p><ActionButton kind="eligibility">Check Eligibility</ActionButton><Icon name="clipboard" className="tool-watermark" /></article>
          <article className="tool-card tool-red"><Icon name="calculator" /><h3>German Grade Calculator</h3><p>Convert your academic grades to the German grading system (1.0 – 4.0).</p><ActionButton kind="grade">Calculate Grade</ActionButton><Icon name="calculator" className="tool-watermark" /></article>
          <article className="tool-card tool-purple"><Icon name="layers" /><h3>Anabin Status Checker</h3><p>Check the recognition status of your university and degree in Germany (Anabin).</p><a href="https://anabin.kmk.org/" target="_blank" rel="noopener noreferrer" className="button button-yellow">Check Anabin Status</a><Icon name="building" className="tool-watermark" /></article>
        </div>
      </section>

      <section className="section container services-section" id="services">
        <SectionHeading title="Our Core Services" description="Comprehensive support for your study, training, and career journey in Germany." />
        <div className="services-grid">{services.map((service, i) => <article className={`service-card service-${i}`} key={service.title}><span className="service-number">{String(i + 1).padStart(2, "0")}</span><Icon name={service.icon} className="service-icon" /><div><h3>{service.title}</h3><p>{service.description}</p><ActionButton kind="service" title={service.title} description={service.description} bullets={service.bullets} className="text-link">Learn More <span aria-hidden="true">+</span></ActionButton></div></article>)}</div>
      </section>

      <section className="section container about-section" id="about">
        <SectionHeading title="Why GOFASTGERMANY" description="More than just applications — we’re your long-term partner for a successful future in Germany." />
        <div className="about-grid"><div className="about-visual"><Image src="/images/study-desk.jpg" alt="A bright workspace ready for planning your studies" fill sizes="(max-width: 760px) 100vw, 45vw" /><div className="laptop-postcard"><Image src="/images/berlin.jpg" alt="Berlin Cathedral beside the river" fill sizes="300px" /></div><div className="about-checklist">{["Study in Germany", "Visa & Documentation", "University Admissions", "Career Opportunities"].map(text => <span key={text}><Icon name="check" />{text}</span>)}</div><span className="about-ribbon" /></div>
          <div className="benefits-grid">{benefits.map(benefit => <article className="benefit-card" key={benefit.title}><span className="icon-circle"><Icon name={benefit.icon} /></span><div><h3>{benefit.title}</h3><p>{benefit.description}</p></div></article>)}</div>
        </div>
      </section>

      <section className="section container journey-section" id="journey">
        <SectionHeading title="Your 4-Step Journey" description="A simple, clear process from your first consultation to starting your new life in Germany." />
        <div className="journey-grid">{journey.map((step, i) => <article className={`journey-card journey-${i}`} key={step.title}><div className="journey-icon"><span>{i + 1}</span><Icon name={step.icon} /></div><h3>{step.title}</h3><p>{step.description}</p></article>)}</div>
      </section>

      <section className="section container stories-section" id="stories">
        <div className="stories-heading"><div><h2>Success Stories</h2><p>Real experiences from students who’ve taken their next big step to Germany with us.</p></div><span className="trust-badge"><Icon name="users" />Trusted by students across Europe pathways</span></div>
        <div className="stories-grid">{stories.map((story, i) => <article className="story-card" key={story.name}><div className="story-person"><span className={`avatar avatar-${i}`}>{story.initials}</span><div><h3>{story.name}</h3><p><Icon name="pin" />{story.city}, Germany</p><span className="stars" aria-label="5 out of 5 stars">★★★★★</span></div></div><blockquote><span className="quote-mark" aria-hidden="true">“</span>{story.quote}</blockquote></article>)}</div>
      </section>

      <section className="section container resources-section" id="resources">
        <SectionHeading title="Resources for Your Journey" description="Guides, tips, and practical resources to help you plan, apply, and succeed in Germany." />
        <div className="resources-grid">{resources.map(resource => <article className="resource-card" key={resource.title}><div className="resource-image"><Image src={`/images/${resource.image}`} alt="" fill sizes="(max-width: 600px) 100vw, 33vw" /><span>{resource.imageLabel}</span></div><div className="resource-content"><h3>{resource.title}</h3><p>{resource.description}</p><ActionButton kind="resource" title={resource.title} description="Start with these practical steps and speak with our team for guidance tailored to your situation." bullets={resource.bullets} className="text-link">Read Guide <span aria-hidden="true">+</span></ActionButton></div></article>)}</div>
      </section>

      <section className="container consultation-section" id="contact"><div className="consultation-banner"><div className="gate-image"><Image src="/images/brandenburg-gate.jpg" alt="The illuminated Brandenburg Gate in Berlin at night" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><div className="consultation-copy"><h2>Ready to Start Your<br /><span>Germany Journey?</span></h2><p>Get expert guidance, a clear plan, and end-to-end support to study, train, or build your career in Germany.</p><div className="consultation-actions"><ActionButton kind="consultation">Book a Consultation</ActionButton><a className="button button-outline-light" href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer"><Icon name="chat" />Talk on WhatsApp</a></div></div><div className="banner-ribbon" aria-hidden="true" /></div></section>
    </main>
    <footer className="site-footer"><div className="container footer-grid"><div className="footer-brand"><Brand light /><p>Your trusted partner for studying, training, and building a career in Germany.</p><a href={siteConfig.whatsappUrl} className="footer-chat" target="_blank" rel="noopener noreferrer"><Icon name="chat" />Let’s talk about your future</a></div><div><h3>Quick Links</h3><a href="#home">Home</a><a href="#about">About Us</a><a href="#stories">Success Stories</a><a href="#resources">Resources & Guides</a><a href="#contact">Contact</a></div><div><h3>Our Services</h3>{services.map(service => <ActionButton key={service.title} kind="service" title={service.title} description={service.description} bullets={service.bullets} className="footer-service">{service.title}</ActionButton>)}</div><div className="footer-contact"><h3>Get in Touch</h3><a href={`mailto:${siteConfig.email}`}><Icon name="mail" />{siteConfig.email}</a><a href={`tel:+${siteConfig.whatsappNumber}`}><Icon name="phone" />{siteConfig.displayPhone}</a><p><Icon name="pin" />Germany & India Support</p><a className="whatsapp-outline" href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer"><Icon name="chat" />Chat on WhatsApp</a></div></div><div className="container footer-bottom"><p>© {new Date().getFullYear()} GOFASTGERMANY. All rights reserved.</p><span>Study. Train. Work. Thrive.</span></div></footer>
  </SiteProvider>;
}

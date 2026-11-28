"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type FormEvent } from "react";
import { Brand } from "./brand";
import { Icon } from "./icon";
import { siteConfig } from "@/lib/site-config";
import Link from "next/link";

type DialogKind = "eligibility" | "grade" | "service";
type DialogContent = { kind: DialogKind; title?: string; description?: string; bullets?: readonly string[] };
const DialogContext = createContext<(content: DialogContent) => void>(() => {});

export function ActionButton({ children, className = "button button-yellow", ...content }: Omit<DialogContent, "kind"> & { kind: DialogKind | "consultation"; children: ReactNode; className?: string }) {
  const open = useContext(DialogContext);
  if (content.kind === "consultation") return <Link href="/book-consultation/" className={className}>{children}</Link>;
  return <button type="button" className={className} onClick={() => open({ ...content, kind: content.kind as DialogKind })}>{children}</button>;
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<DialogContent | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (content) { dialog.current?.showModal(); document.body.style.overflow = "hidden"; }
    else { dialog.current?.close(); document.body.style.overflow = ""; }
    return () => { document.body.style.overflow = ""; };
  }, [content]);
  const titles: Record<DialogKind, string> = { eligibility: "Find your Germany pathway", grade: "German Grade Calculator", service: "How we can help" };
  return <DialogContext.Provider value={setContent}>
    {children}
    <dialog ref={dialog} className="site-dialog" aria-labelledby="dialog-title" onCancel={() => setContent(null)} onClose={e => { if (!e.currentTarget.open) setContent(null); }} onClick={e => { if (e.target === e.currentTarget) { const rect = e.currentTarget.getBoundingClientRect(); if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) setContent(null); } }}>
      {content && <div className="dialog-body" key={`${content.kind}-${content.title}`}>
        <button type="button" className="dialog-close" aria-label="Close dialog" onClick={() => setContent(null)}><Icon name="close" /></button>
        <span className="eyebrow">Your future starts with a conversation</span>
        <h2 id="dialog-title">{content.title || titles[content.kind]}</h2>
        {content.kind === "grade" ? <GradeCalculator /> : content.kind === "eligibility" ? <PathwayFinder /> : <>
          <p>{content.description}</p>
          <ul className="detail-list">{content.bullets?.map(item => <li key={item}><Icon name="check" />{item}</li>)}</ul>
          <a className="button button-yellow" href={`${siteConfig.whatsappUrl}?text=${encodeURIComponent(`Hi GoFast Germany, I would like to know more about ${content.title}.`)}`} target="_blank" rel="noopener noreferrer">Discuss with our team <Icon name="chat" /></a>
        </>}
      </div>}
    </dialog>
  </DialogContext.Provider>;
}

export function Header({ activePage = "home" }: { activePage?: "home" | "blog" | "booking" | "contact" | "stories" | "services" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const home = activePage === "home" ? "" : "/";
  return <header className="site-header"><div className="container header-inner">
    <Brand />
    <button className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? "close" : "menu"} /></button>
    <nav id="main-nav" className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation" onClick={e => { if ((e.target as HTMLElement).closest("a,button")) setMenuOpen(false); }}>
      <a className={activePage === "home" ? "active" : undefined} href={`${home}#home`}>Home</a><Link className={activePage === "services" ? "active" : undefined} aria-current={activePage === "services" ? "page" : undefined} href="/services/">Services</Link><a href={`${home}#about`}>About</a><Link className={activePage === "stories" ? "active" : undefined} aria-current={activePage === "stories" ? "page" : undefined} href="/success-stories/">Success Stories</Link><a className={activePage === "blog" ? "active" : undefined} aria-current={activePage === "blog" ? "page" : undefined} href="/blog/">Blog</a><Link className={activePage === "contact" ? "active" : undefined} aria-current={activePage === "contact" ? "page" : undefined} href="/contact/">Contact</Link>
      <div className="header-actions"><ActionButton kind="eligibility">Check Eligibility</ActionButton><ActionButton kind="consultation" className="button button-dark">Book Consultation</ActionButton></div>
    </nav>
  </div></header>;
}

function GradeCalculator() {
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState("");
  function calculate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const data = new FormData(e.currentTarget);
    const best = Number(data.get("best")), pass = Number(data.get("pass")), obtained = Number(data.get("obtained"));
    if (best === pass || obtained < Math.min(best, pass) || obtained > Math.max(best, pass)) { setError("Enter different best and passing grades, with your grade between them."); setResult(null); return; }
    setError(""); setResult((1 + 3 * ((best - obtained) / (best - pass))).toFixed(2));
  }
  return <><p>Get an indicative conversion using the modified Bavarian formula. Use the official limits of your grading scale.</p><form className="dialog-form" onSubmit={calculate}>
    <label>Best possible grade<input type="number" name="best" step="any" required placeholder="e.g. 100" /></label>
    <label>Lowest passing grade<input type="number" name="pass" step="any" required placeholder="e.g. 40" /></label>
    <label>Your obtained grade<input type="number" name="obtained" step="any" required placeholder="e.g. 80" /></label>
    <button className="button button-yellow" type="submit">Calculate my grade</button>
  </form>{error && <p className="form-error" role="alert">{error}</p>}{result && <div className="grade-result" role="status"><span>Your estimated German grade</span><strong>{result}</strong><span>1.0 is the best grade · 4.0 is a passing grade</span></div>}<p className="form-note">An estimate, not an official conversion. The receiving university decides the final grade. <a href="https://www.tum.de/en/studies/application/application-info-portal/grade-conversion-formula-for-grades-earned-outside-germany" target="_blank" rel="noopener noreferrer">About the formula</a></p></>;
}

function PathwayFinder() {
  const [pathway, setPathway] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const paths = ["Bachelor’s degree", "Master’s degree", "Ausbildung", "Au-Pair", "Opportunity Card", "Study visa support"];
  return <><p>Tell us what you have in mind. We’ll help you understand the next steps for your preferred pathway.</p><form className="dialog-form" onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
    <label>I’m interested in<select value={pathway} required onChange={e => { setPathway(e.target.value); setSubmitted(false); }}><option value="">Choose a pathway</option>{paths.map(path => <option key={path}>{path}</option>)}</select></label>
    <label>Highest completed education<select required defaultValue=""><option value="" disabled>Select your education</option><option>Secondary school</option><option>Diploma / vocational training</option><option>Bachelor’s degree</option><option>Master’s degree or higher</option></select></label>
    <button type="submit" className="button button-yellow">Show my next steps</button>
  </form>{submitted && <div className="pathway-result" role="status"><h3>Your next step: a personal profile review</h3><p>For {pathway}, prepare your academic records, language certificates (if available), and a short summary of your goals. Our team can review your profile and discuss suitable options.</p><a className="button button-yellow" href={`${siteConfig.whatsappUrl}?text=${encodeURIComponent(`Hi GoFast Germany, I’m interested in ${pathway}. Could you help me review my profile?`)}`} target="_blank" rel="noopener noreferrer">Request a profile review <Icon name="chat" /></a><p className="form-note">This tool helps you prepare for a consultation. It does not confirm admission or visa eligibility.</p></div>}</>;
}


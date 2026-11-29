"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode, type FormEvent } from "react";
import { Brand } from "./brand";
import { Icon } from "./icon";
import { siteConfig } from "@/lib/site-config";
import Link from "next/link";
import { AssessmentTools } from "./assessment-tools";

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
    <dialog ref={dialog} className={`site-dialog${content?.kind === "eligibility" || content?.kind === "grade" ? " assessment-dialog" : ""}`} aria-labelledby="dialog-title" onCancel={() => setContent(null)} onClose={e => { if (!e.currentTarget.open) setContent(null); }} onClick={e => { if (e.target === e.currentTarget) { const rect = e.currentTarget.getBoundingClientRect(); if (e.clientX < rect.left || e.clientX > rect.right || e.clientY < rect.top || e.clientY > rect.bottom) setContent(null); } }}>
      {content && <div className="dialog-body" key={`${content.kind}-${content.title}`}>
        <button type="button" className="dialog-close" aria-label="Close dialog" onClick={() => setContent(null)}><Icon name="close" /></button>
        {content.kind === "eligibility" || content.kind === "grade" ? <AssessmentTools initialTab={content.kind} gradeCalculator={<GradeCalculator />} /> : <>
          <span className="eyebrow">Your future starts with a conversation</span>
          <h2 id="dialog-title">{content.title || titles[content.kind]}</h2>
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
  const [result, setResult] = useState<{ grade: string; best: number; pass: number; obtained: number } | null>(null);
  const [error, setError] = useState("");
  function clearResult() { setResult(null); setError(""); }
  function calculate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const data = new FormData(e.currentTarget);
    const values = ["best", "pass", "obtained"].map(name => String(data.get(name) ?? "").trim());
    const [best, pass, obtained] = values.map(Number);
    if (values.some(value => value === "") || ![best, pass, obtained].every(Number.isFinite)) { setError("Enter a valid number in all three fields."); setResult(null); return; }
    if (best === pass) { setError("The maximum grade and minimum passing grade must be different."); setResult(null); return; }
    if (obtained < Math.min(best, pass) || obtained > Math.max(best, pass)) { setError("Your obtained grade must lie between the maximum grade and minimum passing grade. Check that all three values use the same scale."); setResult(null); return; }
    const converted = 1 + 3 * ((best - obtained) / (best - pass));
    if (!Number.isFinite(converted)) { setError("These values cannot be converted. Check your grading scale and try again."); setResult(null); return; }
    setError(""); setResult({ grade: converted.toFixed(2), best, pass, obtained });
  }
  return <><p>Estimate your German grade using the modified Bavarian formula. Enter all three values from the same CGPA or percentage scale.</p>
    <section className="grade-formula" aria-label="Modified Bavarian formula"><h3>Modified Bavarian formula</h3><div className="grade-equation" role="math" aria-label="German grade equals 1 plus 3 times (maximum grade minus obtained grade) divided by (maximum grade minus minimum passing grade)."><span aria-hidden="true">German grade = 1 + 3 ×</span><span className="grade-fraction" aria-hidden="true"><span>Maximum − Obtained</span><span>Maximum − Minimum passing</span></span></div></section>
    <form className="dialog-form grade-form" onSubmit={calculate} onChange={clearResult}>
    <label htmlFor="grade-maximum">Maximum grade (best possible)<input id="grade-maximum" type="number" name="best" step="any" required placeholder="e.g. 4.0 or 100" aria-describedby="grade-maximum-help" /><span className="grade-field-help" id="grade-maximum-help">The best attainable grade on your institution’s scale, even if a lower number is better.</span></label>
    <label htmlFor="grade-minimum">Minimum passing grade<input id="grade-minimum" type="number" name="pass" step="any" required placeholder="e.g. 2.0 or 40 — check your institution" aria-describedby="grade-minimum-help" /><span className="grade-field-help" id="grade-minimum-help">Use the minimum grade required to pass or earn your qualification, not zero unless your official scale says so.</span></label>
    <label htmlFor="grade-obtained">Your obtained grade<input id="grade-obtained" type="number" name="obtained" step="any" required placeholder="e.g. 3.0 or 80" aria-describedby="grade-obtained-help" /><span className="grade-field-help" id="grade-obtained-help">Your overall CGPA or percentage from the same grading scale.</span></label>
    <button className="button button-yellow" type="submit">Calculate my grade</button>
  </form>{error && <p className="form-error" role="alert">{error}</p>}{result ? <div className="grade-result" role="status"><span>Your estimated German grade</span><strong>{result.grade}</strong><span className="grade-calculation">1 + 3 × ({result.best} − {result.obtained}) ÷ ({result.best} − {result.pass}) = {result.grade}</span><span>1.0 = best grade · 4.0 = minimum passing grade</span></div> : <p className="grade-example">Example only: maximum 4.0, minimum pass 2.0, obtained 3.0 → German grade 2.50. Your institution’s passing grade may differ.</p>}<p className="form-note">This is an estimate. Your university determines the official conversion and rounding. <a href="https://www.tum.de/en/studies/application/application-info-portal/grade-conversion-formula-for-grades-earned-outside-germany" target="_blank" rel="noopener noreferrer">View TUM’s formula guidance</a></p></>;
}

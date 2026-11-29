"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon, type IconName } from "./icon";
import { isEmail } from "@/lib/booking";
import { assessMastersProfile, ieltsBands, mastersPrograms, validateMastersProfile, type MastersAssessment, type MastersProfile, type ProfileErrors } from "@/lib/masters-eligibility";

type Identity = { name: string; email: string; whatsapp: string };
type ProfileDraft = Record<keyof MastersProfile, string>;
const emptyIdentity: Identity = { name: "", email: "", whatsapp: "" };
const emptyProfile: ProfileDraft = { country: "", level: "", program: "", cgpa: "", ieltsOverall: "" };

export function MastersEligibilityChecker() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [identity, setIdentity] = useState<Identity>(emptyIdentity);
  const [identityErrors, setIdentityErrors] = useState<Partial<Record<keyof Identity, string>>>({});
  const [draft, setDraft] = useState<ProfileDraft>(emptyProfile);
  const [errors, setErrors] = useState<ProfileErrors>({});
  const [result, setResult] = useState<MastersAssessment | null>(null);
  const stepHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (step === 1) return;
    stepHeading.current?.focus({ preventScroll: true });
    stepHeading.current?.closest("dialog")?.scrollTo({ top: 0, behavior: "auto" });
  }, [step]);

  function next(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: typeof identityErrors = {};
    const name = identity.name.trim();
    if (name.length < 2 || name.length > 100 || /[\u0000-\u001f\u007f]/.test(name)) nextErrors.name = "Enter your full name.";
    if (!isEmail(identity.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (!/^\+?[\d ().-]+$/.test(identity.whatsapp) || identity.whatsapp.replace(/\D/g, "").length < 7 || identity.whatsapp.replace(/\D/g, "").length > 15 || identity.whatsapp.length > 30) nextErrors.whatsapp = "Enter a valid WhatsApp number with country code.";
    setIdentityErrors(nextErrors);
    if (Object.keys(nextErrors).length) { document.getElementById(`assessment-${Object.keys(nextErrors)[0]}`)?.focus(); return; }
    setIdentity({ name, email: identity.email.trim(), whatsapp: identity.whatsapp.trim() }); setStep(2);
  }

  function updateProfile(key: keyof ProfileDraft, value: string) {
    setDraft(previous => ({ ...previous, [key]: value })); setErrors({}); setResult(null);
  }
  function assess(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateMastersProfile(draft); setErrors(validation.errors);
    if (!validation.data) { const first = Object.keys(validation.errors)[0]; document.getElementById(first === "program" ? "af_course" : `assessment-${first}`)?.focus(); return; }
    setResult(assessMastersProfile(validation.data)); setStep(3);
  }
  function fieldAttributes(key: keyof ProfileErrors) { return { "aria-invalid": !!errors[key], "aria-describedby": errors[key] ? `assessment-error-${key}` : undefined }; }
  function fieldError(key: keyof ProfileErrors) { return errors[key] ? <span className="assessment-error" id={`assessment-error-${key}`}>{errors[key]}</span> : null; }
  function selectField(key: keyof ProfileDraft, label: string, icon: IconName, options: readonly (readonly [string, string])[]) {
    return <label className="assessment-field" htmlFor={`assessment-${key}`}><span className="assessment-sr-only">{label}</span><span className="assessment-icon-input"><Icon name={icon} /><select id={`assessment-${key}`} required value={draft[key]} onChange={event => updateProfile(key, event.target.value)} {...fieldAttributes(key)}><option value="" disabled>{label}</option>{options.map(([value, text]) => <option key={value} value={value}>{text}</option>)}</select></span>{fieldError(key)}</label>;
  }

  return <div className="masters-checker assessment-compact">
    {step === 1 && <form className="assessment-form" onSubmit={next}>
      {([{ key: "name", label: "Full name", type: "text", autoComplete: "name", icon: "person", placeholder: "Your full name", maxLength: 100 }, { key: "email", label: "Email address", type: "email", autoComplete: "email", icon: "mail", placeholder: "Your email address", maxLength: 254 }, { key: "whatsapp", label: "WhatsApp number", type: "tel", autoComplete: "tel", icon: "chat", placeholder: "WhatsApp number with country code", maxLength: 30 }] as const).map(field => <label className="assessment-field" key={field.key} htmlFor={`assessment-${field.key}`}><span className="assessment-sr-only">{field.label}</span><span className="assessment-icon-input"><Icon name={field.icon} /><input id={`assessment-${field.key}`} type={field.type} autoComplete={field.autoComplete} maxLength={field.maxLength} required placeholder={field.placeholder} value={identity[field.key]} onChange={event => { setIdentity(previous => ({ ...previous, [field.key]: event.target.value })); setIdentityErrors({}); }} aria-invalid={!!identityErrors[field.key]} aria-describedby={identityErrors[field.key] ? `assessment-error-${field.key}` : undefined} /></span>{identityErrors[field.key] && <span id={`assessment-error-${field.key}`} className="assessment-error">{identityErrors[field.key]}</span>}</label>)}
      <button className="button button-yellow assessment-primary" type="submit">Next <span aria-hidden="true">→</span></button>
    </form>}

    {step === 2 && <form className="assessment-form" onSubmit={assess}>
      <h3 className="assessment-sr-only" ref={stepHeading} tabIndex={-1}>Your master’s study profile</h3>
      {selectField("country", "Select Country", "pin", [["Germany", "Germany"]])}
      {selectField("level", "Checking eligibility for:", "graduation", [["masters", "Master’s degree"]])}
      <label className="assessment-field" htmlFor="af_course"><span className="assessment-sr-only">Course / programme</span><span className="assessment-icon-input"><Icon name="briefcase" /><select id="af_course" required value={draft.program} onChange={event => updateProfile("program", event.target.value)} {...fieldAttributes("program")}><option value="" disabled>Select Course / Program</option>{mastersPrograms.map(program => <option key={program} value={program}>{program}</option>)}</select></span>{fieldError("program")}</label>
      <label className="assessment-field" htmlFor="assessment-cgpa"><span className="assessment-sr-only">Your CGPA (0.00–4.00)</span><span className="assessment-icon-input"><Icon name="calculator" /><input id="assessment-cgpa" type="number" min="0" max="4" step="any" required placeholder="Your CGPA (0.00–4.00)" value={draft.cgpa} onChange={event => updateProfile("cgpa", event.target.value)} {...fieldAttributes("cgpa")} /></span>{fieldError("cgpa")}</label>
      <label className="assessment-field" htmlFor="assessment-ieltsOverall"><span className="assessment-sr-only">Do you have IELTS?</span><span className="assessment-icon-input"><Icon name="document" /><select id="assessment-ieltsOverall" required value={draft.ieltsOverall} onChange={event => updateProfile("ieltsOverall", event.target.value)} {...fieldAttributes("ieltsOverall")}><option value="" disabled>Do you have IELTS?</option><option value="no">No / not yet</option><optgroup label="Yes — select your overall band">{ieltsBands.map(band => <option value={band} key={band}>Yes — IELTS {band}</option>)}</optgroup></select></span>{fieldError("ieltsOverall")}</label>
      <div className="assessment-actions"><button className="assessment-back" type="button" onClick={() => setStep(1)} aria-label="Back to your details">←</button><button className="button button-yellow assessment-primary" type="submit"><Icon name="plane" />Get Assessment</button></div>
    </form>}

    {step === 3 && result && <div className="assessment-result">
      <h3 className="assessment-sr-only" ref={stepHeading} tabIndex={-1}>Your preparation assessment</h3>
      <div className={`assessment-zone assessment-zone-${result.zone}`} role="status"><span className="assessment-zone-label">{result.zone.toUpperCase()} ZONE</span><p>{result.description}</p></div>
      <Link className="button button-yellow assessment-primary" href="/book-consultation/"><Icon name="calendar" />Book a Session with Muhammad Tayyab</Link>
      <button className="assessment-edit" type="button" onClick={() => { setResult(null); setStep(2); }}>Edit assessment</button>
    </div>}
    <p className="assessment-footer-note">{step === 3 ? "Initial preparation guide only. Universities decide admission." : "Instant results · No commitment required"}</p>
  </div>;
}

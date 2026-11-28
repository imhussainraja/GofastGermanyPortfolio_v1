"use client";

import { useRef, useState, type FormEvent } from "react";
import { ContactCaptcha } from "./contact-captcha";
import { Icon } from "./icon";
import { educationLevels, validateContact, type ContactErrors } from "@/lib/contact";
import { siteConfig } from "@/lib/site-config";

function FieldError({ name, errors }: { name: keyof ContactErrors; errors: ContactErrors }) {
  return errors[name] ? <span className="contact-field-error" id={`contact-error-${name}`}>{errors[name]}</span> : null;
}

export function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [reference, setReference] = useState("");
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaReset, setCaptchaReset] = useState(0);
  const form = useRef<HTMLFormElement>(null);
  const submissionId = useRef("");
  const lock = useRef(false);
  const captchaEnabled = !!process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim();
  function changed() { submissionId.current = ""; setError(""); setErrors({}); }
  function fieldProps(name: keyof ContactErrors) { return { "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `contact-error-${name}` : undefined }; }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (lock.current || reference) return;
    const values = new FormData(event.currentTarget);
    if (!submissionId.current) submissionId.current = crypto.randomUUID();
    const payload = Object.fromEntries(["name", "phone", "whatsapp", "email", "education", "studyCompleted", "degreeTitle", "cgpaTotal", "cgpaObtained", "message", "website"].map(key => [key, values.get(key)]));
    const validation = validateContact({ ...payload, submissionId: submissionId.current, captchaToken });
    if (!validation.data) { setErrors(validation.errors); setError("Please check the highlighted fields."); document.getElementById(`contact-${Object.keys(validation.errors)[0]}`)?.focus(); return; }
    if (captchaEnabled && !captchaToken) { setErrors({ captchaToken: "Please complete the reCAPTCHA verification." }); setError("Please complete verification before sending your message."); return; }
    lock.current = true; setPending(true); setErrors({}); setError("");
    try {
      const response = await fetch("/api/contact/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(validation.data), signal: AbortSignal.timeout(25_000) });
      const result = await response.json();
      if (!response.ok || result.success !== true || typeof result.reference !== "string") { setErrors(result.errors || {}); setError(result.error || "We couldn’t send your message. Please try again."); return; }
      setReference(result.reference);
    } catch { setError("We couldn’t send your message. Check your connection and try again, or contact us directly."); }
    finally { lock.current = false; setPending(false); setCaptchaToken(""); setCaptchaReset(value => value + 1); }
  }
  function reset() { form.current?.reset(); setReference(""); setCaptchaToken(""); setCaptchaReset(value => value + 1); changed(); }
  return <div className="contact-form-card"><h2>Send Us a Message</h2><p className="contact-form-description">Fill out the form and our team will get back to you.</p>
    <form ref={form} className="contact-form" onSubmit={submit} onChange={changed}>
      <fieldset className="contact-form-fields" disabled={pending || !!reference}><legend className="contact-sr-only">Your contact and education details</legend><div className="contact-field-grid">
        <label htmlFor="contact-name">Full Name <span className="contact-required">*</span><input id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Your full name" {...fieldProps("name")} /><FieldError name="name" errors={errors} /></label>
        <label htmlFor="contact-phone">Phone Number <span className="contact-required">*</span><input id="contact-phone" name="phone" type="tel" autoComplete="tel" required maxLength={30} placeholder="Include your country code" {...fieldProps("phone")} /><FieldError name="phone" errors={errors} /></label>
        <label htmlFor="contact-whatsapp">WhatsApp Number<input id="contact-whatsapp" name="whatsapp" type="tel" autoComplete="off" maxLength={30} placeholder="If different from your phone number" {...fieldProps("whatsapp")} /><FieldError name="whatsapp" errors={errors} /></label>
        <label htmlFor="contact-email">Email Address <span className="contact-required">*</span><input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="your@email.com" {...fieldProps("email")} /><FieldError name="email" errors={errors} /></label>
        <label htmlFor="contact-education">Education Level <span className="contact-required">*</span><select id="contact-education" name="education" required defaultValue="" {...fieldProps("education")}><option value="" disabled>Select level</option>{educationLevels.map(level => <option key={level}>{level}</option>)}</select><FieldError name="education" errors={errors} /></label>
        <fieldset className="contact-study-status" id="contact-studyCompleted" tabIndex={-1} {...fieldProps("studyCompleted")}><legend>Study Completed? <span className="contact-required">*</span></legend><div><label><input type="radio" name="studyCompleted" value="yes" defaultChecked required />Yes</label><label><input type="radio" name="studyCompleted" value="no" required />No (still studying)</label></div><FieldError name="studyCompleted" errors={errors} /></fieldset>
        <label htmlFor="contact-degreeTitle">Degree Title<input id="contact-degreeTitle" name="degreeTitle" maxLength={160} placeholder="e.g. BS Computer Science" {...fieldProps("degreeTitle")} /><FieldError name="degreeTitle" errors={errors} /></label>
        <label htmlFor="contact-cgpaTotal">CGPA Total<input id="contact-cgpaTotal" name="cgpaTotal" type="number" min="0" step="any" placeholder="e.g. 4.0" {...fieldProps("cgpaTotal")} /><FieldError name="cgpaTotal" errors={errors} /></label>
        <label htmlFor="contact-cgpaObtained">CGPA Obtained<input id="contact-cgpaObtained" name="cgpaObtained" type="number" min="0" step="any" placeholder="e.g. 3.5" {...fieldProps("cgpaObtained")} /><FieldError name="cgpaObtained" errors={errors} /></label>
        <label className="contact-field-wide" htmlFor="contact-message">Message <span className="contact-required">*</span><textarea id="contact-message" name="message" required minLength={10} maxLength={3000} rows={4} placeholder="Tell us about your background or any questions…" {...fieldProps("message")} /><FieldError name="message" errors={errors} /></label>
      </div><div className="contact-honeypot" aria-hidden="true"><label htmlFor="contact-website">Website<input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></label></div>
        {!reference && <><ContactCaptcha onToken={setCaptchaToken} resetKey={captchaReset} /><FieldError name="captchaToken" errors={errors} /><button className="contact-submit" type="submit" disabled={pending}><Icon name="plane" />{pending ? "Sending Your Message…" : "Send Message — It’s Free"}</button><p className="contact-data-note">We’ll use your details to respond to your enquiry.</p></>}
      </fieldset>
      {error && <div className="contact-response contact-response-error" role="alert"><strong>{error}</strong><p>You can also <a href={`mailto:${siteConfig.email}`}>email us directly</a> or <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">chat on WhatsApp</a>.</p></div>}
      {reference && <div className="contact-response contact-response-success" role="status"><Icon name="check" /><div><h3>Thank you. Your message has been sent.</h3><p>Our team will contact you using the details you provided.</p><span>Reference: {reference}</span><button type="button" onClick={reset}>Send another message</button></div></div>}
    </form>
  </div>;
}

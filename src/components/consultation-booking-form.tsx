"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Icon } from "./icon";
import { bookingConfig, formatBookingDate, formatTimeRange, getBookingDays, validateConsultation, type BookingErrors } from "@/lib/booking";
import { siteConfig } from "@/lib/site-config";

function FieldError({ name, errors }: { name: string; errors: BookingErrors }) {
  const message = errors[name as keyof BookingErrors];
  return message ? <span className="booking-field-error" id={`error-${name}`}>{message}</span> : null;
}

export function ConsultationBookingForm() {
  const [days, setDays] = useState<ReturnType<typeof getBookingDays>>([]);
  const [week, setWeek] = useState(0);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [errors, setErrors] = useState<BookingErrors>({});
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [reference, setReference] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const submissionId = useRef("");
  const submitLock = useRef(false);

  useEffect(() => { setDays(getBookingDays()); }, []);

  function changed() {
    submissionId.current = "";
    setError("");
    setErrors({});
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitLock.current || reference) return;
    const values = new FormData(event.currentTarget);
    if (!submissionId.current) submissionId.current = crypto.randomUUID();
    const payload = {
      name: values.get("name"), email: values.get("email"), whatsapp: values.get("whatsapp"),
      qualification: values.get("qualification"), destination: values.get("destination"), program: values.get("program"),
      message: values.get("message"), website: values.get("website"), date, time, submissionId: submissionId.current,
    };
    const validation = validateConsultation(payload);
    if (!validation.data) {
      setErrors(validation.errors);
      setError("Please complete your details and choose a preferred day and time.");
      const first = Object.keys(validation.errors)[0];
      document.getElementById(`booking-${first}`)?.focus();
      return;
    }
    submitLock.current = true;
    setPending(true); setError(""); setErrors({});
    try {
      const response = await fetch("/api/consultations/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(validation.data), signal: AbortSignal.timeout(20_000) });
      const result = await response.json();
      if (!response.ok || result.success !== true || typeof result.reference !== "string") {
        setErrors(result.errors || {});
        setError(result.error || "We couldn’t send your request. Please try again or contact us directly.");
        return;
      }
      setReference(result.reference);
    } catch {
      setError("We couldn’t send your request. Check your connection and try again, or contact us directly.");
    } finally {
      submitLock.current = false;
      setPending(false);
    }
  }

  function startAgain() {
    formRef.current?.reset();
    setReference(""); setDate(""); setTime(""); setWeek(0); setDays(getBookingDays()); changed();
  }

  return <form ref={formRef} className="booking-form" onSubmit={submit} onChange={changed}>
    <fieldset className="booking-all-fields" disabled={pending || !!reference}>
      <legend className="visually-hidden">Consultation request details</legend>
      <section className="booking-step">
        <h2 className="booking-step-label"><Icon name="person" />Step 1 · Your session</h2>
        <label className="consultant-option"><input type="radio" name="consultant" value={bookingConfig.consultant} defaultChecked /><span className="consultant-avatar" aria-hidden="true">MT</span><span className="consultant-option-copy"><span className="session-tag">One-to-one consultation</span><strong>Book a session with {bookingConfig.consultant}</strong><span>Personal guidance for your study, training, and career plans in Germany.</span><span className="consultant-meta"><Icon name="calendar" />{bookingConfig.durationMinutes}-minute session <span aria-hidden="true">·</span> {bookingConfig.timeZone}</span></span><span className="consultant-selected"><Icon name="check" /></span></label>
      </section>

      <fieldset className="booking-step booking-date-step" id="booking-date" tabIndex={-1} aria-describedby={errors.date ? "error-date" : undefined}>
        <legend className="booking-step-label"><Icon name="calendar" />Step 2 · Pick your preferred day</legend>
        <div className="booking-week-controls"><span>Choose a day in the next four weeks</span><div><button type="button" disabled={week === 0} onClick={() => setWeek(week - 1)}>Previous week</button><button type="button" disabled={week === 3} onClick={() => setWeek(week + 1)}>Next week</button></div></div>
        {days.length ? <div className="booking-days">{days.slice(week * 7, week * 7 + 7).map(day => <button type="button" className={date === day.value ? "is-selected" : ""} key={day.value} disabled={!day.enabled} aria-pressed={date === day.value} aria-label={formatBookingDate(day.value)} onClick={() => { changed(); setDate(day.value); setTime(""); }}><span>{formatBookingDate(day.value, { weekday: "short", month: "short" })}</span><strong>{formatBookingDate(day.value, { day: "2-digit" })}</strong></button>)}</div> : <p className="booking-loading" role="status">Loading dates…</p>}
        <FieldError name="date" errors={errors} />
      </fieldset>

      <fieldset className="booking-step booking-time-step" id="booking-time" tabIndex={-1} aria-describedby={errors.time ? "error-time" : undefined}>
        <legend className="booking-step-label"><Icon name="calendar" />Step 3 · Pick your preferred time</legend>
        <p className="booking-timezone">All times are in Germany’s local time ({bookingConfig.timeZone}).</p>
        <div className="booking-times">{bookingConfig.timeSlots.map(slot => <button key={slot} type="button" disabled={!date} aria-pressed={time === slot} className={time === slot ? "is-selected" : ""} onClick={() => { changed(); setTime(slot); }}><span className="time-clock" aria-hidden="true" />{formatTimeRange(slot)}</button>)}</div>
        <FieldError name="time" errors={errors} />
        {date && time && <div className="booking-selection" role="status"><span className="selection-check"><Icon name="check" /></span><div><strong>{formatBookingDate(date)} · {formatTimeRange(time)}</strong><span>{bookingConfig.timeZone} · Your requested time will be confirmed by our team.</span></div></div>}
      </fieldset>

      <section className="booking-step booking-details">
        <h2 className="booking-step-label"><Icon name="person" />Step 4 · Your details</h2>
        <div className="booking-fields">
          <label className="booking-field-wide" htmlFor="booking-name">Full name <span className="required-mark">*</span><input id="booking-name" name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Your full name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "error-name" : undefined} /><FieldError name="name" errors={errors} /></label>
          <label htmlFor="booking-email">Email address <span className="required-mark">*</span><input id="booking-email" name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "error-email" : undefined} /><FieldError name="email" errors={errors} /></label>
          <label htmlFor="booking-whatsapp">WhatsApp number <span className="required-mark">*</span><input id="booking-whatsapp" name="whatsapp" type="tel" autoComplete="tel" required maxLength={30} placeholder="Include your country code" aria-invalid={!!errors.whatsapp} aria-describedby={errors.whatsapp ? "error-whatsapp" : undefined} /><FieldError name="whatsapp" errors={errors} /></label>
          <label className="booking-field-wide" htmlFor="booking-qualification">Highest qualification <span className="required-mark">*</span><input id="booking-qualification" name="qualification" required minLength={2} maxLength={160} placeholder="e.g. Bachelor’s in Computer Science" aria-invalid={!!errors.qualification} aria-describedby={errors.qualification ? "error-qualification" : undefined} /><FieldError name="qualification" errors={errors} /></label>
          <label htmlFor="booking-destination">Destination country <span className="required-mark">*</span><input id="booking-destination" name="destination" autoComplete="off" required minLength={2} maxLength={80} defaultValue="Germany" aria-invalid={!!errors.destination} aria-describedby={errors.destination ? "error-destination" : undefined} /><FieldError name="destination" errors={errors} /></label>
          <label htmlFor="booking-program">Desired program <span className="required-mark">*</span><input id="booking-program" name="program" required minLength={2} maxLength={160} placeholder="e.g. Master’s in Data Science" aria-invalid={!!errors.program} aria-describedby={errors.program ? "error-program" : undefined} /><FieldError name="program" errors={errors} /></label>
          <label className="booking-field-wide" htmlFor="booking-message">Anything you’d like to share? <span className="optional-mark">Optional</span><textarea id="booking-message" name="message" rows={3} maxLength={2000} placeholder="Tell us about your plans or questions." aria-invalid={!!errors.message} aria-describedby={errors.message ? "error-message" : undefined} /><FieldError name="message" errors={errors} /></label>
        </div>
        <div className="booking-honeypot" aria-hidden="true"><label htmlFor="booking-website">Website<input id="booking-website" name="website" type="text" autoComplete="off" tabIndex={-1} /></label></div>
        <p className="booking-contact-note">We’ll use these details to respond to your consultation request.</p>
        {!reference && <div className="booking-submit-row"><button className="button button-yellow" type="submit" disabled={pending}><Icon name="calendar" />{pending ? "Sending your request…" : "Request a Session"}</button><Link href="/">Back to Home</Link></div>}
      </section>
    </fieldset>
    {error && <div className="booking-error" role="alert"><strong>{error}</strong><p>You can also <a href={`mailto:${siteConfig.email}`}>email us</a> or <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">contact us on WhatsApp</a>.</p></div>}
    {reference && <div className="booking-success" role="status"><span className="selection-check"><Icon name="check" /></span><div><h2>Your request has been sent.</h2><p>{bookingConfig.consultant} will contact you to confirm your session. Your preferred time is not reserved until it is confirmed.</p><p className="booking-reference">Reference: {reference}</p><button className="text-link" type="button" onClick={startAgain}>Send another request</button></div></div>}
  </form>;
}

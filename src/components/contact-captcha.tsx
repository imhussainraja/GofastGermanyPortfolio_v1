"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

type CaptchaApi = {
  ready: (callback: () => void) => void;
  render: (container: HTMLElement, options: { sitekey: string; theme: "light"; size: "normal" | "compact"; callback: (token: string) => void; "expired-callback": () => void; "error-callback": () => void }) => number;
  reset: (widgetId: number) => void;
};

declare global { interface Window { grecaptcha?: CaptchaApi } }

export function ContactCaptcha({ onToken, resetKey }: { onToken: (token: string) => void; resetKey: number }) {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim();
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<number | null>(null);
  const tokenHandler = useRef(onToken);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => { tokenHandler.current = onToken; }, [onToken]);
  useEffect(() => {
    if (!siteKey || !ready || !container.current || !window.grecaptcha) return;
    let active = true;
    const element = container.current;
    window.grecaptcha.ready(() => {
      if (!active || widget.current !== null || !window.grecaptcha) return;
      widget.current = window.grecaptcha.render(element, {
        sitekey: siteKey, theme: "light", size: window.matchMedia("(max-width: 430px)").matches ? "compact" : "normal",
        callback: token => { setError(""); tokenHandler.current(token); },
        "expired-callback": () => { tokenHandler.current(""); setError("Verification expired. Please complete it again."); },
        "error-callback": () => { tokenHandler.current(""); setError("Verification could not load. Check your connection and try again."); },
      });
    });
    return () => { active = false; if (widget.current !== null) { window.grecaptcha?.reset(widget.current); widget.current = null; element.replaceChildren(); } };
  }, [siteKey, ready]);
  useEffect(() => { if (resetKey > 0 && widget.current !== null) { window.grecaptcha?.reset(widget.current); tokenHandler.current(""); setError(""); } }, [resetKey]);
  if (!siteKey) return null;
  return <div className="contact-captcha"><Script src="https://www.google.com/recaptcha/api.js?render=explicit" strategy="afterInteractive" onReady={() => setReady(true)} onError={() => setError("Verification could not load. Please refresh and try again.")} /><div ref={container} />{error && <p className="contact-field-error" role="alert">{error}</p>}</div>;
}

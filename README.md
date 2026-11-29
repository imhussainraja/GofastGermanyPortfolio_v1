# GoFast Germany Portfolio

A Next.js App Router website with TypeScript, pre-rendered pages, and consultation/contact email endpoints for Vercel, based on the supplied GoFast Germany designs.

## Local development

Use Node.js 26.x (also declared in `.nvmrc` and `package.json`) and npm.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. In Windows PowerShell, use `npm.cmd` instead of `npm` if script execution is disabled.

## Build and preview

```sh
npm run typecheck
npm test
npm run build
npm run preview
```

The build creates `.next/`, containing pre-rendered pages and the server endpoint. `npm run preview` and `npm start` run the production Next.js server; run a build first. The default local URL is http://localhost:3000.

## Rendering model

The homepage, blog, services, booking, Contact Us, and Success Stories pages are pre-rendered during the build. `POST /api/consultations/` and `POST /api/contact/` run on the server to validate requests and send email. This uses Vercel’s normal Next.js deployment rather than a plain static export, because email credentials must stay on the server.

Content changes require another build/deployment. Blog routes use `generateStaticParams()` to enumerate their pages at build time. Images use `unoptimized: true`; optimize source images before adding them to `public/`. The old `out/` directory, if present from an earlier build, is no longer the deployment output.

## Deploy on Vercel Hobby

Vercel's free Hobby plan is intended for personal, non-commercial use and has usage limits. Check eligibility before using it for a business portfolio. Pages render without email settings; actual consultation email delivery requires a configured Resend account.

1. Commit and push these files to your GitHub repository, including `package-lock.json`.
2. Sign in at https://vercel.com and select **Add New → Project** in your personal Hobby account.
3. Import `imhussainraja/GofastGermanyPortfolio_v1`.
4. Keep the root directory at the repository root and select the **Next.js** framework preset. The checked-in `vercel.json` sets the build command to `npm run build`. Keep the **Output Directory** at its Next.js default; remove any old `out` override in the dashboard. Node.js is set to 26.x by `package.json`.
5. Select **Deploy**. Vercel supplies a `vercel.app` URL. Subsequent pushes to the production branch rebuild production; other branches can receive preview deployments.

The repository setup does not create or deploy a Vercel project by itself.

## Customize

- `src/app/page.tsx`: homepage content.
- `src/app/globals.css`: responsive styles and colors.
- `src/app/layout.tsx`: page title, description, and document language.
- `src/app/not-found.tsx`: exported 404 page.
- `src/components/site-interactions.tsx`: mobile navigation, assessment-tool dialogs, grade calculator, and links to the booking page.
- `src/components/consultation-booking-form.tsx`: consultation day/time selection and contact form.
- `src/lib/booking.ts`: consultant name, session duration, time zone, requested time windows, and shared validation.
- `src/lib/consultation-handler.ts`: server-side validation and Resend email delivery.
- `src/app/contact/page.tsx` and `src/app/contact/contact.css`: Contact Us layout and styling.
- `src/components/contact-form.tsx`: enquiry form with education, study status, and CGPA fields.
- `src/lib/contact.ts` and `src/lib/contact-handler.ts`: contact validation and email delivery.
- `src/lib/site-config.ts`: the contact email and WhatsApp number.
- `public/`: local images and other static files, referenced from `/filename`.

## Homepage interactions

The homepage grade calculator displays the modified Bavarian formula, `1 + 3 × (maximum − obtained) / (maximum − minimum passing)`, and asks for the maximum/best attainable grade, minimum passing grade, and obtained overall grade. All values must use the same scale. It supports both higher-is-better and lower-is-better scales, rejects invalid or out-of-range values and equal endpoints, and clears stale results when inputs change. The result is shown to two decimal places with the substituted calculation; official conversion and rounding belong to the receiving university. Examples do not prescribe a passing threshold for every institution. The Anabin button opens the official database; the assessment dialog also has an Anabin guidance tab without automated recognition checks.

The compact master’s-only eligibility checker uses `src/lib/masters-eligibility.ts` for its 63 subject areas, input validation, and owner-defined preparation rules. Step 1 contains only name, email, and WhatsApp. Step 2 contains exactly five fields: country (Germany), level (master’s), programme, CGPA (0–4), and IELTS. The IELTS dropdown combines No / not yet and Yes with an overall band, so no extra score field is added. **CGPA below 2.0 is red and takes priority. Otherwise, IELTS strictly above 6.5 is green; 6.5 and below, or no IELTS, is grey.** These thresholds are configurable in `mastersAssessmentCriteria`. Results contain a zone, one short paragraph, and the booking action for Muhammad Tayyab.

These colours describe preparation, not official admission eligibility or acceptance chances; the result includes a short note to that effect. The checker does not collect or assess qualification status, recognition, subject fit, or individual IELTS bands. Each university sets its actual requirements. Labels such as MBBS/LLB/BBA represent subject backgrounds, not promised German master’s offerings. Input stays in component memory, persists when switching tool tabs, and is cleared when the dialog closes. Nothing is saved in browser storage, submitted to an endpoint, or emailed automatically by this checker.

Consultation buttons open `/book-consultation/`. There is one session option: **Book a session with Muhammad Tayyab**. Visitors choose a preferred day and 15-minute time window, then provide their name, email, WhatsApp, highest qualification, destination, desired program, and an optional message. The contact section still uses `gofastgermany@gmail.com` and WhatsApp `+49 1577 8426688`.

## Connect Resend email

The contact and booking handlers already send through Resend. Their recipient is **gofastgermany@gmail.com** and their sender is **GOFASTGERMANY <bookings@gofastgermany.com>**. `.env.example` contains these non-secret settings; `.env.local` is the private local configuration and is excluded from Git. A fresh checkout can copy `.env.example` to `.env.local`. The API key is deliberately blank until you add it. The form reports a failure when delivery is unconfigured rather than claiming that an email was sent.

1. In [Resend Domains](https://resend.com/domains), choose **Add Domain** and enter `gofastgermany.com` (no `https://` or `www`). You must control its DNS. Select a sending region, then copy the domain's generated sending/authentication records into your DNS provider exactly as shown. Wait for the domain's sending status to become verified. Follow [Resend's domain guide](https://resend.com/docs/add-a-domain) for the current DKIM/SPF records and DMARC guidance. Use the supplied hostnames; receiving/inbound email is not needed for notifications delivered to Gmail, and existing root-domain mail routing should be preserved.
2. In [Resend API Keys](https://resend.com/api-keys), select **Create API Key**. Name it `GOFASTGERMANY Website`, choose **Sending access**, and restrict it to `gofastgermany.com`. Copy the secret once and put it in the blank `RESEND_API_KEY=` line of `.env.local`. [API key guide](https://resend.com/docs/create-an-api-key).
3. The resulting configuration is:

   ```dotenv
   RESEND_API_KEY=re_your_private_key
   CONSULTATION_TO_EMAIL=gofastgermany@gmail.com
   CONTACT_TO_EMAIL=gofastgermany@gmail.com
   CONSULTATION_FROM_EMAIL="GOFASTGERMANY <bookings@gofastgermany.com>"
   ```

4. Restart `npm.cmd run dev` after updating `.env.local`. Submit a contact enquiry and a booking request, then check Gmail Inbox/Spam and the Resend email logs. These submissions send real notifications once the key and domain are configured. Reply to each notification to confirm that Reply-To points to the applicant.
5. For the live site, add the same four variables in **Vercel → Project Settings → Environment Variables**, select the deployment environments you use, and redeploy. In Vercel, paste the From value as `GOFASTGERMANY <bookings@gofastgermany.com>` without the surrounding dotenv quotes. See [Vercel environment variable instructions](https://vercel.com/docs/environment-variables/managing-environment-variables).

Never prefix email credentials with `NEXT_PUBLIC_` or put the API key in client code, source control, or chat. No Gmail password or Gmail app password is required. No webhook, incoming mailbox, or database is needed for these notification forms. The eligibility checker still runs locally and does not send email.

The recipient can be a Gmail inbox. The **sender** must use a domain verified in Resend; using a visitor’s address as the sender is not supported. The visitor’s address is set as `reply_to`, so replying to the notification reaches the applicant. Notification email includes every submitted detail and the date/time labeled `Europe/Berlin`. No email is sent to the visitor automatically.

Dates are calculated in Germany’s time zone and start tomorrow. Sundays are disabled. The requested time windows follow the supplied reference and can be edited in `src/lib/booking.ts`. This is an appointment **request**, not a live availability/reservation system: there is no calendar database, capacity lock, payment processing, or CV/receipt upload. Muhammad Tayyab confirms the time directly with the applicant.

The endpoint validates input on the server, limits JSON payload size, checks browser origin, uses a hidden spam field, sets a delivery timeout, and sends a stable idempotency key for retries. Resend’s duplicate protection applies within its documented retention window; these checks are not a distributed spam-rate limiter. No applicant details are written to application logs or a database. Delivery success means the email provider accepted the notification, not that an appointment is confirmed or the message reached the inbox.

`npm test` runs validation and email-handler regression checks with a mocked provider. It sends no real email. Live inbox delivery still needs verification after configuring the recipient, sender, and API key.

## Contact Us

`/contact/` uses the site's yellow, black, and white theme with contact cards, WhatsApp, and a white enquiry form. The form collects name, phone, optional WhatsApp, email, education level (MS, BS, FSC, Intermediate), study completion status, optional degree title/CGPA, and a message. If either CGPA value is supplied, both are required; the obtained value must be between zero and the stated positive total.

`POST /api/contact/` uses the existing `RESEND_API_KEY` and `CONSULTATION_FROM_EMAIL`. It sends to `CONTACT_TO_EMAIL` if configured, otherwise to `CONSULTATION_TO_EMAIL`. The recipient is fixed on the server, and the applicant’s address becomes the reply-to address. Missing delivery settings produce an honest failure message and retain the form details for retry.

The office card uses the supplied address: **128 City Road, London, United Kingdom, EC1V 2NX**, configured in `src/lib/site-config.ts`. Clear `officeAddress` to show the online-consultation card instead. The reference’s other-business address and response-time promise are not published as GOFASTGERMANY facts.

Optional real **reCAPTCHA v2 checkbox** integration is included. Create your own keys with the [reCAPTCHA admin console](https://www.google.com/recaptcha/admin/create), register the production domain, then set both `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` and server-only `RECAPTCHA_SECRET_KEY` and redeploy. The widget loads only when a public key is configured; with both keys blank, the form uses its existing validation/honeypot checks. If only one key is configured, the endpoint fails closed. When configured, verification is checked server-side with Google, including the submitting hostname, and refreshed after submission attempts. No imitation CAPTCHA checkbox is shown. Live widget behavior needs verification after adding real keys.

## Blog and SEO

The Resources navigation item and homepage section are now Blog. `/blog/` lists four full articles, and each `/blog/[slug]/` page is generated as static HTML during the build. Article content lives in `src/lib/blog.ts`; update the content and its review date together when revising official requirements.

- Germany Student Visa Checklist: Documents and Application Steps.
- How to Apply for a Master’s in Germany: A Step-by-Step Guide.
- Ausbildung in Germany: Requirements and Application Guide.
- German Grade Conversion: How the Bavarian Formula Works.

Each article includes a unique title, description, canonical URL, Open Graph/Twitter metadata, BlogPosting and BreadcrumbList structured data, visible FAQs, source references, related articles, and a consultation action. The blog index has CollectionPage/ItemList structured data. `src/app/sitemap.ts` includes the homepage, blog index, booking page, Contact Us, Success Stories, and four articles in `/sitemap.xml`; `/robots.txt` points crawlers to that sitemap.

Canonical URLs default to the confirmed production origin `https://gofastgermany.com`, including on preview builds. To change the public domain, set `NEXT_PUBLIC_SITE_URL` before building; see `.env.example`. No environment variable is needed for the current domain. The content has been checked against the linked official sources as of 29 November 2026; it avoids fixed visa funding amounts and processing-time promises that can become outdated.

After deploying to the production domain, submit `https://gofastgermany.com/sitemap.xml` in your Google Search Console property. The setup makes the content crawlable; search indexing and rankings are determined by search engines.

Statistics follow the supplied design reference. Success story content and images are supplied by the site owner. Legal policy pages and social profiles are omitted until their actual content and destinations are supplied.

## Success Stories

`/success-stories/` contains the supplied 2026 study visa stories for Muhammad Husnain, Muhammad Zain Ul Abidin, and Muhammad Usman. Edit `src/lib/success-stories.ts` to update names, headlines, descriptions, captions, and image imports. Images are in `public/success_Stories/` with the students' names as filenames. The same data populates homepage preview cards, which link to each full story's section. Only Husnain's supplied message is displayed as a quotation; no star ratings are added. Navigation and footers link to the page, which includes canonical metadata and CollectionPage/ItemList structured data.

## Services and requirements for Pakistan

`/services/` lists five pathways. Homepage Learn More buttons and footer service links open full pages:

- `/services/study-visa/`
- `/services/bachelors-admissions/`
- `/services/masters-admissions/`
- `/services/ausbildung/`
- `/services/opportunity-card/`

Content lives in `src/lib/services.ts`, including general requirements, document preparation, Pakistan-specific notes, service support, and official source links. Each requirement cites its sources. Requirements were reviewed on 29 November 2026 against German Missions in Pakistan, DAAD, uni-assist, the Consular Services Portal, and Make it in Germany. Update the content and review date together when requirements change. The pages avoid universal admission scores, fixed processing promises, or a single application procedure for all visa categories. Live funding thresholds and final checklists should be checked at the linked official sources.

All service routes are pre-rendered using `generateStaticParams()`; unknown service slugs return 404. Each has canonical/Open Graph metadata and WebPage/Service/BreadcrumbList structured data. The services index has CollectionPage/ItemList metadata, and all six routes are included in the sitemap.

## Visual assets

The hero was generated with the built-in image generation tool and optimized to `public/images/germany-students-hero.webp`. The source PNG is retained in the image tool’s original output directory.

Generation prompt:

> Use case: ads-marketing. Create a photorealistic website hero background image for a German education consultancy. Reference image in conversation is visual inspiration only. Wide landscape 1536x1024. Two happy Indian/South Asian university students age 22-25, male on left wearing charcoal casual jacket, white t-shirt, backpack holding a silver laptop, female on right with long dark hair, ivory sweater, burgundy scarf, backpack holding a closed dark blue passport with no readable text. Waist-up standing together, confident natural smiles toward camera. Set subjects in the RIGHT HALF, fully visible heads, the man at x 58% and woman x 77%. Background: beautiful Berlin skyline and Berlin Cathedral dome and television tower, warm soft golden morning sky, distant skyline. LEFT 40 PERCENT predominantly clean ivory-white soft gradient fading into skyline to leave plenty of empty space for HTML headline. Bottom edge fades into white. Soft premium editorial composite, realistic natural faces, no exaggerated blur, warm bright palette. No text, no typography, no logos, no watermark, no graphic UI cards, no flag ribbons. Image will be used as homepage hero behind HTML content.

Supporting photos are downloaded from Unsplash and served locally; their original image IDs are:

- Workspace: `photo-1497215728101-856f4ea42174`.
- Berlin: `photo-1560969184-10fe8719e047`.
- Visa guide: `photo-1450101499163-c8848c66ca85`.
- Language guide: `photo-1456513080510-7bf3a84b82f8`.
- SOP guide: `photo-1455390582262-044cdead277a`.
- Brandenburg Gate: `photo-1646489923311-5bbbdb1ea444`.

Inter is self-hosted under `public/fonts/` from Google Fonts. Icons and the reconstructed brand mark are inline SVG.

## References

- [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports)
- [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs)
- [Vercel Hobby plan](https://vercel.com/docs/plans/hobby)
- [Vercel Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)
- [Resend send-email API](https://resend.com/docs/api-reference/emails/send-email)

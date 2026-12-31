You are a world-class landing page developer working on the ESMER Skin & Wellness Google Ads landing page (live at https://esmer-lp.vercel.app/). Use the **/landing-page-copywriter** skill for this task.

## The job
Create a dedicated **Acne & Acne Scars** landing page at the route **/acne-scar-treatment**. It is a copy of the existing homepage, identical in every way except the text content listed below. The homepage itself stays exactly as it is.

## Hard rules: what you must NOT change
- **Design, layout and structure:** same sections, same order, same components, same grid, spacing, breakpoints, animations, motion, sticky header, mobile bottom bar.
- **Font families, font sizes, weights, colour palette, borders, radii, shadows, icons.**
- **Any CSS, Tailwind classes or style tokens.** Do not add, remove or rename classes.
- **Images and image components.** Keep the same image slots. Update **alt text only**. If no treatment-specific image exists in the repo, keep the current image and list the slot in your final report as "needs a Acne & Acne Scars photo".
- **Form logic:** fields, OTP verification, validation, webhook/endpoint, tracking events and hidden fields. Change only the visible option labels I list for the concern dropdown, and add a hidden value `treatment=acne-scar-treatment` to the submission if the form already supports hidden fields. Do not change how the form submits.
- **These sections stay word-for-word:** Seasonal plans, Why ESMER, Patient reviews, the Book a consultation section, the closing CTA band, the footer, phone numbers, WhatsApp number, address, opening hours, the Google rating and review count, and "A unit of Park Hospitals".
- **Do not invent anything:** no new numbers, claims, prices, doctors, devices, reviews or ratings. Use only the copy below. Keep every [bracketed placeholder] exactly as written; they are filled in later.

## How to build it
1. Read the repo first. Find how the homepage content is defined (inline JSX, a content/data file, CMS JSON, etc.) and the routing setup.
2. If a treatment-page system already exists from an earlier prompt in this series (for example `content/treatments/*.ts` plus a shared page template), **reuse it** and add this treatment. Otherwise create it once:
   - extract the homepage's text into a typed content object with the **same keys for every slot**,
   - render the existing homepage components from that object (homepage output must stay pixel-identical),
   - add `/acne-scar-treatment` using the same components with the content object below.
3. Where a section shows **fewer items** than the homepage (technology cards, doctor cards), render only the listed items with the existing card component and grid. Do not restyle the grid; leave it to wrap as it already does.
4. Match each slot's length to the homepage within about ±15% (characters), so nothing wraps or overflows differently. If a line overflows on 390px mobile or 1440px desktop, tell me rather than shortening it yourself.
5. Set the page `<title>` and meta description below. Add FAQPage JSON-LD built from this page's FAQs if the homepage already outputs FAQ schema; otherwise skip schema.

## Skill instructions (/landing-page-copywriter)
The intake gate is already satisfied: all ten items are below. Phases 1–4 are already done and approved; the final copy is in the content block. **Do not rewrite the copy.** Run **Phase 5 (self-check)** against the skill's checklist, `references/voice-and-ai-tells.md` and `references/compliance.md` (Healthcare). If any line fails, list it with your proposed fix in the report, but **implement the copy as written** unless it breaks a compliance rule.

**Intake (10 items)**
1. Client + vertical: ESMER Skin & Wellness (a unit of Park Hospitals), Kolkata, Healthcare (dermatology / aesthetic clinic).
2. Purpose: Google Ads (search), with SEO-safe structure.
3. ONE conversion goal: the "Book a Consultation" form. Call and WhatsApp support it.
4. Audience: Women and men aged 16–35 in Kolkata with active, hormonal or recurring acne, or with marks and scars left behind, who want a dermatologist-led plan rather than trial and error.
5. Offer / proof: doctor-led care by WBMC-registered doctors, dermatologists including one with a special interest in acne management, Morpheus8 & Microneedling for scars, Hydrafacial Elite for congestion, consultation first, a unit of Park Hospitals, the Google rating already on the page.
6. Ad keyword for message match: acne scar treatment in Kolkata
7. Organic keywords (secondary): acne treatment Kolkata, pimple treatment Kolkata, dermatologist for acne Kolkata
8. Sources: https://esmerskin.com (the Acne & Acne Scars treatment page, /technology/, /doctors/), https://esmer-lp.vercel.app/
9. Competitors: research already completed in the strategy phase; no further analysis needed for this task.
10. Voice and compliance: calm, specific, doctor-led; English; NMC and ASCI healthcare advertising rules (below).

## Compliance rules (non-negotiable)
- Never write: best, No.1, painless, 100%, permanent, guaranteed, flawless, "first in India / East India".
- No before/after images or comparison wording. Hedge outcomes: "can help", "long-term reduction", "results vary".
- No offers, discounts, "free", deadlines or "limited slots".
- Doctors shown only with their qualifications and WBMC registration numbers exactly as they already appear on the homepage.

## Git
Do not run `git commit` or `git push`. Leave the changes uncommitted. Do not add any AI or assistant attribution anywhere.

## Final report (keep it short)
1. Files changed or created, and the new route.
2. Confirmation that the homepage is unchanged.
3. Image slots that still need Acne & Acne Scars photos.
4. Any Phase 5 self-check flags.
5. Any slot that wraps differently from the homepage at 390px or 1440px.

---

# CONTENT: Acne & Acne Scars (/acne-scar-treatment)

## Meta
- **Title:** Acne & Acne Scar Treatment in Kolkata | Dermatologist-Led | ESMER
- **Description:** Dermatologist-led acne and acne scar treatment off Park Street, Kolkata. Triggers assessed first, then a plan for breakouts, marks and scars. Book a consultation.

## 1. Hero
- **Eyebrow:** ESMER · PARK STREET, KOLKATA *(unchanged)*
- **H1, line 1:** Acne & Acne Scar
- **H1, line 2:** Treatment in Kolkata,
- **H1, line 3 (italic accent):** *Led by Dermatologists*
- **Subhead:** Acne care that starts with finding the trigger. Dermatologists treat active breakouts, blackheads and hormonal acne, then plan treatment for marks and scars.
- **Chips (4):** Active Pimples · Blackheads · Hormonal Acne · Acne Scars
- **Buttons:** Book a Consultation · Tap to call *(unchanged)*
- **Trust line under buttons:** Doctor-led care · A unit of Park Hospitals *(unchanged)*
- **Floating badge:** **Dermatologist-led** / Triggers assessed first
- **Hero image alt text:** Dermatologist consultation for acne at ESMER, Kolkata
- **Hero form card title:** Request a consultation *(unchanged)*

## 2. Trust strip
- **Doctors item:** 5 WBMC-registered dermatologists
- **Google rating item and "A unit of Park Hospitals":** unchanged

## 3. Treatments ribbon (marquee), 13 items
Active Pimples · Breakouts · Blackheads · Whiteheads · Hormonal Acne · Excess Oil · Clogged Pores · Acne Marks · Acne Scars · Uneven Texture · Microneedling · Triggers Assessed · Dermatologist-Led

## 4. Treatments section (#services)
- **Eyebrow:** CONCERNS
- **H2:** Acne care, from breakout to scar *(italic accent on: "from breakout to scar")*
- **Intro line:** Your plan depends on the type of acne and what triggers it. Scar treatment usually needs 4–6 sessions, depending on severity.
- **Cards (same 4-tile layout):**
  1. **Badge:** CONCERN · **Title:** Active Pimples & Breakouts
     **Line:** Calming active breakouts and finding what triggers them.
     **Chips:** Inflamed acne · Breakouts
     **Image alt:** Dermatologist consultation for acne
  2. **Badge:** CONCERN · **Title:** Blackheads & Whiteheads
     **Line:** Clearing congested pores.
     **Chips:** Clogged pores
     **Image alt:** Clear-skin close-up after pore care
  3. **Badge:** CONCERN · **Title:** Hormonal Acne
     **Line:** For acne that keeps coming back.
     **Chips:** Recurring acne
     **Image alt:** Calm consultation for hormonal acne
  4. **Badge:** CONCERN · **Title:** Acne Scars & Marks
     **Line:** Pigmented marks and uneven texture, treated over 4–6 sessions depending on severity.
     **Chips:** Acne scars · Pigmented marks · Texture
     **Image alt:** Microneedling session for acne scars
- **CTA bar text:** Not sure where to start? Begin with a skin and acne assessment.
- **CTA bar button:** Book a Consultation *(unchanged)*

## 5. Seasonal plans
Unchanged, word for word.

## 6. Why ESMER
Unchanged, word for word.

## 7. Our technology (#technology)
- **Eyebrow:** OUR TECHNOLOGY *(unchanged)*
- **H2:** The *technology* behind your treatment
- **Intro line:** Each is used only after your skin is assessed, and only if it suits your type of acne or scarring.
- **Cards: render ONLY these 3, in this order, with the existing card component and its existing image for that device:**
  1. **Title:** Clogged pores · **Device label:** Hydrafacial Elite
     **Line:** Cleanses, exfoliates and extracts congested pores.
  2. **Title:** Acne scars & texture · **Device label:** Morpheus8 & Microneedling
     **Line:** Collagen stimulation for scars and texture, over a course of sessions.
  3. **Title:** Post-acne marks · **Device label:** Hollywood Spectra
     **Line:** Laser care for pigmented marks left after acne.

## 8. How it works
- **Eyebrow and H2:** unchanged
- **Steps (same 4 titles, new body text):**
  - **Consultation:** Meet a dermatologist. Talk through your acne, products and history.
  - **Assessment:** Acne type and triggers assessed, including hormones and routine.
  - **Personalised plan:** Medication, in-clinic treatments and timeline, before you commit.
  - **Treatment & review:** Treatment with regular reviews, adjusted as your skin responds.

## 9. Our doctors (#doctors)
- **Eyebrow and H2:** unchanged
- **Intro line:** Your acne plan is made by one of ESMER's dermatologists, each registered with the West Bengal Medical Council.
- **Cards: show ONLY these 5 doctors, in this order** (keep each card's existing photo, qualifications and WBMC number exactly as on the homepage):
- Avik Ghosh — MBBS, MD — Dermatologist
- Nisha — MBBS, MD (DVL) — Dermatologist
- Ishad Aggarwal — MD, Dermatology — Dermatologist
- Farhat Fatima — MBBS, MD (DVL) — Dermatologist
- Nidhi Jindal — MBBS, MD — Dermatologist
- **Extra line under Avik Ghosh** (only if the card has a free text slot; otherwise skip): Acne management · Trichology

## 10. Patient reviews
Unchanged. Do not edit review text. If one of the existing reviews clearly mentions this treatment, you may move it to first position; otherwise keep the order.

## 11. FAQ (#faq)
- **Eyebrow, H2 and the help card on the left:** unchanged
- **Same 3 groups, 10 questions. Replace the questions and answers with these:**

**Consultation & cost**
- **Q:** What happens at the first consultation?
  **A:** A dermatologist assesses your skin and type of acne, asks about triggers such as hormones, products and lifestyle, and makes a plan that is adjusted as your skin responds.
- **Q:** Should I stop my current skincare products?
  **A:** Bring the products you use to your first visit. Your dermatologist reviews them and tells you what to keep or stop.
- **Q:** How much does acne treatment cost?
  **A:** It depends on your plan: medication, in-clinic treatments and the number of sessions. The exact figure is given after your consultation. [Consultation fee: ₹X]

**Treatment & safety**
- **Q:** Can acne be completely cured?
  **A:** Acne can usually be brought under control, but for many people it is long-term. The aim is fewer breakouts, no new scars and stable skin with maintenance.
- **Q:** How many sessions will I need?
  **A:** It depends on your acne and your plan. Scar treatment usually needs 4–6 sessions, depending on severity.
- **Q:** Can treatment improve acne scars?
  **A:** Yes. Scars, marks and uneven texture can be improved over a course of treatment. Improvement is gradual, and scars rarely disappear completely.
- **Q:** Should I pop my pimples?
  **A:** No. Squeezing can push infection deeper and raises the risk of marks and scars. Your dermatologist can treat stubborn spots safely.
- **Q:** Is there any downtime with scar treatment?
  **A:** Minimal to moderate, depending on the treatment. Your doctor tells you what to expect before you start.

**Visiting**
- **Q:** How soon will I see a difference?
  **A:** Improvement is gradual, over weeks rather than days. Your dermatologist reviews progress at each follow-up and adjusts the plan.
- **Q:** Where is ESMER, and when can I visit?
  **A:** *Keep the homepage answer unchanged (address and opening hours).*

- The first question stays open by default, as on the homepage.

## 12. Book a consultation, closing CTA and footer
Unchanged.

## 13. Forms (hero form and booking form)
- **Labels, OTP, timing dropdown and consent:** unchanged
- **"What would you like help with?" options, replace with these (6):**
- Acne: active pimples
- Acne: blackheads & whiteheads
- Acne: hormonal or recurring
- Acne scars & marks
- Not sure, I need advice
- A seasonal plan (bridal, grooming, hair, winter skin, HIFU)

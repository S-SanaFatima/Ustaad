# GCSE English Tutor in Dubai: landing page proposal

Status: **awaiting approval. Nothing is built yet.**
Prepared 9 Dec 2026 from the research in `/seo-gcse/` and from facts the site already publishes.

---

## 0. What counts as "verified" here

You haven't answered the verification questions yet, so this proposal only uses facts Ustaad already states publicly on ustaad.ae. Anything else is marked **[NEEDS YOUR OK]** and will be **left out** unless you confirm it.

| Fact used on the page | Where the site already says it |
|---|---|
| Online, one-to-one lessons (no home visits, no Dubai office) | every landing page; Service schema across the site |
| AQA GCSE English Language **8700** and English Literature **8702** | `/english`, "English Specifications" section |
| GCSE English Language and Literature taught by subject specialists "on AQA, Edexcel or OCR" | `/gcse-tutor-dubai` FAQ |
| Recorded lessons; free 15-minute orientation | `/gcse-tutor-dubai` title and meta |
| WhatsApp +971 56 124 9005; phone 800 9005 (USTAAD); support@ustaad.ae | footer, floating widget |
| Enquiry form (EmailJS) | `/contact#form` |

**Not verified, so not used unless you confirm:**
- A named English tutor or their qualifications. The site has no English tutor profile; the only profiles are Tabraiz Khan and Fahad Khan, both Maths/Physics.
- A list of set texts.
- Pricing.
- Any testimonial. The "Verified parent" GCSE English quote on `/gcse-tutor-dubai` is still unconfirmed.
- Any grade outcomes.
- In-person lessons.

**URL check:** `/gcse-english-tutor-dubai` is unused. It isn't in the routes, `.htaccess` or `llms.txt`. The site's convention has no trailing slash, and `.htaccess` already 301s `/gcse-english-tutor-dubai/` to `/gcse-english-tutor-dubai`. So the canonical URL is **https://ustaad.ae/gcse-english-tutor-dubai** and your suggested `/gcse-english-tutor-dubai/` still works by redirect.

---

## 1. SEO metadata

| Item | Proposed |
|---|---|
| Title (58 chars) | `GCSE English Tutor in Dubai \| Online 1-to-1 AQA Tuition` |
| Meta description (154) | `GCSE English tutor in Dubai for Language and Literature: online 1-to-1 lessons built around your child's AQA papers, texts and essays. Free 15-min orientation.` |
| H1 | `GCSE English Tutor in Dubai` |
| Canonical | `https://ustaad.ae/gcse-english-tutor-dubai` |
| Robots | index, follow (site default) |
| Breadcrumb | Home › GCSE › GCSE Tutor Dubai › GCSE English Tutor Dubai |
| OG image | hero image (1344×752 WebP) |
| Schema | `Service`, `BreadcrumbList`, `FAQPage` (see section 5) |

If you confirm Edexcel/OCR, the title becomes `GCSE English Tutor in Dubai | AQA, Edexcel & OCR Online`.

There is no "IGCSE" in the title or H1. That protects `/english`, which ranks at position 3.6 for "igcse english tutor".

---

## 2. Page structure (heading map)

```
H1  GCSE English Tutor in Dubai
H2  Why families choose Ustaad for GCSE English
H2  GCSE or IGCSE English? Check before you book
H2  GCSE English Language tuition
    H3 Paper 1: Explorations in Creative Reading and Writing
    H3 Paper 2: Writers' Viewpoints and Perspectives
    H3 What we work on (reading, language analysis, creative + transactional writing, exam technique)
H2  GCSE English Literature tuition
    H3 Paper 1: Shakespeare and the 19th-century novel
    H3 Paper 2: Modern texts and poetry
    H3 What we work on (Shakespeare, poetry, modern texts, essay structure, evidence)
H2  Exam board support
H2  How our GCSE English lessons work
H2  Who GCSE English tutoring is for
H2  Who teaches your child
H2  Online GCSE English lessons from anywhere in Dubai
H2  GCSE English tutor Dubai: questions parents ask
H2  Book a free 15-minute orientation   (final CTA with form)
```

---

## 3. Proposed page copy (about 2,300 words)

### Section 1 — Hero
**Eyebrow:** GCSE English · Dubai · Online 1-to-1

**H1:** GCSE English Tutor in Dubai

**Lead:** One-to-one online GCSE English tuition for Year 10 and Year 11 students in Dubai. We cover English Language and English Literature, planned around your child's own exam board, set texts and recent mock feedback.

**Proof chips:**
- AQA Language 8700 & Literature 8702
- Live 1-to-1 online
- Lessons recorded to rewatch

**CTAs:**
- Primary: **Book a free 15-min orientation** → scrolls to the on-page form
- Secondary: **WhatsApp us** → `wa.me/971561249005` with a prefilled message: "Hi Ustaad, I'm in Dubai and looking for a GCSE English tutor. My child is in Year __ and their exam board is __"

**Small print:** Lessons are online, so it doesn't matter which part of Dubai you live in.

**Hero image:** a laptop showing a live online lesson, with an annotated GCSE English extract on the shared screen. Alt text: "Online GCSE English tutor in Dubai annotating an exam extract with a Year 11 student".

### Section 2 — Why families choose Ustaad for GCSE English
**Intro:** Most GCSE English marks are lost to how an answer is built: plot summary where analysis was needed, a quote with no comment on method, a writing task that runs out of time. Lessons target those habits directly.

Four cards. Every claim is something the site already states.
1. **Specialist English tutors, not generalists.** Your child is matched with a tutor who teaches English. We don't hand the subject to someone covering several.
2. **Built around your child's board and texts.** Lessons follow the paper your child will actually sit and the texts their school has chosen. We don't use a generic GCSE course.
3. **One-to-one and live.** Every minute is spent on your child's own writing. Lessons are recorded, so they can rewatch a model answer before the next essay.
4. **Clear feedback for parents.** After each block of lessons you hear what was covered, what improved in your child's written work, and what comes next.

Card 4 needs **[NEEDS YOUR OK]**. It describes progress updates; keep it only if Ustaad actually sends them.

### Section 3 — GCSE or IGCSE English? Check before you book
**Copy:** Many Dubai British-curriculum schools enter students for IGCSE English, not UK GCSE English, and parents often use the two names for the same thing. The papers are different, so the first thing we ask is which qualification is printed on your child's exam entries.

| If your child sits… | Typical boards | Where to look |
|---|---|---|
| UK GCSE English (grades 9–1) | AQA 8700 / 8702 | **This page** |
| Cambridge IGCSE English | 0500 / 0990, Literature 0475 / 0992 | [English tutoring](/english) |
| Pearson Edexcel International GCSE | 4EA1 / 4ET1 | [English tutoring](/english) · [IGCSE tutor Dubai](/igcse-tutor-dubai) |

Board codes are copied from what `/english` already lists. Edexcel GCSE 1EN0/1ET0 and OCR J351/J352 rows are added only if you confirm them.

### Section 4 — GCSE English Language tuition
**Intro:** AQA GCSE English Language is two papers. Each lasts 1 hour 45 minutes, carries 80 marks and is worth 50% of the grade. Each paper is half reading and half writing: Section A is 40 marks and Section B is 40 marks. Both papers are entirely unseen, so tuition builds skills rather than content to memorise.

Source: AQA scheme of assessment. AQA says the summer 2026 wording updates did not change marks or structure.

**H3 Paper 1: Explorations in Creative Reading and Writing.** Students read a literary fiction extract and answer questions on language, structure and evaluation, then write a description or a narrative. Common slips are naming a technique without explaining its effect, and treating structure as "the beginning, middle and end".

**H3 Paper 2: Writers' Viewpoints and Perspectives.** Students read two non-fiction sources, one from the 19th century, then write to present a viewpoint: an article, letter or speech. Common slips are comparing what the writers say but not how they say it, and opinion writing with no clear line of argument.

**H3 What lessons cover:**
- **Reading comprehension:** retrieving and inferring precisely from unseen extracts under time pressure.
- **Language analysis:** choosing the right words to comment on, and explaining their effect on a reader.
- **Structural analysis:** how a writer shifts focus, and why it matters.
- **Evaluation and comparison:** building a judgement and supporting it.
- **Creative writing:** description and narrative that are planned, controlled and accurate.
- **Transactional writing:** articles, letters and speeches with a clear viewpoint and form.
- **Technical accuracy:** sentence variety, punctuation and spelling. These carry real marks in Section B.
- **Exam technique:** timing across sections, reading the question, planning in five minutes.

Interactive element: a **paper map**. Tap a paper to see its time, marks, sections and "where marks leak". Only verified figures are shown.

### Section 5 — GCSE English Literature tuition
**Intro:** AQA GCSE English Literature is closed book. Students quote from memory. Paper 1 lasts 1 hour 45 minutes, carries 64 marks and is worth 40%. Paper 2 lasts 2 hours 15 minutes, carries 96 marks and is worth 60%.

**H3 Paper 1: Shakespeare and the 19th-century novel.** Extract-to-whole-text essays. Students start from a printed passage and then range across the play or novel.

**H3 Paper 2: Modern texts and poetry.** A modern prose or drama essay, a comparison across the poetry anthology, and unseen poetry.

**H3 What lessons cover:**
- **Shakespeare:** character, theme and dramatic method, linked to context only where it supports the argument.
- **19th-century novel:** moving from the extract to the whole text without retelling the plot.
- **Modern texts:** essays on a play or novel with a clear argument.
- **Poetry analysis:** anthology comparison and unseen poems, with method named and explained.
- **Essay structure:** a thesis, topic sentences that argue, and a conclusion the essay has earned.
- **Textual evidence:** short, well-chosen quotations, and a quotation bank built for recall in a closed-book exam.

**Set texts [NEEDS YOUR OK]:** for example Macbeth, A Christmas Carol, An Inspector Calls, Power and Conflict poems. None will be listed unless you confirm them. The default wording is "the set texts your child's school has chosen".

### Section 6 — Exam board support
**Copy:** GCSE English specifications differ in paper titles, text choices, question styles and mark schemes. We don't treat them as interchangeable. At the first session the tutor checks your child's exact specification and works from that board's own past papers and mark schemes.

Board cards:
- **AQA:** English Language 8700 and English Literature 8702. This is already stated on the site.
- **Pearson Edexcel GCSE (1EN0 / 1ET0):** **[NEEDS YOUR OK]**. The `/gcse-tutor-dubai` FAQ says "AQA, Edexcel or OCR" for English, but no English page names the Edexcel GCSE codes.
- **OCR (J351 / J352):** **[NEEDS YOUR OK]**, for the same reason.
- **Cambridge International:** Cambridge doesn't offer a UK GCSE in English; it offers IGCSE (0500/0475). The card links to `/english` rather than claiming GCSE.
- **Other boards:** if your child's board isn't listed, we'll tell you honestly at the orientation whether we can match a tutor.

### Section 7 — How our GCSE English lessons work
Six steps (a stepper on desktop, a vertical list on mobile):
1. **Initial assessment:** a recent mock, essay or school report, plus a short live reading-and-writing task.
2. **Finding the gaps:** where marks actually drop, for example analysis, structure, timing or accuracy.
3. **A personal plan:** the weekly focus is mapped to your child's papers and school calendar.
4. **Guided practice:** answers are planned and drafted live, so the tutor corrects habits as they appear.
5. **Exam preparation:** full timed questions and papers on your child's board, closer to mocks and the summer series.
6. **Progress checks:** regular timed pieces are compared with the first one, so you can see what has changed in your child's writing.

Footer line: *We can't promise a particular grade. We can show you exactly what we're working on and how your child's answers are changing.*

### Section 8 — Who GCSE English tutoring is for
Five short cards:
- **Year 10:** building analysis and essay habits before the pressure starts, and learning set texts properly the first time.
- **Year 11:** mock follow-up, timed practice and revision of set texts and quotations before May–June.
- **Students who need extra support:** a slower pace, more modelling and confidence with longer answers.
- **Students preparing for the exams:** paper-by-paper timing and practice with mark schemes.
- **Students who want stronger English generally:** wider reading, sharper analysis and more accurate writing, useful well beyond the exam.

Optional sixth card, **[NEEDS YOUR OK]**: "Resitting English Language". AQA runs a November series, but it is mainly for post-16 students.

### Section 9 — Who teaches your child
**Default copy, with no invented credentials:** Your child is matched with an English specialist whose experience fits their board and year group. At the free orientation you can ask about the tutor's background and teaching experience before booking anything.

Placeholders, used only once you supply real details:
- **[NEEDS YOUR OK]** a named tutor card: name, qualification (for example PGCE/QTS or a BA in English), years teaching GCSE English, boards taught.
- **[NEEDS YOUR OK]** a testimonial. Only a real, consented review, quoted word for word with its source.
- **[NEEDS YOUR OK]** student results. Only verified outcomes, used with permission.

If none of these is confirmed, the section stays honest and short and links to [Our tutors](/tutors).

### Section 10 — Online GCSE English lessons from anywhere in Dubai
**Copy:** All lessons are live and online. We don't run a Dubai centre or home visits. Families anywhere in Dubai, from Jumeirah and Arabian Ranches to Dubai Marina and Mirdif, use the same service. Lessons run after school and at weekends on UAE time (GMT+4). Each one is recorded, and essays are shared and marked on screen.

Lesson-setup checklist: a laptop or tablet, a stable connection, the set texts and recent school work.

Area names are illustrative of Dubai neighbourhoods, not a claim of physical service. They can be removed if you prefer.

### Section 11 — FAQ (8; these feed FAQPage schema word for word)
1. **What does GCSE English tutoring include?** One-to-one online lessons covering the reading and writing skills for English Language and the set texts and essay skills for English Literature, worked through your child's own board's past papers. Each lesson is recorded.
2. **Do you teach GCSE English Language?** Yes. We cover both Language papers: unseen reading, language and structure analysis, evaluation and comparison, creative writing, and viewpoint writing. Technical accuracy and timing run throughout.
3. **Do you teach GCSE English Literature?** Yes. Shakespeare, the 19th-century novel, modern texts and poetry, including the anthology and unseen poems, with a focus on essay structure and short, well-chosen quotations.
4. **Which exam boards do you support?** AQA GCSE English Language (8700) and English Literature (8702). If your child is entered for a different GCSE board, tell us at the orientation and we'll confirm whether we can match a tutor. IGCSE English (Cambridge or Edexcel) is covered on our [English tutoring page](/english).
   - If Edexcel/OCR are confirmed, the answer lists them.
5. **Do you provide one-to-one tutoring?** Yes. Every lesson is one tutor and one student.
6. **Are online lessons available?** All our lessons are online, so your child can join from anywhere in Dubai. We don't offer home visits.
7. **Do you teach Year 10 and Year 11 students?** Yes. Year 10 lessons build analysis and essay habits and cover the set texts. Year 11 lessons focus on mock follow-up, timed practice and revision before the summer exams.
8. **How can parents arrange a consultation?** Book a free 15-minute orientation using the form on this page, message us on WhatsApp at +971 56 124 9005, or call 800 9005. Have your child's exam board and a recent piece of school work to hand.

Optional ninth FAQ, if you approve publishing prices: **How much does a GCSE English tutor cost in Dubai?**

### Section 12 — Final CTA
**H2:** Book a free 15-minute orientation

**Copy:** Tell us your child's year, exam board and what their last English feedback said. We'll suggest a starting point and match a tutor.

Contents:
- **An on-page enquiry form** with these fields: parent name, phone, email, child's year (10/11/other), exam board (AQA / Edexcel / OCR / not sure), message. It submits through the same EmailJS service the contact page uses, with subject "GCSE English Dubai".
- Buttons: **WhatsApp** (prefilled message), **Call 800 9005** (`tel:8009005`), **Email support@ustaad.ae** (`mailto:`).

Related links: [English tutoring](/english) · [GCSE tutor Dubai](/gcse-tutor-dubai) · [IGCSE tutor Dubai](/igcse-tutor-dubai) · [GCSE](/gcse)

---

## 4. Design approach
- **Template:** the same structure as the latest landing page, `/physics-tutor-al-ain`. It uses the shared `Layout`, `SEOHead`, `breadcrumbSchema` and `faqSchema`, the `SectionHead` pattern, and brand navy #0a1f3d / #0f4a9b with gold #C7A24A accents.
- **Hero:** navy background, H1 on the left and image on the right. On mobile the image sits below the CTAs. The two CTAs are full-width on mobile.
- **One bespoke interactive** to keep the page unique and engaging: the **paper map**. Four tabs (Language P1, P2; Literature P1, P2) show time, marks, weight and "where marks leak". It is keyboard-accessible with `role="tablist"`, and all content is in the server-rendered HTML.
- **A second visual:** an annotated before/after paragraph. It shows a plot-retelling sentence becoming an analytical one, which demonstrates teaching quality without claiming results.
- **Motion:** fade-in on scroll only, respecting `prefers-reduced-motion`. No auto-playing carousels.
- **Accessibility:** one H1, ordered headings, AA colour contrast, focus rings, labelled form fields, descriptive alt text, 44px tap targets.
- **Performance:** a lazy-loaded route chunk, WebP images at about 80–150 KB, hero `fetchpriority="high"`, other images `loading="lazy"` with width and height set (no layout shift), no new libraries.
- **Images:** four new images, generated and checked for accuracy as with the blogs:
  1. Hero: an online lesson with an annotated extract.
  2. A quotation bank / annotated poem on a desk.
  3. A timed paper being practised at a desk at home.
  4. A tutor marking a creative-writing answer on a tablet.

---

## 5. Structured data
- **Service:** `serviceType` "GCSE English tutoring", `provider` → `{"@id":"https://ustaad.ae/#organization"}` (the existing organisation), `areaServed` Dubai (City), `availableChannel` online, `audience` EducationalAudience (Year 10–11 / secondary).
- **BreadcrumbList.**
- **FAQPage:** built from the same strings rendered on the page and checked with `faq_check.py`.
- **Not used:**
  - `LocalBusiness` with a Dubai address. Ustaad teaches online and has no Dubai premises, so it isn't eligible.
  - `Review` / `AggregateRating`. These were removed site-wide in October–November and there are no verified reviews.
  - `Course`. It implies a fixed syllabus and price.

---

## 6. Files

**Create**
- `src/app/GCSEEnglishTutorDubaiPage.tsx`: the page.
- `src/app/shared/QuickEnquiryForm.tsx`: a compact on-page form using the same EmailJS service and template as `/contact`, with honest success and error states. The error state shows the WhatsApp and phone fallback.
- `public/UpdatedImages/gcse-english-tutor-dubai-*.webp`: four images.

**Modify (route registration, as CLAUDE.md requires)**
- `routes.config.mjs`: path, component and lastmod 2026-12-09.
- `src/routes.config.ts`: SEO title and description, breadcrumbs.
- `src/entry-server.tsx`: import and map entry.
- `src/main.tsx`: loader, PAGE_LOADERS, lazy and Route.
- `public/llms.txt`: one line.

**Modify (internal links, Step 2 of the indexing brief, after launch approval)**
- `src/app/EnglishPage.tsx`: link the "AQA GCSE 8700 / 8702" mentions to the new page.
- `src/app/GCSETutorDubaiPage.tsx`: link the English subject card and the FAQ "Do you have GCSE maths and English tutors in Dubai?".
- `src/app/GCSEPage.tsx`: one contextual link in the English section, if one exists.
- Each of these gets a lastmod update.

The sitemap is generated from `routes.config.mjs` at build time, so it updates automatically. There is no manual sitemap edit.

---

## 7. Issues found while preparing this (not fixed; your call)
1. **The `/contact` form shows "submitted" even when sending fails.** `ContactPage.tsx` sets the success state in `finally`, so a failed EmailJS send still looks successful and the enquiry is lost silently. The new form won't do this.
2. **The EmailJS private access token is hard-coded in client code** (`ContactPage.tsx`, as a fallback for `VITE_EMAILJS_PRIVATE_KEY`). Anyone can read it from the site's JavaScript. I recommend rotating it in EmailJS and removing it from the code. The public key alone is enough for browser sends.
3. **The "Verified parent" GCSE English testimonial** on `/gcse-tutor-dubai` still needs confirming.

# Notes for the next weekly SEO report (week of 5 to 11 December 2026)

Include a section listing which statements in Miss Nimra's revision PDFs were checked and whether each was true or false.

## PDF of 6 December 2026: "Website Revisions and Weekly Check"
Checked on 7 December against the code, the live build and Search Console. All statements were true. None were false.

| Item | Statement | Verdict | Action |
|---|---|---|---|
| A | 3 Dec PDF items 1-7, 9-22, 24 live; item 8 card removed; item 23 waiting; 29 Nov items 1-3 live | True | None needed |
| B1 | Report figures were for 27 Nov-3 Dec and pulled early. Final: 28 Nov-4 Dec 24,699 impressions / 95 clicks; 21-27 Nov 17,209 / 93; 27 Nov-3 Dec 24,140 / 91 | True (matched Search Console daily data exactly) | Report corrected |
| B2 | Review snippets report shows 0 valid items, not "Pass" | True | Report corrected |
| B3 | Arabian Ranches card removed because it repeated a Maths Tutor Dubai case, not for home visits | True | Report corrected |
| B4 | FAQ schema only partly fixed (5 FAQs on 4 pages differed) | True | Report corrected; fixed 7 Dec |
| B5 | Ramadan blog indexed by 6 Dec | True (URL Inspection: Submitted and indexed) | Report corrected |
| C1 | Ramadan FAQs repeat the IGCSE Abu Dhabi FAQ and section 01 | True | Both FAQs replaced |
| C2 | "Lessons after iftar" box text | True | Replaced |
| C3 | Section 01 opening copied in the Sleep and Memory blog | True (near word for word) | Rewritten |
| C4 | Section 06 caption repeats the first bullet | True | Replaced |
| C5 | /high-school Honors/AP FAQ duplicates /american-curriculum | True | Replaced |
| C6 | Physics Abu Dhabi "find a good tutor" FAQ duplicates Maths/Chemistry; IB FAQ schema missing link words | True | Replaced; schema fixed |
| C7 | Chemistry Abu Dhabi "find a good tutor" FAQ duplicate | True | Replaced |
| C8 | A-Level blog FAQ mentions in-person lessons | True | Wording changed |
| C9 | Physics understanding blog lacks a link to /physics-tutor-al-ain | True | Link added |
| C10 | Schema text differs on /ib-tutor-dubai, /biology-tutor-dubai, winter break blog | True | Schema matched to page |
| D11 | /physics-tutor-al-ain crawled, not indexed (last crawl 3 Dec) | True | Link from C9 added; indexing request by Ustaad team |
| D12 | Review snippets 0 valid items since mid-October | True | Markup was removed on purpose: commit 127a279 (19 Oct, multiple aggregate ratings fix) and f7de78d (5 Nov). Nothing added back |

Commits: 2f00515 (revisions), a935090 (lastmod). Deployed 7 Dec.

Still open: GCSE Dubai third outcome card and Chemistry Abu Dhabi review (waiting on verified examples from Ustaad).

## PDF of 10 December 2026: revision plan provided by Miss Nimra
Checked on 10 December against the code, the built HTML and a browser render. All 10 statements were true. None were false.

The PDF does not mark any item as critical or mandatory, so no item was wrongly highlighted. Our own severity rating:
- Critical (wrong facts in teaching content): items 7 and 8.
- Important: items 1, 3, 4 and 6.
- Minor: items 2, 5, 9 and 10.

| Item | Statement | Verdict | Severity | Action |
|---|---|---|---|---|
| 1 | /gcse-english-tutor-dubai shows the "Timing is a skill of its own" block twice | True (2 copies in the HTML) | Important | One copy now; it sits inside the Language section (4th swipe card on mobile) |
| 2 | "Who teaches your child" columns are badly unbalanced on desktop (about 281 / 665 px) | True (measured 304 / 666 px) | Minor | Tutor text and Location block now full-width rows |
| 3 | Footer opens on the Abu Dhabi tab on Dubai pages | True (tab state was fixed at the first tab) | Important | Footer now opens on the emirate in the URL (Dubai, Abu Dhabi, Al Ain); other pages keep Abu Dhabi |
| 4 | FAQs 02, 05 and 06 on the GCSE English page repeat page content | True | Important | Replaced word for word with the PDF's questions and answers; schema matches |
| 5 | Tutor sentence needs a clearer link to the tutors page | True | Minor | Now "See how Ustaad checks and matches tutors before the first lesson" |
| 6 | /gcse has no link to the new GCSE English Dubai page | True | Important | Link added in the /gcse hero line |
| 7 | Percentage uncertainty blog: pendulum image shows timings of about 32.5 s while the text uses 15.4 to 15.8 s, and table rows are misaligned | True | Critical | New image: stopwatch face not visible, empty results table; alt text updated |
| 8 | Same blog: resistivity image shows a misnumbered metre rule and meter readings that do not fit the worked example | True | Critical | New image: rule numbered 0 to 90 in even steps, no readable meter values |
| 9 | Same blog, section 06: line of best fit definition repeated | True | Minor | Paragraph rewritten |
| 10 | Physics support link strip misses Al Ain | True | Minor | /physics-tutor-al-ain added to the strip, also on the line of best fit blog |

Commit 9849871, deployed 10 Dec (run 48489933402, success). IndexNow resubmitted for the 4 changed URLs.

lastmod set to 2026-12-10 for /gcse-english-tutor-dubai, /gcse and both blogs. The footer change applies to every page.

## PDF of 16 December 2026: "Ustaad revisions: Chemistry Tutor Al Ain and site health" (v3)
Checked on 17 December against the code, the built HTML and a browser render. 8 statements true, 1 partly true, 1 true but in conflict with a standing rule.

| Item | Statement | Verdict | Action |
|---|---|---|---|
| 1 | Only the Reactions panel is in the server HTML; covalent, isotope, alkane, enthalpy missing | True (0 matches for all four) | All six topic panels and all three "one reaction" examples now in the HTML, shown or hidden by class |
| 2 | Equations use "=" instead of a reaction arrow | True, but "=" was used on purpose: the standing rule is no arrows anywhere on the site | Held for the site owner's decision |
| 3 | IGCSE practicals line is wrong for Cambridge 0620 | True (0620 has a separate practical paper, Paper 5 or 6) | Rewritten as the PDF suggests, with OCR added beside Edexcel and AQA |
| 4 | Chip and bottom bar state the orientation offer differently | True | Chip "15 min free with a paid lesson"; bar "Enjoy a free 15-minute orientation with a paid lesson."; rotating headline removed (bar is sitewide) |
| 5 | No parent review on the page | True | Waiting for the review text from Miss Nimra |
| 6 | Hero text hidden (opacity 0) until JavaScript runs, so LCP is slow | True, and wider than stated: 94 of 113 pages | One CSS rule in the global stylesheet keeps the H1, its block and the hero text visible from first paint. Local mobile test (4x CPU, slow 4G): Chemistry Al Ain 3.0-4.3 s to 1.4 s, Physics Al Ain 3.4 s to 1.4 s, Maths Abu Dhabi 4.4 s to 1.5 s, homepage 6.8 s to 2.7 s |
| 7 | IB Biology IA and Ramadan posts are each linked from only 2 pages | True | IB IA post linked from /biology (new FAQ), /dp-hl, /dp-sl; Ramadan post from /exam-preparation (FAQ), exam stamina and phone distraction posts |
| 8 | 48 of 67 school logos on /physics-tutor-dubai have alt="" | Partly true: every school's logo already has "[School] logo" alt text once; the empty ones are the repeated copies that make the strip loop, hidden from screen readers on purpose | No change: giving the copies alt text would make screen readers read each school four times |
| 9 | 404 and redirect-error URLs now redirect | True (all have 301 rules in .htaccess) | Ustaad team: press Validate fix |
| 10 | /chemistry-tutor-al-ain crawled, not indexed | Not checkable here; page is in the sitemap | Ustaad team: request indexing |

lastmod set to 2026-12-17 for /chemistry-tutor-al-ain, /biology, /dp-hl, /dp-sl, /exam-preparation and both blog posts.

## PDF of 21 December 2026: "Ustaad Website Fixes" (6 pages)
Checked on 22 December against the code, the built HTML, Lighthouse and a browser render.

| Item | Statement | Verdict | Action |
|---|---|---|---|
| A1 | Next report must list the changes to /blogs/how-to-draw-line-of-best-fit from 5 to 12 Dec | True, two small edits | 7 Dec (3cd20f8): one paragraph added linking to the percentage-uncertainty guide. 10 Dec (9849871): /physics-tutor-al-ain added to the "science support by city" strip. No rewrite |
| A2 | Indexing statuses: does-music "Crawled, not indexed" (18 Dec), /privacy "Discovered, not indexed", /blogs already indexed | Recorded as stated; not re-checked here (no Search Console inspection credits) | Use these statuses in the report |
| A3 | Report should list each backlink with source, target, live date, follow/nofollow, source indexed | Fair request | Backlink tool has no credits this week; list to be built from INDEXING_AND_BACKLINK_PLAN.md |
| A4 | No edits to a new post in its first 7 days | Noted. The A-Level vs IB post had its images changed the day after publishing, at the site owner's request | Rule followed from now on |
| 1 | Chemistry Al Ain hero chip wording | True | "Free 15-min orientation with a paid lesson" |
| 2 | Chemistry Al Ain label says "home tuition" | True | "Online tuition, from home" |
| 3 | /gcse-tutor-al-ain Related Subjects lacks Chemistry | True | Card added after Physics, links to /chemistry-tutor-al-ain |
| 4 | Music blog claims the feeling fades "within a week or two" | True (unsupported timeframe) | "For many students, that feeling fades once quiet sessions become routine." |
| 5 | Gradient blog links only a Dubai maths tutor | True | "...a maths tutor in Dubai or a maths tutor in Abu Dhabi", new link to /maths-tutor-abu-dhabi |
| 6 | Area-under-graph blog sentence missing comma and Abu Dhabi maths | True | "physics tutor in Dubai or Abu Dhabi, a maths tutor in Dubai or Abu Dhabi, or an A-Level tutor", both Abu Dhabi links added |
| 7 | /ib-tutor-dubai and /biology-tutor-dubai do not link the IB Biology IA post | True (0 links) | One sentence with the link added to the IA paragraph on each page |
| 8 | Homepage title should lead with the brand | Done as asked | "Ustaad \| Private Online Tutors in UAE \| IGCSE, A-Level, IB" |
| 9 | City pages carry LocalBusiness with a city address, geo and opening hours | True (21 pages) | Replaced by Service: serviceType "Online private tutoring", areaServed the city, provider the Organization. Breadcrumb and FAQ kept |
| 10 | /maths and /maths-tutor-dubai overlap | Partly true: titles already differ (UAE vs Dubai) | Opening lines made distinct: /maths "anywhere in the UAE", Dubai page "Online one-to-one ... in Dubai". Titles not changed |
| 11 | Homepage Lighthouse issues | True | Fixed: collapsed FAQ answers use inert (no hidden focusable links), star rating role, WhatsApp button name, heading order, 24px dot targets, contrast on 8 elements, 1.4 MB of landmark PNGs replaced by 83 KB WebP, lazy-loaded. Accessibility 0.85 to 0.97 (last item, WhatsApp button colour, fixed after). Not done: unused JS and long tasks need a bundle split, a bigger change |
| 12 | 12 titles over 60 characters and one 163-character description | True | All 12 titles trimmed to 60 or less; description cut to 151 |

lastmod set to 2026-12-22 for the 38 pages whose English text or schema changed.

## PDF of 21 December 2026: "Ustaad Arabic Version: Translation and Design Revisions" (12 pages)

| Item | Statement | Verdict | Action |
|---|---|---|---|
| 1 | Arabic pages have no dir="rtl", so layout does not mirror | True | html gets dir="rtl" in Arabic. Margin, padding, alignment, border and corner classes switched to logical ones (1,170 class changes; English renders the same). Arrows and chevrons mirror. Logo strips and 3D books stay left to right. Phone and email links stay left to right |
| 2 | 740 text-left blocks keep Arabic left aligned | True | All text-left/right became text-start/end |
| 3 | /biology-tutor-dubai programme card text runs over the diagram | True | Diagram moved to the far edge, fainter in Arabic, its labels hidden in Arabic. Same card on /maths-tutor-dubai fixed |
| 4 | Titles and meta descriptions stay English | True | Arabic __title and __description added to all 114 page files and swapped in Arabic mode. Separate /ar/ URLs with hreflang not done: an SEO decision for the site owner |
| 5 | One-letter prefixes split from the next word | True | Join rule added to the translation engine (also across link boundaries); "ل" + "ال" becomes "لل". Checked on the pages listed |
| 6 | British Year written as الصف, Latin "Year" left in Arabic | True | British Year is السنة N (about 440 strings), ranges "من السنة 7 إلى السنة 13", Latin Year removed. American Grade stays الصف N |
| 7 | "When", "What", "What to do" and the A-Level vs IB card title untranslated or wrong | True | متى، الحدث، ما الذي ينبغي فعله؛ Arabic title on /authors/nimra-shahzada and /blogs/parent-guidance |
| 8 | Inconsistent terms | True | عدم اليقين, القوى بين الجزيئات, الورقة N, تقرير الممتحنين, الكلمات الإجرائية, الأعمال الفصلية, one FAQ label (90 labels), "وفصل دراسي هادئ واحد". Reaction arrow request NOT applied: conflicts with the no-arrows rule, held for the site owner |

## PDF of 31 December 2026: "Ustaad revisions: Maths Tutor Sharjah" (9 pages, 13 items)

| Item | Statement | Verdict | Action |
|---|---|---|---|
| 1 | The page shows no maths tutor | True. Both cards match the profile pages (experience, courses, lesson days) | New "Maths tutors" section. Request buttons are green because they open WhatsApp |
| 2 | Sharjah private schools teach Monday to Thursday; no Friday lessons at Ustaad | True (SPEA study of 2023; both tutor profiles have Friday off) | Card and step 3 reworded. The week animation now greys out Friday and uses 5 to 7 pm, because Saturday 4 pm is not an open hour for either tutor |
| 3 | Common mistakes repeats the six topics of /maths-tutor-al-ain | True | Section replaced by "New to IGCSE" |
| 3 | Sharjah private schools teach "11 different curricula" | Not confirmed. Two SPEA reports found by search say 10; the cited booklet could not be opened | Page says "many different curricula" |
| 4 | FAQs from six to five; Core stops at grade C; final entries 21 February 2027 | True (0580 syllabus, June 2027 key dates) | Done, visible text and FAQPage match |
| 5 | Hero exam card changes its label and says "Method marks" | Out of date: the card went when the hero was redesigned | No change needed |
| 6 | 0580 is graded A* to G; summer exams start 26 April 2027 | True | Both points reworded |
| 7 | 9709 does not accept graphic calculators; IB Maths needs one | True for 9709 (Cambridge help centre, read through search). IB matches the existing cards; the IB briefs could not be opened | Label, heading, intro and A-Level card changed |
| 8 | The 15-minute offer is repeated five times | True | Kept in the hero, step 2 and the bottom bar; meta, og, twitter and Service descriptions changed |
| 9 | "Related Subjects" is the wrong heading; American Curriculum not linked | True | "Keep reading" and a fifth link |
| 10 | /igcse and the American to British blog do not link here | True | Both links added |
| 11 | Only one year-group tab is in the HTML | Was true; fixed earlier on 1 January 2027 with the year-group redesign | No change needed |
| 12 | Arabic female-tutor question can be misread; picture alt is English | True for the question. The picture itself is no longer on the page | Question and answer now say معلمة; image alts are now translated on Arabic pages. The Arabic text file arrived on 1 January 2027 and its wording replaced our draft. One difference: the file also says 11 curricula, so the page keeps "many different curricula". The file asks for an Arabic speaker to read it before it goes live |
| 13 | "The right angle" is ambiguous on /maths-tutor-al-ain | True | "The correct angle" |

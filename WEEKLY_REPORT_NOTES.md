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

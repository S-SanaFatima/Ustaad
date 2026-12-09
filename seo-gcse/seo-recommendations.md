# GCSE English Tutor Dubai — SEO Recommendations

## 1. Build a dedicated page (yes)
- Search Console shows Google already tests us for "gcse english tutor dubai" at about position 10, split across 3 URLs, with 0 clicks. A focused page should consolidate the signals and improve CTR.
- Competitors are marketplaces and templates; there is no strong specialist page. The opening is real.

## 2. Cannibalisation controls (important)
| Risk | Action |
|---|---|
| /english ranks pos 3.6 for **igcse english tutor** queries | Do **not** put "IGCSE" in the new page's title/H1. Leave /english's title and meta unchanged. |
| /english currently gets the "gcse english tutor dubai" impressions | After launch, change the GCSE English mentions on /english into a link to the new page (anchor "GCSE English tutor in Dubai"). Keep /english as the all-curriculum hub. |
| /gcse-tutor-dubai also ranks (pos 9.5) | Link its English card and its maths-and-English FAQ to the new page. Keep /gcse-tutor-dubai about all subjects. |
| /gcse/ (trailing slash) shows in SC | Already canonical to /gcse; confirm the 301 still works after launch. |

## 3. On-page
- Primary keyword in: title, H1, first 100 words, one H2, URL, image alt on the hero.
- Secondary keywords ("GCSE English Language tutor", "GCSE English Literature tutor", "online GCSE English tutor") as H2s/H3s, used naturally.
- Exam-board names and codes in body text, only those you confirm.
- FAQ schema generated from the same visible text; run `scratchpad/faq_check.py` after the build.
- Service schema with `areaServed: Dubai` and `provider: Ustaad`. **No review markup** unless reviews are genuine (we removed review markup in Oct/Nov).

## 4. Technical (on build)
- Register the route in `routes.config.mjs`, `src/routes.config.ts`, `src/entry-server.tsx` and `src/main.tsx`, with `lastmod` set.
- Add it to `public/llms.txt`.
- Breadcrumb under GCSE › GCSE Tutor Dubai.
- After deploy: IndexNow ping (automatic), a Search Console "Request indexing" for the URL, and recrawl requests for /english and /gcse-tutor-dubai once their links are updated.

## 5. Measurement (4–8 weeks after launch)
- Watch which URL Google shows for "gcse english tutor dubai", "gcse english tutor" and "gcse english tutors". Target: the new page, top 5.
- Watch that /english keeps pos ≤5 on "igcse english tutor". If it drops, revisit the internal-link anchors.
- CTR on the primary query: currently 0%.

## 6. Data still needed
- **Search volume / KD / SERP positions in UAE:** blocked by OpenSEO credits. Re-run `get_keyword_metrics` and `get_serp_results` (location 2784) when topped up. The current SERP list comes from a non-UAE index.
- **Your answers** to the verification list in `search-intent-analysis.md`.

## 7. Side note found during research
- `/gcse-tutor-dubai` shows a testimonial labelled "AQA GCSE English Literature (8702) · Verified parent". Please confirm it is a real, consented review. If it isn't, it should come off the page.

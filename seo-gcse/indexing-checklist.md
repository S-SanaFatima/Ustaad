# GCSE English Tutor Dubai: indexing checklist

**Page:** https://ustaad.ae/gcse-english-tutor-dubai
`/gcse-english-tutor-dubai/` (with a trailing slash) 301-redirects here, using the existing `.htaccess` rule.

**Status:** deployed 9 Dec 2026 (run 48245664218 succeeded). Search Console on day 1: "URL is unknown to Google". Indexing has **not** happened yet; request it manually.

Legend: ✅ verified · ⏳ verify after deploy · ❌ problem

## Step 1: indexability

| Check | Pre-deploy result (local build) | After deploy |
|---|---|---|
| HTTP 200 | Prerendered file `dist/client/gcse-english-tutor-dubai/index.html` exists | ⏳ Search Console live test or `curl -I` from a non-sandbox machine |
| Accessible without login | ✅ public page, no auth | ⏳ |
| No accidental noindex | ✅ `robots: index,follow,max-image-preview:large…` | ⏳ |
| robots.txt not blocking | ✅ `Allow: /`; disallows only `?` filter variants | ⏳ |
| Canonical | ✅ `https://ustaad.ae/gcse-english-tutor-dubai` (self) | ⏳ |
| Title | ✅ "GCSE English Tutor in Dubai \| AQA, Edexcel & OCR Online" | ⏳ |
| Meta description | ✅ 162 chars, unique | ⏳ |
| H1 | ✅ exactly one: "GCSE English Tutor in Dubai for Language and Literature" | ⏳ |
| Content in rendered HTML | ✅ all sections, FAQ answers and all three board panels are in the server-rendered HTML; collapsed FAQ and tab panels use `hidden`, not client-only rendering | ⏳ URL Inspection › View crawled page |
| Broken links | ✅ every internal link resolves to a prerendered page (the only query-string links are footer `/tutors?city=` links, shared site-wide) | ⏳ |
| Mobile usability | ✅ 390 px test: no horizontal scroll; tap targets ≥ 44 px; form labels linked to inputs | ⏳ Lighthouse mobile |
| HTTPS | ✅ canonical, sitemap and schema all use https | ⏳ |
| Duplicate URL versions | ✅ trailing slash → 301; www → 301 to non-www (site rule); 8-word shingle overlap with /english, /gcse-tutor-dubai, /igcse-tutor-dubai and /gcse is 0% | ⏳ check `https://www.ustaad.ae/gcse-english-tutor-dubai/` redirects once |
| Structured data | ✅ Service, BreadcrumbList, FAQPage (8 Q&As match the visible text: `faq_check` passes 96 of 96 pages) | ⏳ Rich Results Test |
| Images | ✅ 4 WebP images, 52–95 KB, descriptive alt text, width and height set, hero `fetchpriority=high`, others lazy | — |

## Step 2: internal links added
| From | Anchor | Where on page |
|---|---|---|
| /gcse-tutor-dubai | "English" subject card | GCSE subjects grid (previously linked to /english) |
| /english | "GCSE English tutor in Dubai" | intro of "English Specifications Covered" |
| /blogs/igcse-vs-gcse-curriculum-differences-uae | "GCSE English tutor in Dubai" | paragraph on GCSE English Literature and Shakespeare |
| New page → out | /english, /gcse-tutor-dubai, /igcse-tutor-dubai, /gcse, /tutors | IGCSE table, FAQ, related links |

`lastmod` is updated to 2026-12-09 for all three source pages, so the sitemap and IndexNow pick them up.

Not linked, on purpose: /gcse (a UAE-wide hub, where Abu Dhabi visitors would land on a Dubai page) and the Abu Dhabi and Al Ain GCSE pages (different city intent).

## Step 3: XML sitemap
✅ The sitemap is generated from `routes.config.mjs` at build time. The local build contains:
```
<loc>https://ustaad.ae/gcse-english-tutor-dubai</loc> <lastmod>2026-12-09</lastmod> <priority>0.9</priority>
```
⏳ After deploy, open https://ustaad.ae/sitemap.xml and search for `gcse-english-tutor-dubai`.

## Step 4: Search Console. See `google-search-console-tracking.md`.

## Your manual actions after deploy
1. **URL Inspection:** Search Console › property `ustaad.ae` › paste `https://ustaad.ae/gcse-english-tutor-dubai` into the top bar › **Test live URL**. Confirm "URL is available to Google", "Page can be indexed", and that the canonical is the same URL.
2. **Request indexing** on the same screen. Do this once; repeated requests don't speed it up.
3. Request indexing for the 3 linking pages as well: /english, /gcse-tutor-dubai and /blogs/igcse-vs-gcse-curriculum-differences-uae.
4. **Sitemaps:** Search Console › Sitemaps. Confirm `https://ustaad.ae/sitemap.xml` shows Status "Success" with a recent "Last read" date. Resubmit only if the date is older than the deploy.
5. **Rich Results Test:** https://search.google.com/test/rich-results with the URL. Expect Breadcrumbs and FAQ to be detected. FAQ rich results are rarely shown for non-government or health sites, and that's expected.
6. **Send one real test enquiry** through the on-page form. Confirm it arrives in the usual inbox with subject "GCSE English" and the year and board filled in. I couldn't send one from the sandbox without emailing your business.

**Indexing is not guaranteed.** The page counts as indexed only when URL Inspection says "URL is on Google".

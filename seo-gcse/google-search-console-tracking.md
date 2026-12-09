# GCSE English Tutor Dubai: Search Console and conversion tracking

**Property:** `sc-domain:ustaad.ae` (connected to OpenSEO project `USTAAD.AE`)
**Page:** https://ustaad.ae/gcse-english-tutor-dubai

## A. Search Console checks (after deploy)
| Check | How | Notes |
|---|---|---|
| Property access | Already connected via OpenSEO | ✅ verified 9 Dec 2026 (performance data returned) |
| Inspect exact URL | OpenSEO `inspect_urls` or Search Console › URL Inspection | Expect "URL is unknown to Google" on day 1 |
| Coverage issues | URL Inspection › Page indexing | Watch for "Discovered – currently not indexed" and "Crawled – currently not indexed" |
| Request indexing | **Manual only.** The Indexing API is limited to job and livestream pages, so it can't be used here | See the checklist, steps 1–3 |
| IndexNow | Runs automatically in the deploy workflow (Bing and Yandex, not Google) | Check the deploy log for "IndexNow" |
| Sitemap | Search Console › Sitemaps | Generated automatically |

## B. Baseline before launch (Search Console, 9 Aug 2025 – 6 Dec 2026)
| Query | Impr. | Clicks | Pos. | URL shown |
|---|---|---|---|---|
| gcse english tutor dubai | 47 | 0 | 9.5–48 | /english, /gcse-tutor-dubai, /gcse/ |
| gcse english tutor | 129 | 1 | 9.7–67.8 | /english, /gcse, /gcse-tutor-abu-dhabi, /gcse-tutor-dubai |
| gcse english tutors | 12 | 0 | 14–40 | mixed |
| igcse english tutor (**protect**) | 129 | 0 | 3.6 | /english |

## C. Search metrics: how to pull them
- **Page filter:** Performance › + New › Page › *URL exactly* `https://ustaad.ae/gcse-english-tutor-dubai`
- **Query filter:** Query *contains* `gcse english`
- Compare against the previous period of the same length.
- Metrics: **impressions, clicks, CTR, average position, ranking queries** (Queries tab with the page filter on).
- Also run the query filter **without** the page filter, to see whether Google still shows /english or /gcse-tutor-dubai for GCSE English queries (cannibalisation).

## D. Site metrics (Google Analytics 4)
| Metric | Where | Definition |
|---|---|---|
| Landing page sessions | GA4 › Reports › Engagement › Landing page, filtered to `/gcse-english-tutor-dubai`, with Session default channel group = Organic Search | Sessions that started on this page |
| Engaged sessions / engagement rate | same report | Sessions of 10 s or more, or with a conversion, or with 2 or more page views |

## E. Conversion events
These are what a click or submission **means**. Keep them separate.

| Event | What it measures | Is it a lead? |
|---|---|---|
| `whatsapp_click` | Someone tapped a WhatsApp link (hero, form block, floating widget) | **No.** It is intent only; the chat may never be sent |
| `phone_click` | Someone tapped `tel:8009005` | **No.** The call may not connect |
| `email_click` | Someone tapped the `mailto:` link | **No** |
| `form_submit_success` | The on-page form got a 200 OK from EmailJS (the form only shows "sent" on success) | **Yes, as an enquiry received**, but not yet qualified |
| **Qualified enquiry** (manual) | The enquiry was a real GCSE English request (right subject and level, contactable) after your team replied | **The real outcome.** Log it in your CRM or sheet with source = "GCSE English Dubai page" |

**Tracking setup needed (not done; needs your decision):**
- The site does not currently send custom GA4 events for these clicks. Options:
  - (a) Mark the GA4 enhanced-measurement **outbound click** event (`click` with `link_url` containing `wa.me`) as a key event.
  - (b) Let me add small `gtag('event', …)` calls to the page's CTA links and the form's success state.
- Option (b) is more precise and is a small code change.
- **WhatsApp chats themselves can't be tracked automatically.** Ask the team to note "from the GCSE English page" when the prefilled message ("…looking for a GCSE English tutor…") arrives. That prefilled text is unique to this page.

## F. Reporting cadence. See `90-day-performance-tracker.md`.

**No guarantees:** impressions, rankings and leads depend on Google's crawl and index decisions and on competition, and can't be promised.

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

**Tracking implemented (deployed 9 Dec 2026).** GA4 property `G-GVS4FL9ZCZ`. Every event carries `page_path` and `lead_source = gcse_english_dubai`.

| GA4 event | Fires when | `location` values | Extra params |
|---|---|---|---|
| `orientation_cta_click` | Hero "Book a free 15-min orientation" (scrolls to the form) | hero | link_url |
| `whatsapp_click` | A WhatsApp link on this page is tapped | hero, form_block, form_success | link_url |
| `phone_click` | `tel:8009005` is tapped | form_block, form_success | |
| `email_click` | `mailto:support@ustaad.ae` is tapped | form_block, form_success | |
| `form_validation_error` | Submit pressed with missing or invalid fields | | form_id |
| `form_submit_success` | EmailJS answered 200 OK, so the enquiry was really sent | | form_id, year_group, exam_board, status_code |
| `form_submit_error` | EmailJS failed; the user sees an error plus WhatsApp and phone fallbacks | | form_id, status_code |

Events that already existed site-wide also fire on this page: `ask_widget_whatsapp_click` (floating widget) and `footer_whatsapp_click`. Filter by `page_path = /gcse-english-tutor-dubai`.

**Your one-time GA4 setup (manual):**
1. GA4 › Admin › **Events**. After the events first appear (up to 24 h), mark `form_submit_success` as a **key event**. Optionally also mark `whatsapp_click` and `phone_click`, but report them as *contact intent*, not leads.
2. GA4 › Admin › **Custom definitions** › create event-scoped custom dimensions `lead_source`, `location`, `exam_board` and `year_group`. Without these, the parameters are collected but not shown in standard reports. They only apply from the day they are created.
3. **Qualified enquiries** stay manual: log each genuine GCSE English enquiry in your CRM or sheet with source "GCSE English Dubai page". For WhatsApp, the prefilled message ("…I'm in Dubai and looking for a GCSE English tutor…") identifies this page.

**Reading the numbers:** `whatsapp_click`, `phone_click` and `email_click` count **taps, not conversations**. `form_submit_success` counts **enquiries received**. Only your team's follow-up shows **qualified enquiries**.

## F. Reporting cadence. See `90-day-performance-tracker.md`.

**No guarantees:** impressions, rankings and leads depend on Google's crawl and index decisions and on competition, and can't be promised.

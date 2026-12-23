# Ustaad CRM: build plan

Based on the client brief "Ustaad CRM: build brief" (13 sections, 10 sign-off tests), plus additions marked **[Added]**.

---

## 1. What we are building

One private web app for Ustaad staff that:

- puts **every channel in one inbox**: WhatsApp, Instagram and Facebook DMs, TikTok DMs, lead ads, website form and chat, three email inboxes, and the 800 phone line;
- keeps **one record per family**, merged across channels;
- splits **one WhatsApp number into private lanes** (AI, Admissions, Accounts, Class Coordination, Recruitment), so each team sees only its own conversations;
- runs an **AI assistant** (the "bot") that answers first, collects the family's details, moves the lead along and hands over to a person;
- runs the business: pipeline to enrolment, calendar and class reminders, tutors, recruitment, invoices and payments, tutor pay;
- gives the Director **agent analytics**: who works, how much, how fast;
- sends **automatic emails and WhatsApp messages** based on Ustaad's own data (exam dates, curriculum, stage), within strict caps and opt-outs.

Ustaad owns every account, key, server and line of code from day one (brief section 1).

---

## 2. Where it lives: `crm.ustaad.ae`, not `ustaad.ae/crm`

**Recommendation: a subdomain, `crm.ustaad.ae`, on its own server.**

| | `ustaad.ae/crm` | `crm.ustaad.ae` |
|---|---|---|
| Hosting | Would have to run on the cPanel shared host that serves the website. That host serves static files and cannot run the CRM's database, background jobs, live inbox or phone and WhatsApp webhooks. | Runs on its own server in the UAE. The website's cPanel hosting is untouched. |
| Security | Same origin as the public website: a bug or a compromised script on any public page could reach CRM sessions. | Separate origin. Cookies are locked to the CRM host only, with a strict content policy of their own. |
| Deploys | Every website deploy (FTP sync of ~800 files) would touch the same folder. | Separate deploy pipeline. A website deploy can never break or expose the CRM. |
| SEO | Login pages under the main domain can get crawled. | Whole host is `noindex`, blocked in robots, and never linked from the site. |
| Access control | Hard to add extra protection to one folder. | Can sit behind a firewall and zero-trust access rules on its own. |

Setup: one DNS record (`crm.ustaad.ae`) added in the existing ustaad.ae DNS zone, pointing to the CRM server. Webhooks from Meta, TikTok, the payment gateway and the phone provider go to `hooks.ustaad.ae` (same server, separate entry point, signature-checked, no staff login).

The code lives in a **new repository owned by Ustaad** (for example `ustaad-crm`), not inside the website repository.

---

## 3. Technology

| Part | Choice | Why |
|---|---|---|
| Staff app | Next.js (React, TypeScript), Tailwind, English and Arabic with right-to-left layout | Same language as the website; fast, accessible UI; installable on phones as an app (PWA) with push notifications **[Added]** |
| API | NestJS (TypeScript) | Clear modules per team; permission guards on every route |
| Database | PostgreSQL 16 with row-level security, plus pgvector for the AI knowledge base | Lane privacy enforced **inside the database**, not only in code (see section 5) |
| Jobs and queues | Redis + BullMQ workers | Reminders, follow-ups, webhook processing, AI jobs, retries |
| Live updates | WebSockets (Socket.IO with Redis) | New messages appear instantly; events filtered by lane on the server |
| Files | Encrypted object storage (S3-compatible) | Voice notes, images, documents, call recordings, invoice PDFs; opened only through short-lived links after a permission check |
| Search | PostgreSQL full-text search | Uses the same row-level security, so search can never leak another lane |
| Hosting | Ustaad's own cloud account in a **UAE region** (AWS `me-central-1` or Azure UAE North; final choice after checking which services each region offers) | Data stays in the UAE (UAE data protection law, many students under 18) |
| Edge | Cloudflare (DNS proxy, firewall, DDoS protection, bot checks) | Shields the CRM and the public chat widget |
| Monitoring | Error tracking with personal data scrubbed, uptime checks, logs, alerts | Problems found before staff notice |
| Environments | Production + staging (staging uses a separate test WhatsApp number and test payment keys) **[Added]** | Nothing is tried on real families |

---

## 4. Security (built in from the first commit)

### 4.1 Logins
- Individual accounts only. No shared logins.
- Two-factor authentication **required** for everyone: authenticator app (TOTP) or passkey. Director accounts: passkey or hardware key recommended.
- Passwords hashed with Argon2id; breached-password check on set.
- Session cookie: `__Host-` prefix, HttpOnly, Secure, SameSite=Strict, locked to `crm.ustaad.ae`.
- Auto sign-out after idle time (Director sets it, default 15 minutes) and a maximum session length (default 12 hours).
- Removing a user ends all their sessions **instantly** (sessions checked on every request and every live connection).
- Login alerts for new devices; Director can see and end any session.
- Rate limits and lockout on failed logins.
- Optional extra layer **[Added]**: Cloudflare Access in front of the login page, so only approved staff emails or devices even reach it.

### 4.2 Permissions
- Permissions come from the user's **team** (brief section 3). Director manages users and teams.
- Rule enforced by the database: no user can be in both Admissions and Accounts.
- Two layers, so one mistake cannot leak data:
  1. API guards on every route, every live event, every export and every AI call.
  2. PostgreSQL row-level security: every query runs with the user's identity and allowed lanes; rows outside them are invisible to the database itself.
- Finance tables in a separate schema with stricter rules. Profit and loss and bank details: Director only.
- Class Coordination and Admissions see payment status only as **"Cleared" or "On hold"**, served from a view with no amounts in it.

### 4.3 Price blocking (Admissions and AI can never send a fee)
- Every outgoing message from the Admissions or AI lane passes a server-side check that blocks amounts and fee wording in English and Arabic (for example "AED", "Dhs", "درهم", digits next to fee words, "per hour").
- Blocked messages are not sent. The sender sees why, and the conversation is offered to Accounts.
- Saved replies for Admissions cannot contain prices (checked when saved).

### 4.4 Data protection
- Encryption in transit (TLS 1.2+, HSTS) and at rest (managed keys for database, files and backups).
- Extra field-level encryption for bank details and call recordings.
- Database and Redis in private networks, never reachable from the internet.
- Secrets (Meta token, email passwords, gateway keys, AI key) in a secrets manager, never in the code or the repository, rotated on a schedule.
- Webhooks: every request signature-checked (Meta `X-Hub-Signature-256`, gateway and phone provider signatures), replays rejected, each event processed once.
- Public website chat and form protected by bot checks (Cloudflare Turnstile) and rate limits.
- File uploads: type and size checks, virus scan before staff can open them.
- Strict content security policy, CSRF protection, validation of every input.

### 4.5 Audit log
- Append-only (the app's database user cannot edit or delete it), each entry chained to the one before so tampering shows.
- Records: stage changes, owner changes, schedules, payments, permissions, templates, AI mode changes, logins, and **every view and export of financial data** (brief sections 5 and 12).
- Exports watermarked with the user's name and time **[Added]**.

### 4.6 Backups and recovery
- Daily backups plus point-in-time recovery, kept in the UAE.
- A restore is tested on a schedule (monthly) and the result recorded (brief: "tested restore").
- Written recovery steps: what to do if the server, the database or the WhatsApp number fails.

### 4.7 Privacy and minors
- UAE Personal Data Protection Law followed: consent records per family and channel, data export and deletion on request, retention periods (for example call recordings) set by the Director.
- Under 16: the parent is the contact. Student 16+ only with recorded parent consent (brief section 8).
- AI provider contracted so Ustaad data is **never used for training**, with zero or minimal retention where offered.

### 4.8 Before go-live
- Automated security checks in every build (dependency and code scanning).
- An independent penetration test of the CRM and webhooks; fixes made before families' data goes in.

---

## 5. Private lanes on one WhatsApp number

Every message belongs to exactly one lane: **AI, Admissions, Accounts, Class Coordination or Recruitment.**

**Incoming routing order (brief section 4):**
1. The family replied to a specific message: it goes to that message's lane (WhatsApp tells us which message was replied to).
2. Otherwise, the lane with an open case for this family.
3. Otherwise the AI reads the topic: any fee question goes to Accounts; written-solution requests go to Class Coordination; tutor applicants go to Recruitment.
4. Otherwise Admissions triage.

**What other teams see:** a placeholder such as "Accounts conversation, restricted", with no text, amounts, files, recordings or AI summary. The same rule applies in the inbox, search, notifications, exports, AI summaries and the API.

**Outgoing:** every message is signed with its department (for example "Ustaad Accounts").

**One rule for staff:** nobody uses the WhatsApp Business app on this number. Once the number is on the Cloud API, all replies go through the CRM.

---

## 6. Channels

| Channel | How it connects | Notes |
|---|---|---|
| **WhatsApp** (+971 56 124 9005) | Meta WhatsApp Cloud API: webhooks for incoming messages, Graph API for sending, template management API | Needs a **permanent System User token** from Ustaad's Meta Business Manager (this is the "FB API key"), the WhatsApp Business Account ID, the phone number ID and the app secret. Outside the 24-hour customer window, only approved templates can be sent. Moving the number to the Cloud API: chats in the current WhatsApp app do not move over, so export anything important first. |
| **Instagram and Facebook DMs** | Messenger Platform and Instagram Messaging API | Standard 24-hour reply window; the human-agent tag allows a person to reply for up to 7 days. Needs Meta app review for messaging permissions. |
| **TikTok DMs** | TikTok business messaging API | API is in limited beta; replies only where TikTok allows (brief). Built last; depends on TikTok granting access. |
| **FB and IG lead ads** | Lead ads webhook | Lead created within seconds with ad, ad set and campaign as source. Enrolments sent back to Meta through the **Conversions API** so ads optimise for real enrolments. |
| **Website** | Small chat widget and form on ustaad.ae posting to the CRM API | Replaces the current EmailJS form sending. Every button carries a source tag (page and button) plus UTM details. Chat can continue on WhatsApp through a link that carries a reference code, so the record stays joined up. |
| **Email** | **Sending over SMTP**, **receiving over IMAP** (works with any mail provider). If Ustaad uses Google Workspace or Microsoft 365, their APIs are used instead (more reliable threading). | support@ and care@: AI drafts, staff approve. career@: Recruitment. Automatic and bulk emails go from a separate subdomain (for example `updates.ustaad.ae`) with SPF, DKIM and DMARC, so the main ustaad.ae address keeps its reputation. One-click unsubscribe headers on every non-essential email. |
| **Phone 800 9005** | The 800 number stays with its licensed UAE carrier and is routed to a cloud phone system with an API (SIP) | UAE rules restrict internet calling, so the provider must be confirmed with Ustaad's carrier before build. In the CRM: calls ring in the browser, are recorded and logged on the family's timeline; a missed call creates a task. |

**Record merging:** families are matched by phone, email and social account IDs. Likely duplicates are suggested; staff can merge or split by hand, with a full undo history.

---

## 7. The AI assistant (the "bot")

The bot is our own AI assistant connected to every channel above. It is not a separate Meta product, so it works the same on WhatsApp, Instagram, Facebook, the website chat and email drafts.

### 7.1 What it does (brief section 6)
- Replies in English or Arabic, matching the family.
- Collects curriculum, subject, year, exam board and exam date, preferred times, parent and student names.
- **Saves each answer to the record straight away and never asks for something already given.** Every message is read for all fields at once, so "IGCSE Year 10 chemistry, weekdays after 6" fills four fields in one go (sign-off test 1).
- Uses WhatsApp buttons and lists for quick answers (curriculum, year, time slot).
- Moves the pipeline stage and hands over with a short summary.
- Routes written-solution requests to Class Coordination and tutor applicants to Recruitment.

### 7.2 What it never does
- Mentions fees of any kind: blocked by the server check in section 4.3, not just by instructions.
- Promises a tutor or a schedule.
- Makes up answers: it answers only from Ustaad's knowledge base, and hands over when unsure.
- Sees finance data: it has no access to those tables at all.

### 7.3 Behaviour
- Two modes, set by the Director per channel and time without code: **Always first (24/7)** or **Only when the team is away**.
- Goes silent the moment a staff member replies in that chat (sign-off test 2).
- One flow at a time; "Hi" starts fresh. Closes inactive chats.
- After handover, if no person replies within the target time, it reassigns and alerts the team lead.

### 7.4 Knowledge base
- Articles Ustaad edits in the CRM, no code: subjects, curricula, how lessons work, policies, FAQs, in English and Arabic.
- The AI searches these (pgvector) and answers only from them.

### 7.5 Automatic emails and messages from Ustaad's own data
- **Data import:** Ustaad uploads its spreadsheets (existing leads, students, tutors, exam calendars by board, school term dates). The import checks columns, removes duplicates, and records consent status for each contact.
- **Segments:** for example "IGCSE Year 11, Cambridge board, exam in May", "enquired but not enrolled for 30 days", "renewal due".
- **Sequences:** triggered by dates and events, for example the follow-up at 24 h and 72 h, an exam good-luck message from the exam calendar, a check-in after the first class.
- **AI-personalised drafts:** for each family the AI writes the message from their fields and the knowledge base. For one-off emails staff approve each draft; for sequences staff approve the template once, and each send is checked against the rules.
- **Rules applied to every automatic message:** the cap (max 2 non-class messages per family per month, across WhatsApp and email), opt-outs, the monthly WhatsApp budget, and quiet hours.
- Imported contacts receive marketing only if their consent is recorded. WhatsApp marketing templates also need opt-in under Meta's rules.

### 7.6 AI provider
- An API model with a commercial no-training agreement, in Ustaad's own account and key.
- A fast model for routing and field extraction; a stronger model for replies, summaries and email drafts.
- Every AI action is logged (which lane, what it changed); counted separately in analytics.

---

## 8. Pipeline

**Stages (brief section 7):** New enquiry, Details collected, Qualified, Tutor matched, Schedule confirmed, With Accounts, Awaiting payment, Financially approved, Enrolled, First class completed, Active student. After that: On hold, At risk, Renewal due, Left. Lost at any stage, with a reason.

- Stages move automatically on events (AI collected the details, payment confirmed by the gateway, first class marked attended) or by one click. Full stage history.
- Typed fields (dropdown, date, multi-select). Ustaad edits stages and fields without code.
- **Handover checklists** (the next team cannot accept until they are complete):
  - AI to Admissions: summary and fields.
  - Admissions to Accounts: students, subjects, tutor, schedule.
  - Accounts to Class Coordination: approved flag, hours, start date. **No amounts.**
- **Composer:** trims blank lines, preview before send, voice notes, images, documents, saved replies per lane.
- **[Added]** Lead score and a "hot lead" alert (for example exam soon plus details complete); response-time timer on each chat; internal notes and @mentions that never reach the family.

---

## 9. Calendar and class reminders

- Calendar inside the CRM: every class, follow-up and task. Views per student, tutor, team and user.
- Two-way sync with Google Calendar and Outlook. A Google Meet or Zoom link created for each class.
- Double-booking check for tutors and students. Families see UAE time; tutors abroad also see their own time.

| Who | Reminder (editable) |
|---|---|
| Family | 24 h and 1 h before each class, with the link (WhatsApp and email) |
| Tutor | 24 h and 30 min before, plus a daily class list |
| Class Coordination | Daily list at 3 PM; alert if a reminder fails or the tutor hasn't joined 5 minutes after start |
| Admissions | Each new student's first class, then a task to collect feedback |

- Reminders go to the student if 16+ with parent consent, otherwise the parent.
- Rescheduling cancels and recreates every reminder automatically (sign-off test 7).
- Reminder delivery is tracked (sent, delivered, read, failed); failures alert Class Coordination.

---

## 10. Messages to families: limits and opt-out

- Allowed: enquiry follow-up (24 h and 72 h, then stop), exam good-luck message, check-in with a 1 to 5 rating after the first class then monthly, exam-season and occasion messages. No weekly greetings.
- Cap: max 2 non-class messages per family per month. Class and Accounts messages are not capped.
- Opt-out: a "Stop updates" button and the "Stop" keyword (also "توقف") work instantly.
- Template library: Meta category, approval status, language, and cost per message (pulled from Meta's current rate card, not typed in).
- Monthly message budget set by the Director: marketing pauses at 100%; class reminders never stop.
- **[Added]** Template quality and number health from Meta shown on the dashboard, with an alert if quality drops.

---

## 11. Team modules

### 11.1 Class Coordination
Tutor profiles (subjects, curricula, levels, 5 to 10 PM availability; no VAT or bank fields), tutor match list for each request, weekly timetable, attendance, teaching hours, lesson notes, rescheduling log, written-solution tickets.

### 11.2 Recruitment
Applied, Screening, Demo lesson, Approved or Rejected. An approved applicant becomes a tutor profile in one click. Recruitment never sees parent records.

### 11.3 Accounts
Packages, discounts (above the Director's limit they need Director approval), branded invoice and receipt PDFs in English and Arabic, card payment links through Ustaad's own gateway (paid status updates automatically from the gateway), bank-transfer verification with proof upload, balances, renewal reminders, tutor pay calculated from completed hours.

### 11.4 Director
Everything above, all settings, profit and loss, approvals queue, AI mode switch, message budget, scorecard weights.

### 11.5 [Added] Tutor portal
Tutors log in with their own limited account: their classes in their local time, class links, attendance marking, lesson notes, their hours. No family contact details beyond what a class needs, no fees.

### 11.6 [Added, later phase] Family portal
Parents see the schedule, request a reschedule, pay invoices and download receipts. Built after the core is stable.

---

## 12. Agent analytics for the Director

For every employee, filtered by day, week, month, team and channel, exported to Excel:

| Measure | Recorded |
|---|---|
| Replies | Every message sent, credited by name; messages sent and received by channel and lane |
| Conversations | Assigned, handled, closed, reassigned away, left unanswered |
| Speed | First and average response time in working hours; chats over the 15-minute target |
| Availability | Login and logout; Online, Away, Offline timeline; idle time while Online; unavailable time in shift |
| Calls | Made, received, missed; duration |
| Results | Follow-ups done vs overdue, stage moves, enrolments, conversion rate, lost reasons, parent ratings |
| AI vs staff | AI messages, conversations and handovers next to each employee |

- Each employee has a shift; availability is measured against it. "Idle" is measured from real activity in the app (typing, clicks), not just an open tab.
- Director alerts: Away or idle beyond a set time in shift; repeated missed response targets; unanswered chats at the end of a shift.
- Team leaderboard and a weekly email summary to the Director.
- Scorecards with weights the Director edits (defaults from the brief: Admissions conversion 30%, communication 20%, response time 15%, follow-ups 15%, parent satisfaction 10%, scheduling accuracy 10%; Class Coordination punctuality 25%, scheduling 20%, supervision 20%, parent satisfaction 15%, attendance accuracy 10%, issue resolution 10%).
- **[Added]** Marketing view: leads, enrolments and cost per enrolment by source and campaign (ad spend read from Meta), so Ustaad sees which ads and website pages bring students.

---

## 13. Main data records

Users, teams, shifts and presence; families; contacts (parents and students) with their identities (phone, email, Instagram, Facebook, TikTok); students (curriculum, year, board, subjects, exam dates); conversations and messages (each with a lane); cases per lane; enrolments with stage history; custom fields; tasks; classes and calendar events; tutors and availability; applicants; packages, invoices, payments, discounts and approvals, tutor pay; templates, sequences, segments, consents and opt-outs; message budget; knowledge base articles; audit log; analytics events.

---

## 14. Build order

Each phase ends with a working, tested release on staging, then production.

| Phase | Delivers | Proven by |
|---|---|---|
| **0. Setup** | Ustaad-owned accounts: cloud, repository, Meta Business verification, WhatsApp number on Cloud API, email DNS, payment gateway, phone provider, AI key. Staging and production servers, `crm.ustaad.ae`, backups, monitoring. | Restore test passes; security baseline in place |
| **1. Core inbox** | Logins with 2FA, teams and permissions, families and merging, WhatsApp inbox with private lanes, website form and chat, email inboxes, audit log | Sign-off tests 4 and 6 (WhatsApp and website part) |
| **2. AI and pipeline** | AI assistant, knowledge base, routing, handovers, pipeline and checklists, price blocking, templates, follow-ups, caps, opt-out, budget | Sign-off tests 1, 2, 3, 8, 10 (to Enrolled) |
| **3. Classes** | Tutors, matching, timetable, calendar sync, Meet and Zoom links, reminders, attendance, recruitment, tutor portal | Sign-off tests 7 and 10 (to Active student) |
| **4. Accounts** | Packages, invoices and receipts, payment links, bank-transfer checks, discounts and approvals, tutor pay, profit and loss | Sign-off test 5 |
| **5. More channels and analytics** | Instagram and Facebook DMs, lead ads and Conversions API, 800 phone line, TikTok (if access is granted), agent analytics, scorecards, alerts, weekly email | Sign-off tests 6 (full) and 9 |
| **6. Go-live** | Data import, staff training in English and Arabic, penetration test and fixes, switch from EmailJS on the website, hand-over of all credentials and documentation | All 10 sign-off tests pass on production |

Time and cost are estimated after Phase 0 confirms the providers (phone, email, gateway) and Meta and TikTok access.

---

## 15. What Ustaad needs to provide

- **Meta:** verified Business Manager; WhatsApp Business Account; the number +971 56 124 9005 moved to the Cloud API (not on the WhatsApp app); approved display name; a System User with a permanent token; Facebook Page and Instagram professional account linked; a Meta app with WhatsApp, Messenger, Instagram and lead permissions (Meta app review); Pixel or dataset for the Conversions API.
- **TikTok:** business account and a request for messaging API access.
- **Email:** which provider hosts support@, care@, career@ (Google Workspace, Microsoft 365 or cPanel mail); access to DNS for SPF, DKIM, DMARC.
- **Phone:** the carrier and contract for 800 9005.
- **Payments:** a gateway account in Ustaad's name and its API keys.
- **Cloud and code:** a cloud account in Ustaad's name with billing; a GitHub organisation for the repository.
- **Calendar and video:** Google Workspace (for Calendar and Meet) and/or Microsoft 365; a Zoom account if Zoom is used.
- **AI:** an AI provider account in Ustaad's name.
- **Content and data:** existing leads, students and tutors (spreadsheets), packages and prices (for Accounts only), knowledge base content, message templates in English and Arabic, exam calendars, the Director's name and the first staff list with teams and shifts.

---

## 16. Risks and open questions

1. **TikTok messaging API** is in limited beta; access is not guaranteed.
2. **800 number:** UAE internet-calling rules decide which cloud phone providers can be used. Confirm with the carrier first.
3. **Meta app review and template approval** take time and can ask for changes; start in Phase 0.
4. **Number move to the Cloud API:** the WhatsApp app stops working on that number and its chat history does not transfer.
5. **Message costs:** Meta charges per template message by category and country; the budget control handles this, but marketing volume should be planned.
6. **Imported contacts:** marketing only to contacts with recorded consent.
7. **Scope:** this is a large system. If a faster first release is needed, Phases 1 and 2 alone already give the shared inbox, lanes, AI assistant and pipeline.
8. **Open questions for the client:**
   - Which email provider hosts the three mailboxes?
   - Which payment gateway?
   - Should the staff app be in Arabic as well as English?
   - What exactly are the "local data sets" for automatic emails (exam calendars, past leads, something else)?
   - Who is the Director (one person or more)?
   - What are the staff shifts?

---

## 17. Sign-off tests (brief section 13) and where each is covered

| # | Test | Covered in |
|---|---|---|
| 1 | One message with curriculum, year, subject and times: AI saves all, asks nothing again | 7.1 |
| 2 | Staff replies: AI goes silent in that chat | 7.3 |
| 3 | Parent asks Admissions the fee: routed to Accounts; Admissions cannot send a price | 4.3, 5 |
| 4 | Admissions cannot see, search or export any Accounts message, amount or summary | 4.2, 5 |
| 5 | Only the Director can open profit and loss | 4.2, 11.4 |
| 6 | Same family on Instagram, WhatsApp and phone: one record, one timeline | 6 |
| 7 | Class booked: every reminder on time; rescheduling moves them | 9 |
| 8 | Director switches AI mode without code | 7.3 |
| 9 | Agent analytics correct for a test employee | 12 |
| 10 | Full journey from enquiry to Active student, with stage history | 8 |

Each test becomes an automated end-to-end test that runs on every build, so they keep passing after go-live.

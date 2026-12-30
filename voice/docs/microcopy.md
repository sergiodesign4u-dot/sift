# Microcopy inventory - Sift (Voice, Step 1; rows kept current from Stage 12)

This file owns every interface string of the product. The per-screen section row (A, B, 0 to 9) is
the current edition of a string, and the screens read it from here. A string that shows on several
screens lives once: in section A (app chrome), in section B (pre-login shell), or in the row of its
owner screen, with the other screens named in that row's Screen cell. The logs further down ("Rewrite
log (was / now)", "Stage 04 reopened", "Lines that changed meaning", "Lines with no predecessor",
"Canonical data corrected", "Divergences", "Strings the inventory was missing", "Two owner decisions") are history,
a record of what changed and why. They are not a source: when a log and a row disagree, the row wins.

Every section A, B and 0 to 9 carries a "Current edition" line with the date it was compared with
the pages: A, 1, 8, 9 and the 3.3, 3.6, 7.1, 7.3 rows against the grey pages on 2026-12-02 (Stage 12
Step 1); B, 0, 2 to 7 against the colour and the grey pages on 2026-12-15 (Stage 12 Step 6, the
reconcile). There is no July snapshot left in the sections. The check is
`scripts/rollout/textcheck.js`: every visible text of a colour page is found in the sections (the
logs below are not read). The SEO copy of 0.0 (H1, the block C body) is not here: it belongs to
`ia/docs/pages/home.md`, and section 0 points at it.

Scope: product interface text only. The prototype chrome (top bar, left page rail, roadmap
sidebar) is process scaffolding, not product UI, so it is excluded. The product language is
English (US and EU market), so the inventory is in English, the language of the strings. Long legal
prose is not microcopy: only the headings, the last-updated line, the contents list, the crumb, the
footer and the links of the legal pages are listed here.

The same thing named differently across screens is marked inline and listed in "Divergences", closed,
after the sections.

## Legend

- **Line type:** brand, nav, tab, h1, subhead, h2 (section head), button, ghost-button, link,
  field-label, placeholder, helper, state-title, state-body, notice, breadcrumb, meta, footer,
  eyebrow, table-label, option, field-error, toast (a transient message), aria-label (a name only a
  screen reader hears, also when it is a `.vh` text; say of what in brackets).
- **`[DIV-n]`** marks a line that is part of divergence n (see the Divergences section).
- **`[UGC]`** marks user content or synthesis output (customer quotes, theme names, brief titles,
  rationale, profile values, a user's own CSV schema). We do not rewrite these. Voice governs the
  interface around them, not the content inside them.

---

## A. Global chrome (static markup on every app screen; `design/_nav.js` renders only the prototype panel)

Current edition, checked against the grey pages on 2026-12-02 (Stage 12 Step 1).

| Zone | Line | Type |
|---|---|---|
| App header | SIFT | brand |
| App header nav | Synthesis | tab |
| App header nav | Sources | tab |
| App header nav | Briefs | tab |
| App header nav | Sections | nav (aria-label of the header navigation; new, Stage 12 Step 1; one name for one navigation, backlog B-09, the four 2.0 colour screens are corrected from "Primary") |
| App header | Account (avatar aria-label) | nav |
| Bottom tabs | Synthesis / Sources / Briefs / Account | tab |
| Bottom tabs | Sections | nav (aria-label of the bottom tab navigation; new, Stage 12 Step 1; one name for one navigation, backlog B-09, the four 2.0 colour screens are corrected from "Primary") |
| App footer | Sift workspace · feedback from CSV and Intercom, PII scrubbed by default | footer `[DIV-1]` `[DIV-6]` |
| App footer | Privacy / Terms | link (new, 2026-12-29) |
| All thread drawings | 1 line = 5 items | meta (written by `design/system/threads.js`, the number is the step; shown only when a line is more than one item) |

## B. Pre-login shell text (the public bar and the footers on public screens)

Current edition, checked against the colour and grey pages on 2026-12-15 (Stage 12 Step 6).

These are not one shared string; each public screen sets its own tagline and, except the legal pages
and Home, its own footer. That is the problem: the value line and the product one-liner change from
screen to screen. `[DIV-8]` The full site footer is one string set shared by Home (0.0) and the legal
pages (9.0 to 9.2): it lives here, once. The brand reads "Sift" in the text; the public bar and the
full footer draw it in capitals by style. The shell of the app screens is section A.

| Screen | Zone | Line | Type |
|---|---|---|---|
| Home (0.0), Auth (1.0 to 1.2 and their states), Shared brief, 500, Maintenance, Privacy, Terms, Security | Public bar | Sift | brand |
| Auth (log in / sign up / reset and their states) | Public bar | Turn customer feedback into decisions you can defend. | subhead `[DIV-8]` |
| 500 / Maintenance | Public bar | Customer feedback synthesis. | subhead `[DIV-8]` |
| Shared brief | Public bar | Shared evidence brief · read-only | subhead |
| Privacy (9.0) | Public bar | Legal · Privacy Policy | subhead |
| Terms (9.1) | Public bar | Legal · Terms of Service | subhead |
| Security (9.2) | Public bar | Legal · Security and GDPR | subhead |
| Auth (all, compact footer) | Footer | Sift · Privacy · Terms | footer |
| 500 | Footer | Sift · customer feedback synthesis · we are looking into it | footer `[DIV-8]` |
| Maintenance | Footer | Sift · customer feedback synthesis · back soon | footer `[DIV-8]` |
| Shared brief | Footer | Shared with Sift · sift.app · read-only, no login required · PII scrubbed | footer |
| Home (0.0), Privacy, Terms, Security (full footer) | Footer brand | Sift | brand |
| Home (0.0), Privacy, Terms, Security (full footer) | Footer brand | Turn scattered customer feedback into decisions you can defend. | footer-tag |
| Home (0.0), Privacy, Terms, Security (full footer) | Footer column head | Product | footer-head |
| Home (0.0), Privacy, Terms, Security (full footer) | Footer column links | Start free / Log in | footer-links |
| Home (0.0), Privacy, Terms, Security (full footer) | Footer column head | Legal | footer-head |
| Home (0.0), Privacy, Terms, Security (full footer) | Footer column links | Privacy policy / Terms of service / Security and GDPR / Cookie settings | footer-links |
| Home (0.0), Privacy, Terms, Security (full footer) | Footer legal row | Sift · feedback from CSV and Intercom, PII scrubbed by default · GDPR-ready, EU data residency | footer-legal `[DIV-1]` |
| Home (0.0), Privacy, Terms, Security (full footer) | Footer links | Footer (aria-label of the footer link navigation) | nav |

---

## 0 Home + shell

### 0.0 Home (marketing landing) - `index.html`

*Redesign, 2026-12-22: the rows of `index.html` follow the new screen. A count reads "42 items" on every screen.*

Current edition, checked against the colour and grey pages on 2026-12-15 (Stage 12 Step 6).

The public bar and the full site footer of this page are section B. The SEO copy of this page
(title, meta description, H1, the H2 of each block, and the block C paragraphs) belongs to the IA node
`ia/docs/pages/home.md` and is not repeated here; the rows below are the interface strings and the
page-only card text. The pointer rows say where an SEO position stands.

| Zone | Line | Type |
|---|---|---|
| Hero | (H1 and the hero paragraph: `home.md` block B and block C) | seo, IA-owned |
| Hero | Start free | button `[DIV-7]` |
| Hero | See the app | ghost-button |
| Hero | Free plan, no card required. Start with a CSV export or connect Intercom. | helper |
| Hero | The six theme names with "42 items" / "28 items" / "19 items" / "14 items" / "6 items, low signal" / "4 items, low signal" | link + helper `[UGC]` |
| Hero | Example themes and the feedback behind them | list label |
| Live product | (H2 and the sentence under it: `home.md` block B and block C, live product) | seo, IA-owned |
| Live product | Sift on example data | title of the frame |
| Live product | sift.app/synthesis | address (new, 2026-12-22): the last part names the screen open inside; hidden from a screen reader |
| Live product | Start over | button (new, 2026-12-22): shown once the reader has left the first screen |
| Live product | Open full size | link (new, 2026-12-22) |
| Your own feedback | (H2 and the sentence under it: `home.md` block B and block C, your own feedback) | seo, IA-owned |
| Your own feedback | One piece of feedback, or paste several lines | field-label |
| Your own feedback | The search never finds what I need | placeholder |
| Your own feedback | Add | primary-button |
| Your own feedback | Write one piece of feedback first. | field-error, on submit with an empty field |
| Your own feedback | Please add a dark mode / The export takes forever / Can it post to Slack? / My invoice is wrong again / It froze during the demo / I love it | chip, an example to add; three stand at a time `[UGC]` |
| Your own feedback | Signed up and had no idea what to do first / I was charged twice this month / Reports are slow on Mondays / The app crashes when I attach a photo / Setup is confusing for new users | the notes on the board at the start `[UGC]` |
| Your own feedback | Getting started / Speed / Billing and price / Crashes and errors / Integrations / Look and display | themes of the demo |
| Your own feedback | No theme yet | an item no theme fits |
| Your own feedback | 1 item / 2 items | count |
| Your own feedback | Added to Speed. 6 items, 4 themes. | status after one item; after several: 3 lines added. |
| Your own feedback | No theme fits this one yet. 6 items, 4 themes. | status, an item no theme fits |
| Your own feedback | The board holds 9, so the oldest left. | status, added when a note had to leave |
| Your own feedback | Removed. 5 items, 4 themes. | status after a note is removed |
| Your own feedback | Remove: Signed up and had no idea what to do first / Remove: I was charged twice this month / Remove: Reports are slow on Mondays / Remove: The app crashes when I attach a photo / Remove: Setup is confusing for new users | aria-label of the button on a note: Remove, and the note |
| Your own feedback | [email] / [phone] | what stands in place of a scrubbed detail |
| Your own feedback | Examples to add / Feedback / Themes | aria-label of the examples and the two lists |
| Problem | (H2 and the paragraph under it: `home.md` block B and block C, problem) | seo, IA-owned |
| Problem | Scattered | h3 |
| Problem | Tickets, calls, reviews and interviews live in separate tools, and none of them counts the same thing twice. | body |
| Problem | Unciteable | h3 |
| Problem | A summary you cannot trace is a summary you cannot defend. So it loses to a story somebody remembers. | body |
| Problem | Undated | h3 |
| Problem | Nobody can tell whether a theme is a pattern this quarter or three loud tickets from last year. | body |
| How it works | (H2: `home.md` block B) | seo, IA-owned |
| How it works | Three steps from scattered signal to a call you can stand behind. It mirrors the path you take inside the app. | subhead |
| How it works | Connect a source | h3 `[DIV-3]` |
| How it works | Import a CSV export or connect Intercom. Feedback is normalized on the way in, and PII is scrubbed by default. | body `[DIV-6]` |
| How it works | See ranked themes with confidence | h3 |
| How it works | Sift clusters the feedback into themes and shows how strong each one is, so you can tell a real pattern from a thin one. | body |
| How it works | "I signed up and just stared at an empty dashboard. No idea what to do first." / One item, PII scrubbed | step card 1 `[UGC]` |
| How it works | Onboarding is confusing / 42 items: Intercom 30, CSV 12 | step card 2 `[UGC]` |
| How it works | Q3 roadmap: what customers need most / First priority: Onboarding is confusing / Backed by 42 items you can open | step card 3 `[UGC]` |
| How it works | Trace every claim to evidence | h3 |
| How it works | Open any theme to read the exact customer quotes behind it. If a claim cannot be traced, it is marked, not dressed up. | body |
| Example brief | (H2 and the paragraph under it: `home.md` block B and block C, brief) | seo, IA-owned |
| Example brief | Open an example brief | button |
| Example brief | See the app | ghost-button |
| Example brief | The example uses anonymised feedback. Personal details are scrubbed here the same way they are scrubbed in the product. | helper |
| Trust strip | Built to be trusted, not taken on faith | h2 |
| Trust strip | Sift handles sensitive feedback, so the same commitments appear here and in the footer. | subhead |
| Trust strip | Transparency | h3 |
| Trust strip | No black box. Every synthesis conclusion links to the evidence behind it, and confidence is shown honestly. Thin evidence is never dressed up as strong signal. | body |
| Trust strip | Traceability | h3 |
| Trust strip | Theme, to evidence items and their count, to the verbatim quote. Every priority traces to the real user voice behind it, so you can defend the call under challenge. | body |
| Trust strip | PII scrubbed by default | h3 `[DIV-6]` |
| Trust strip | Names, email addresses and phone numbers are scrubbed from feedback on import. GDPR-ready with EU data residency, so sensitive customer data stays safe. | body `[DIV-6]` |
| Pricing | (H2 and the paragraph under it: `home.md` block B and block C, pricing) | seo, IA-owned |
| Pricing | Free / Starter / Growth / Enterprise | tier-name x4 |
| Pricing | $0 / $30 to $40 / $20 to $25 / Custom | tier-price (Starter and Growth from `strategy.md` 3, pricing hypothesis v2; the owner, 2026-12-15) |
| Pricing | One person trying a first synthesis / A PM, or a PM with a few close colleagues / A product team that decides together / A company with its own security review | tier-who x4 |
| Pricing | 1 seat / per seat / month, billed annually (Starter, Growth) / more than 20 seats | tier-unit |
| Pricing | Includes / Everything in Free, plus / Everything in Starter, plus / Everything in Growth, plus | tier-inc x4 |
| Pricing | Fits 5 people (with the number of the calculator; "Fits one person", "Fits more than 20 people") | tier-tab |
| Pricing | Up to 250 feedback items per month | feature `[DIV-1]` |
| Pricing | Theme names and counts, no quotes | feature `[DIV-2]` |
| Pricing | 1 source | feature |
| Pricing | Unlimited feedback volume | feature |
| Pricing | Full synthesis with traceability | feature |
| Pricing | 3 sources, up to 4 seats | feature |
| Pricing | 5 to 20 seats | feature (the sources come with "Everything in Starter") |
| Pricing | Team collaboration | feature |
| Pricing | Roadmap sync, planned | feature |
| Pricing | Unlimited seats | feature |
| Pricing | Required SSO and audit log | feature |
| Pricing | Dedicated support and SLA | feature |
| Pricing | Start free / Choose Starter / Choose Growth / Contact sales | button on the plan that fits, ghost-button on the rest `[DIV-7]` |
| Calculator | Not sure which one? Set your numbers. | h3 |
| Calculator | Feedback items a month / People who need a seat | label |
| Calculator | $100 to $125 a month / $0 / Custom | total |
| Calculator | Growth, 5 seats, billed annually. / Free covers one person and up to 250 items a month. / Above 20 seats the price is set per company. | helper |
| Questions | Questions people ask before they trust this | h2 |
| Questions | How do you decide a theme is strong? | h3 |
| Questions | By counting. Each theme shows how many feedback items sit behind it and which sources they came from. When the count is low the theme is labelled low signal, and on paid plans you can still open every item. | body |
| Questions | What happens to personal details? | h3 |
| Questions | Names, email addresses and phone numbers are scrubbed before anything is stored, on every source, by default. On a CSV you also choose which columns are read at all. | body |
| Questions | What if the AI gets a theme wrong? | h3 |
| Questions | Every claim carries the citations it was built from, so you can check it in seconds rather than take it on trust. A claim that cannot be traced is marked, not smoothed over. | body |
| Questions | Who can see a brief I share? | h3 |
| Questions | Anyone with the link, without logging in. The dialog says so before you copy it, and you can disable the link at any time, which stops it working for everyone. | body |
| Data links | More about how Sift handles your data | h2 |
| Data links | Privacy policy | link |
| Data links | What is collected, what is scrubbed, and the rights you can exercise. | body |
| Data links | Security and GDPR | link |
| Data links | Security posture, data residency, and how to request a DPA. | body |
| Data links | Terms of service | link |
| Data links | The agreement, acceptable use, and liability. | body |
| Data links | Example evidence brief | link |
| Data links | The public artifact, exactly as a stakeholder receives it. | body |

---

## 1 Auth - `auth.html`, `auth-signup.html`, `auth-reset.html`

Current edition, checked against the grey pages on 2026-12-02 (Stage 12 Step 1).

| Screen | Zone | Line | Type |
|---|---|---|---|
| Log in | Card | Log in | h1 `[DIV-7]` |
| Log in | Card | Turn scattered customer feedback into clear, prioritized decisions, with the evidence to defend every call. | value |
| Log in | Field | Work email | field-label |
| Log in | Field | alex@northwind.io | placeholder `[UGC]` |
| Log in | Field | Password / Forgot password | field-label / link |
| Log in | Field | Your password | placeholder |
| Log in | Field value (email, both error states) | alex@northwind.io | value `[UGC]`: the email the person typed stays, the password is cleared (D-10); screens: auth-error.html, auth-sso-error.html |
| Log in | Field error (password field, tied by aria-describedby) | Email and password do not match. Check both, or reset your password. | field-error (new, Stage 12 Step 1); screen: 1.1 error state (auth-error.html) |
| Log in | Form notice | Single sign-on did not complete, so you are not logged in. Try SSO again, or log in with your email and password. | notice (new, Stage 12 Step 1); screen: 1.1 SSO error state (auth-sso-error.html) |
| Log in | Button | Log in | button `[DIV-7]` |
| Log in | Divider | or | helper |
| Log in | Button | Continue with SSO | ghost-button |
| Log in | Switch | New to Sift? Sign up | link `[DIV-7]` |
| Sign up | Card | Create your workspace | h1 `[DIV-7]` |
| Sign up | Card | Sift turns support tickets, sales calls, reviews, and interviews into themes you can trace back to the customer voices behind them. See which problems have the most signal. | value |
| Sign up | Field | Work email / alex@northwind.io | field-label / placeholder `[UGC]` |
| Sign up | Field | Create a password / At least 8 characters | field-label / placeholder |
| Sign up | Button | Create workspace | button `[DIV-7]` |
| Sign up | Divider | or | helper |
| Sign up | Button | Continue with SSO | ghost-button |
| Sign up | Switch | Already have an account? Log in | link `[DIV-7]` |
| Reset 1 | Step | Step 1 of 3 | eyebrow |
| Reset 1 | Card | Reset password | h1 |
| Reset 1 | Card | Enter the email on your account and we will send a link to set a new password. | value |
| Reset 1 | Field | Work email / alex@northwind.io | field-label / placeholder `[UGC]` |
| Reset 1 | Button | Send reset link | button |
| Reset 1 | Form notice | This reset link has expired, since a link lasts 30 minutes. Enter your email and we will send a new one. | notice; screen: 1.2 expired state (auth-reset-expired.html) |
| Reset 2 | Step | Step 2 of 3 | eyebrow |
| Reset 2 | Card | Check your inbox | h1 |
| Reset 2 | Body | If an account exists for that email, we have sent a link to reset your password. Open it to continue. The link expires in 30 minutes. | body; "that email" gives way to the address from step 1 |
| Reset 2 | Button | Send it again | ghost-button (new, 2026-12-22) |
| Reset 2 | Status | Sent again. Use the newest email. | status, after the button (new, 2026-12-22) |
| Reset 2 | Switch | Use a different email / Back to log in | link / link |
| Reset 3 | Step | Step 3 of 3 | eyebrow |
| Reset 3 | Card | Choose a new password | h1 |
| Reset 3 | Field | New password / At least 8 characters | field-label / placeholder |
| Reset 3 | Field | Confirm new password / Re-enter your new password | field-label / placeholder |
| Sign up, Reset 3 | Field error | Use at least 8 characters. / The two passwords do not match. | field-error, on submit (new, 2026-12-22) |
| Reset 3 | Button | Set new password | button |
| Reset 1, 3 | Switch | Back to log in | link |
| Log in | Form notice | Your password is changed. Log in with the new one. | notice (new, 2026-12-22); screen: 1.1 after 1.2 (auth-reset-done.html) |
| All auth forms | Field error (email field) | Enter a full email address, like name@company.com. | field-error (new, Stage 12 Step 1); screens: 1.0, 1.1, 1.2 step 1 on submit, where an empty field counts too, live since 2026-12-22 (`design/_auth.js`) |
| All auth forms | Field (every password) | Show / Hide | button inside the field (new, 2026-12-22); its full name adds the label of the field, next row |
| All auth forms | Field (every password), full name | Show password / Hide password / Show new password / Hide new password / Show confirm new password / Hide confirm new password | aria-label of the button |
| All auth forms | Drawing | Example themes and the feedback behind them | caption (0.0, Hero); wide screens only |

---

## 2 Synthesis - `synthesis.html` (+ empty / loading / error)

*Redesign, 2026-12-22: the rows of `synthesis.html` follow the new screen. A count reads "42 items" on every screen.*

Current edition, checked against the colour and grey pages on 2026-12-15 (Stage 12 Step 6).

The app header, tabs, bottom tabs and app footer on these four screens are section A. The header
navigation and bottom tab navigation carry the aria-label "Sections" (A); the grey pages still say
"Primary" (backlog B-09).

| Screen | Zone | Line | Type |
|---|---|---|---|
| Synthesis | Head | Synthesis | h1 |
| Synthesis | Head | Open a theme to see its evidence. | subhead `[DIV-1]` |
| Synthesis | Head | Build brief | button `[DIV-5]` |
| Synthesis | Scope | Synthesized 2 hours ago from 2 sources. | helper `[UGC]` counts |
| Synthesis | Scope, drawn | 12 themes / from 2,904 of 3,750 items | figures `[UGC]` counts |
| Synthesis | Scope, key | 113 shown below / 2,791 in smaller themes or alone / 846 older than 30 days | key of the strip `[UGC]` counts |
| Synthesis | Toolbar | Source: all / Last 30 days / Confidence: all | filter-chip |
| Synthesis | Toolbar | 2 / 2,904 / 12 (the chip counts: sources, items in range, themes) | chip-count `[UGC]` |
| Synthesis | Toolbar | Clear filters | ghost-button |
| Synthesis | Toolbar | Sort: signal rank | sort-label `[DIV-1]` |
| Synthesis | Toolbar (compact) | Filter 1 / Clear / Sort: signal rank | chip / ghost-button / sort-label |
| Synthesis | Toolbar, Toolbar (compact) | on | hidden word after the count of a filter that is on |
| Synthesis | Filter dialog | Filter themes | dialog-title |
| Synthesis | Filter dialog | Source / Feedback from / Confidence | group-label |
| Synthesis | Filter dialog | All sources / Intercom / CSV; Last 7 days / Last 30 days / Last 90 days; All themes / Strong only | filter-chip |
| Synthesis | Filter dialog | 3,750 / 2,910 / 840; 702 / 2,904 / 3,480; 12 / 4 (items, items, themes) | chip-count `[UGC]` |
| Synthesis | Filter dialog | Clear filters / Show 12 themes | link / ghost-button `[UGC]` (the count) |
| Synthesis | Theme card | 1 / 2 / 3 / 4 / 5 / 6 | rank |
| Synthesis | Theme card | Onboarding is confusing / Slow export on large accounts / Confusing billing and invoices / Mobile app crashes on upload / Wants Salesforce integration / Dark mode requested | theme-label `[UGC]` |
| Synthesis | Theme card | "I signed up and just stared at an empty dashboard. No idea what to do first..." / "Exporting our account data takes minutes and sometimes just fails." / "I could not tell what I was being charged for on the invoice." / "The app closes itself every time I attach a file over a few megabytes." / "We'd adopt this fully if it pushed themes into Salesforce so our CS team sees them." / "Reading this at night is rough. A dark theme would help." | quote `[UGC]` |
| Synthesis | Theme card | CSV, Intercom · latest feedback 2 days ago / Intercom · latest feedback 5 days ago / CSV · latest feedback 3 days ago / Intercom · latest feedback 1 week ago / Intercom only · latest feedback 9 days ago / CSV only · latest feedback 12 days ago | meta `[DIV-1]` |
| Synthesis | Theme card | 42 / 28 / 19 / 14 / 6 / 4, each over "items" | confidence `[UGC]` |
| Synthesis | Theme card | low signal (on 6 items, 4 items) | badge |
| Synthesis | Source column | Intercom / 78 items / CSV / 35 items | label `[UGC]` (the sum of the six themes shown) |
| Synthesis | Theme card | Select theme: Onboarding is confusing / Select theme: Slow export on large accounts / Select theme: Confusing billing and invoices / Select theme: Mobile app crashes on upload / Select theme: Wants Salesforce integration / Select theme: Dark mode requested | nav (aria-label of the checkbox) |
| Synthesis | List foot | Load 6 more themes | button |
| Synthesis | Source column | Sources of the themes shown | list label |
| Synthesis | Brief panel | Your brief | h2 |
| Synthesis | Brief panel | Select a theme and its evidence comes with it. | helper, nothing selected |
| Synthesis | Brief panel | 1 theme, 42 items / 2 themes, 70 items | sum, a status |
| Synthesis | Brief panel | Build brief | button `[DIV-5]` |
| Empty (2.1) | Head | Synthesis | h1 |
| Empty (2.1) | Head | Connect one source and your ranked themes appear here. | subhead (2026-12-22) |
| Empty (2.1) | Card | Start with one source / Sift removes personal details, then groups what people say into themes and ranks them. | card-name / card-body |
| Empty (2.1) | Card | Import a CSV / Connect Intercom | button / ghost-button |
| Empty (2.1) | Card note | A CSV is the quickest: nothing to authorize. | helper |
| Empty (2.1) | Places | What will appear here (aria-label of the list) | list |
| Empty (2.1) | Places | Your strongest theme / The problem most people raise, with the number of items behind it. | slot-title / slot-body |
| Empty (2.1) | Places | The next one down / Ranked by how much feedback stands behind it. Open it and read the quotes. | slot-title / slot-body |
| Empty (2.1) | Places | A theme with little behind it / Marked "low signal", so you know not to lean on it yet. | slot-title / slot-body |
| Empty (2.1) | Places | Your brief / The themes you pick, with their quotes, in one link your stakeholders can check. | slot-title / slot-body |
| Empty (2.1) | Footer | the line of Empty (3.4), Footer | footer |
| Loading (2.2) | Head | Synthesis | h1 |
| Loading (2.2) | Scope | Reading 3,750 feedback items from 2 sources. Themes and their counts appear when clustering finishes. You can leave this screen, the work carries on. | helper `[UGC]` counts |
| Loading (2.2) | Steps | Synthesis progress (aria-label of the steps) | nav |
| Loading (2.2) | Steps | Ingested and scrubbed, 3,750 items / Clustering / Ranking by signal | step `[DIV-6]` |
| Loading (2.2) | Steps | ✓ / 2 / 3 (step marks) | step |
| Error (2.3) | Head | Synthesis | h1 |
| Error (2.3) | Scope | The last complete synthesis is from 2 hours ago, over 12 themes from 2,904 of 3,750 feedback items. It is still readable: open the version from 2 hours ago. | helper / link |
| Error (2.3) | State | Synthesis failed | state-title |
| Error (2.3) | State | We could not build the picture this time. Your sources are still connected and no feedback was lost, so a new run starts from the same 3,750 items. | state-body |
| Error (2.3) | State | Go to Sources | ghost-button |
| Error (2.3) | State | Try again | button `[DIV-4]` |

---

## 3 Sources / ingestion - `sources.html` (+ empty / manage / sync-error / connect-csv / connect-intercom)

Current edition, checked against the colour and grey pages on 2026-12-15 (Stage 12 Step 6).

| Screen | Zone | Line | Type |
|---|---|---|---|
| Sources (3.0), Empty (3.4), Sync-error (3.5) | Head | Sources | h1 |
| Sources (3.0), Sync-error (3.5) | Head | Where your feedback comes from. Every source is scrubbed of personal details on the way in. | subhead `[DIV-6]` |
| Sources (3.0) | Scope | 2 sources connected, 3,750 items in. Synthesis counts the last 30 days of them. | meta `[UGC]` (the counts) |
| Sources (3.0), Sync-error (3.5) | Drawing | Intercom 2,910 items / CSV 840 items / 3,750 items | lines from each source to the corpus, aria-hidden: the scope line and the rows say the same `[UGC]` |
| Sources (3.0), Sync-error (3.5), Manage (3.6) | Drawing | 1 line = 50 items | thread-scale, written by `threads.js` from the step of the screen |
| Sources (3.0), Sync-error (3.5) | Group | Connected · 2 | group-title `[UGC]` (the count) |
| Sources (3.0), Empty (3.4), Sync-error (3.5) | Group | Available to connect | group-title |
| Sources (3.0), Sync-error (3.5) | Row | CSV import Imported / Batch import | source-name + tag / type `[UGC]` `[DIV-2]` |
| Sources (3.0) | Row | Intercom Synced / Live connection | source-name + tag / type `[UGC]` `[DIV-2]` |
| Sources (3.0), Sync-error (3.5) | Row labels | Items / Imported / Last sync / PII scrub (Imported on the CSV row, Last sync on the Intercom row) | table-label `[DIV-1]` |
| Sources (3.0), Sync-error (3.5) | Row values | CSV: 840 / 2 days ago / On. Intercom: 2,910 / 2 days ago / On | value `[UGC]` |
| Sources (3.0), Sync-error (3.5) | Row | Manage | ghost-button |
| Sources (3.0), Sync-error (3.5) | Card | CSV or spreadsheet / Sift reads the feedback text, its date and its channel. You choose which columns are read, and you can leave contact columns out entirely. / Import a file | card-name / card-body / ghost-button |
| Sources (3.0), Sync-error (3.5) | Card | Zendesk / Sift will read tickets and their replies, the same way it reads Intercom conversations. | card-name / card-body |
| Sources (3.0), Sync-error (3.5) | Card note | Not connectable yet. Import your tickets as a CSV in the meantime. | helper |
| Empty (3.4) | Head | Sources / Choose your first source. You can add another one later. | h1 / subhead (2026-12-22) |
| Empty (3.4) | Card | CSV or spreadsheet / The quickest way in: nothing to authorize. You choose which columns are read, and you can leave contact columns out. / Import a file (primary here) | card-name / card-body / button |
| Empty (3.4) | Card | Intercom / Stays current on its own: new conversations arrive as they happen. Sift reads conversations, not contacts. / Connect | card-name / card-body / ghost-button |
| Empty (3.4) | Place | All your feedback in one place / Personal details are removed on the way in. Synthesis counts the last 30 days of it. | slot-title / slot-body |
| Empty (3.4) | Note | Zendesk is not connectable yet. Import your tickets as a CSV in the meantime. | helper |
| Empty (3.4) | Footer | Sift workspace · no sources connected yet, PII scrubbed by default | footer (replaces the section A footer on 3.4 and 2.1, where the section A line is false: no source is connected) |
| Sync-error (3.5) | Scope | 2 sources connected, 3,750 items in. | meta `[UGC]` (the counts) |
| Sync-error (3.5) | Notice | Intercom sync failed. No new feedback has come in for 2 days. Themes that cite Intercom, including "Onboarding is confusing" and "Slow export on large accounts", still open, because the items already in Sift are kept. | notice `[UGC]` (the theme names) |
| Sync-error (3.5) | Row | Intercom Sync failed / Live connection | source-name + tag / type `[UGC]` `[DIV-2]` |
| Sync-error (3.5) | Row | Intercom may be unavailable, or the connection may need reauthorizing. | row-alert `[DIV-2]` |
| Sync-error (3.5) | Row values | Intercom: 2,910 / 2 days ago / On | value `[UGC]` |
| Sync-error (3.5) | Notice | Try again | button, inside the notice (2026-12-29) `[DIV-4]` |
| CSV (3.2) | Breadcrumb | Sources › CSV upload | breadcrumb |
| CSV (3.2) | Breadcrumb | Breadcrumb (aria-label of the breadcrumb navigation) | nav |
| CSV (3.2) | Steps | Upload / 2 Map columns / 3 Review and import | step |
| CSV (3.2) | Steps | Import steps (aria-label of the step indicator) | nav |
| CSV (3.2) | Head | Import a CSV | h1 |
| CSV (3.2) | Head | Check each column against the sample from your file, then choose what to import. Personal details are scrubbed on the way in. | subhead `[DIV-6]` |
| CSV (3.2), step 1 | Head | One row for each piece of feedback. Personal details are scrubbed on the way in. | subhead `[DIV-6]`; screen: `connect-csv-upload.html` |
| CSV (3.2), step 1 | Place | Next, your columns / You see each column with a sample from your file and choose which ones Sift reads. Nothing is imported before you confirm. | slot title / body |
| CSV (3.2) | Drop | Drop your CSV here / or choose a file from your computer / Choose a file | drop-title / drop-sub / button; screen: `connect-csv-upload.html`, step 1 |
| CSV (3.2) | File | feedback-export.csv, 840 rows, 5 columns detected. / Choose a different file | helper `[UGC]` / ghost-button |
| CSV (3.2) | Section | Map columns | h2 |
| CSV (3.2) | Map head | Your column / Sample from your file / Sift field / Import | table-label |
| CSV (3.2) | Map rows | customer_message, created_at, channel, email, priority | source-column `[UGC]` |
| CSV (3.2) | Map samples | "The setup skipped right past connecting a source..." / 2026-07-31 09:14:02 / support_ticket / liam.carter82@example.com / P2 | sample `[UGC]` |
| CSV (3.2) | Options | Feedback text / Date / Source channel / Contact (scrubbed) / Rating / Choose a field | option `[DIV-1]` `[DIV-6]` |
| CSV (3.2) | Field labels | Sift field for customer_message / Sift field for created_at / Sift field for channel / Sift field for email / Sift field for priority | aria-label of the field select `[UGC]` (the column name) |
| CSV (3.2) | Field labels | Import customer_message / Import created_at / Import channel / Import email / Import priority | aria-label of the import checkbox `[UGC]` (the column name) |
| CSV (3.2) | Notice | "priority" is set to import but has no Sift field yet. Choose a field, or turn its Import off. | notice `[UGC]` (the column name) |
| CSV (3.2) | Notice (unmapped-column error) | No column is set as "Feedback text", so there is nothing to import. Choose it for the column that holds your customers' words. | notice (new, 2026-12-22); screen: `connect-csv-unmapped-error.html`, in place of the row above |
| CSV (3.2) | Field error (unmapped-column error) | Choose a field for this column. | field-error (new, 2026-12-22, H13-26); under the select of a column that is on and has no field; screen: `connect-csv-unmapped-error.html` |
| CSV (3.2) | Section | What will be imported | h2 |
| CSV (3.2) | Review | Feedback items / 840 | table-label / value `[UGC]` `[DIV-1]` |
| CSV (3.2) | Review | Columns imported / 4 of 5 | table-label / value `[UGC]` |
| CSV (3.2) | Review | "email" is off, so no contact data is read / skipped | table-label / value `[UGC]` (the column name) |
| CSV (3.2) | Review | Names, email addresses and phone numbers found in the text are removed before storage / scrubbed | table-label / value `[DIV-6]` |
| CSV (3.2) | Action bar | 1 column still needs a field / Back to sources / Import 840 items | helper / ghost-button / button `[UGC]` (the count) `[DIV-1]` |
| CSV (3.2) | Review (unmapped-column error) | Feedback items / 0; Columns imported / 3 of 5 | table-label / value `[UGC]` (the counts) (new, 2026-12-22). "Columns imported" counts the columns with Import on |
| CSV (3.2) | Action bar (unmapped-column error) | Feedback text needs a column / Back to sources / Import 0 items | helper / ghost-button / button `[UGC]` (the count) (new, 2026-12-22) |
| CSV (3.2) | Review (ready to import) | Columns imported / 3 of 5 | table-label / value `[UGC]` (the count) (new, 2026-12-22); screen: `connect-csv-ready.html`. No notice: nothing is missing. The rest is the rows above |
| CSV (3.2) | Action bar (ready to import) | Every imported column has a field | helper (new, 2026-12-29): it keeps the button on the side where it stood |
| Intercom (3.3), Manage (3.6) | Breadcrumb | Sources › Intercom | breadcrumb |
| Intercom (3.3), Manage (3.6) | Breadcrumb | Breadcrumb (aria-label of the breadcrumb navigation) | nav |
| Intercom (3.3) | Head | Connect Intercom | h1 |
| Intercom (3.3) | Head | Authorize Sift to read your Intercom conversations. Feedback is normalized and PII scrubbed on the way in. | subhead `[DIV-6]` |
| Intercom (3.3), auth failed | Notice | Authorization failed. Intercom did not confirm access, so nothing was connected. Check that you approved the request in the Intercom window, then try again. | notice |
| Intercom (3.3) | Panel | Authorize Sift / When you continue, Intercom opens its approval window. Sift will be allowed to: | h2 / body |
| Intercom (3.3) | Scopes | Read conversations and their tags / Sync new conversations as they arrive / Scrub names, email addresses and phone numbers before anything is stored | list `[DIV-6]` |
| Intercom (3.3) | Action | Continue to Intercom | button |
| Intercom (3.3), auth failed | Action | Try again | button `[DIV-4]`; screen: `connect-intercom-error.html` |
| Intercom (3.3) | Line | Intercom / your conversations (auth failed: not connected) | source-name / meta |
| Intercom (3.3) | Place | Your first themes / Sift reads the conversations you have, then new ones arrive on their own. The themes open on Synthesis. | slot title / body |
| Intercom (3.3) | Action | Back to sources | ghost-button |
| Manage (3.6) | Head | Manage Intercom | h1 |
| Manage (3.6) | Head | Live connection, synced 2 hours ago. PII is scrubbed by default. | subhead `[DIV-2]` `[DIV-6]` |
| Manage (3.6) | Section | Source detail | h2, visually hidden |
| Manage (3.6) | Detail labels | Type / Status / Items / Last sync / PII scrub | table-label `[DIV-1]` |
| Manage (3.6) | Detail values | Live, OAuth / Synced / 2,910 / 2 days ago / On, default | value `[DIV-2]` |
| Manage (3.6) | Section | Re-import | h2 |
| Manage (3.6) | Body | Pull the history from Intercom again. Existing items are de-duplicated and PII is scrubbed on the way in. | body `[DIV-6]` |
| Manage (3.6) | Button | Re-import from Intercom | ghost-button |
| Manage (3.6) | Section | Disconnect | h2 |
| Manage (3.6) | Body | Disconnecting stops the live sync and removes the connection. Imported feedback and existing citations stay, but no new feedback comes in. | body `[DIV-2]` |
| Manage (3.6) | Button | Disconnect Intercom | danger-button, outlined; opens the dialog |
| Manage (3.6) | Dialog | Disconnect Intercom? / The live sync stops. The 2,910 items already in Sift stay, and so do the citations. / Cancel / Disconnect | dialog-title / body / ghost-button / danger-button `[UGC]` (the count) |

---

## 4 Theme detail - `theme.html` (+ low-signal / loading / error)

*Redesign, 2026-12-22: the rows of `theme.html` follow the new screen. A count reads "42 items" on every screen.*

Current edition, checked against the colour and grey pages on 2026-12-15 (Stage 12 Step 6).

The app chrome is section A. All four screens carry the breadcrumb, whose aria-label is "Breadcrumb"
(nav). `theme-loading.html` and `theme-error.html` both exist in grey in `wireframes/`.

| Screen | Zone | Line | Type |
|---|---|---|---|
| Theme | Breadcrumb | Synthesis › Onboarding is confusing | breadcrumb `[UGC]` |
| Theme | Breadcrumb | Breadcrumb (aria-label of the trail, all four screens) | nav |
| Theme | Head | Onboarding is confusing | h1 `[UGC]` |
| Theme | Head map | Intercom / 30 items / CSV / 12 items / 42 / items | label / confidence `[DIV-1]` `[UGC]` |
| Theme | Head | Add to brief | button `[DIV-5]` |
| Theme | Scope | 42 items in the last 30 days, from 2 sources: Intercom 30, CSV 12. First seen 5 weeks ago, latest 2 days ago. Rank 1 of 12 by signal. | helper `[UGC]` counts |
| Theme | Section | What they say | h2 |
| Theme | Claims | New users cannot tell what to do first. / 1 Intercom +11 / 4 CSV | claim + citation `[UGC]` |
| Theme | Claims | The empty first-run screen comes up again and again. / 6 Intercom +8 | claim + citation `[UGC]` |
| Theme | Claims | A second group describes the same problem from the import side: setup does not make it clear that feedback has to be brought in before anything appears. / 2 CSV +6 / 3 Intercom | claim + citation `[UGC]` |
| Theme | Claims | Several items describe giving up on setup. / 5 Intercom +4 | claim + citation `[UGC]` |
| Theme | Reason | Why these items are one theme: all 42 describe not knowing the first action after sign-up, across both sources and all segments. Items about pricing confusion during sign-up were left out and sit under "Confusing billing and invoices" instead. | body `[UGC]` synthesis output |
| Theme | Section | Evidence, 42 items | h2 `[DIV-1]` |
| Theme | Evidence controls | Group by source | chip |
| Theme | Evidence controls | Intercom 30 / CSV 12 | chip `[UGC]` counts |
| Theme | Evidence controls | Sort: most recent | sort-label |
| Theme | Group heads | Intercom, 30 items / CSV, 12 items | h2 `[DIV-1]` |
| Theme | Snippet | "I signed up and just stared at an empty dashboard. No idea what to do first, or where my data was supposed to come from." / "Took me three tries to understand I had to import feedback before anything would show up." / "My team gave up during setup because the first-run screen was blank with no guidance." / "Where do I even start? The empty state should just tell me to connect Intercom or upload a CSV." | quote `[UGC]` (Intercom group) |
| Theme | Snippet meta | Intercom, 2 days ago / Customer, mid-market / Intercom, 5 days ago / Customer, SMB / Intercom, 9 days ago / Customer, enterprise / Intercom, 11 days ago / Customer, mid-market | meta `[UGC]` |
| Theme | Snippet | "The setup skipped right past connecting a source, so I landed on a blank screen with nothing to look at." / "Onboarding assumed I already knew the product. A short 'do this first' would have saved me an hour." | quote `[UGC]` (CSV group) |
| Theme | Snippet meta | CSV import, 4 days ago / Support ticket / CSV import, 1 week ago / Survey response | meta `[UGC]` |
| Theme | Citation link | Evidence item 1, Intercom, and 11 more / Evidence item 4, CSV / Evidence item 6, Intercom, and 8 more / Evidence item 2, CSV, and 6 more / Evidence item 3, Intercom / Evidence item 5, Intercom, and 4 more | link label |
| Theme | Citation number | 1 / 2 / 3 / 4 / 5 / 6 | mark on a claim and on its quote |
| Theme | Citation link | Intercom +11 / CSV / Intercom +8 / CSV +6 / Intercom / Intercom +4 | link `[UGC]` |
| Theme | List foot | Load 36 more items | button |
| Low-signal (4.1) | Breadcrumb | Synthesis › Wants Salesforce integration | breadcrumb `[UGC]` |
| Low-signal (4.1) | Head | Wants Salesforce integration | h1 `[UGC]` |
| Low-signal (4.1) | Head | Add to brief | button `[DIV-5]` |
| Low-signal (4.1) | Scope | 6 items in the last 30 days, from 1 source: Intercom 6. First seen 1 month ago, latest 9 days ago. Rank 5 of 12 by signal. low signal | helper `[UGC]` counts |
| Low-signal (4.1) | Section | What they say | h2 |
| Low-signal (4.1) | Claim | Six items ask for a Salesforce connection. / Two of them say it holds back wider use. | body `[UGC]` synthesis output |
| Low-signal (4.1) | Citation link | Evidence item 1, Intercom / Evidence item 2, Intercom / Evidence item 3, Intercom / Evidence item 4, Intercom / Evidence item 5, Intercom / Evidence item 6, Intercom | link label |
| Low-signal (4.1) | Citation link | Intercom | link `[UGC]` |
| Low-signal (4.1) | Citation number | 1 / 2 / 3 / 4 / 5 / 6 | mark on a claim and on its quote |
| Low-signal (4.1) | Reason | Why these items are one theme: all six name Salesforce specifically and ask for the same direction of travel, out of Sift and into their CRM. Requests to import Salesforce records into Sift were left out: that is the opposite direction and it sits under "Wants CRM context on feedback", which has 2 items and is not shown. | body `[UGC]` synthesis output |
| Low-signal (4.1) | Notice | Thin evidence. Six mentions is a weak signal, not a confirmed pattern, so treat this as a lead to watch rather than a decision. All six arrived through Intercom, which means this is one channel's view of the problem. What would change it is more of the same over time, and the count above is the thing to watch. Every item is open below, exactly as on a strong theme. | notice `[DIV-1]` |
| Low-signal (4.1) | Section | Evidence, 6 items | h2 `[DIV-1]` |
| Low-signal (4.1) | Evidence controls | Group by source / Intercom 6 / Sort: most recent | chip / sort-label |
| Low-signal (4.1) | Group heads | Intercom, 6 items | h2 `[DIV-1]` |
| Low-signal (4.1) | Snippet | "We'd adopt this fully if it pushed themes into Salesforce so our CS team sees them." / "Any plan for a Salesforce integration? That is where our account data lives." / "Would be great to link feedback to Salesforce opportunities." / "Salesforce sync is the one thing keeping us from rolling this out wider." / "Can this connect to Salesforce? We do not want another silo." / "Plus one for Salesforce. Our RevOps team asked about it." | quote `[UGC]` |
| Low-signal (4.1) | Snippet meta | Intercom, 9 days ago Customer, enterprise / Intercom, 2 weeks ago Sales call note / Intercom, 3 weeks ago Customer, SMB / Intercom, 3 weeks ago Customer, mid-market / Intercom, 1 month ago Support ticket / Intercom, 1 month ago Customer, enterprise | meta `[UGC]` |
| Low-signal (4.1) | List note | No CSV item mentions Salesforce, so this rests on one source. | helper |
| Low-signal (4.1) | List note | All 6 items are on this screen. There is nothing further to load. | helper |
| Loading (4.0) | Breadcrumb / head | Synthesis › Onboarding is confusing / Add to brief (as on 4.0) | breadcrumb / h1 / meta / button `[UGC]` |
| Loading (4.0) | Scope | 42 items in the last 30 days, from 2 sources: Intercom 30, CSV 12. Opening the items and their citations. | helper `[UGC]` counts |
| Loading (4.0) | Section | What they say | h2 |
| Loading (4.0) | Section | Evidence, 42 items | h2 `[DIV-1]` |
| Loading (4.0) | Evidence controls | Sort: most recent | sort-label |
| Loading (4.0) | Group heads | Intercom, 30 items / CSV, 12 items | h2 `[DIV-1]` |
| Error (4.0) | Breadcrumb / head | Synthesis › Onboarding is confusing (as on 4.0, no action button) | breadcrumb / h1 / meta `[UGC]` |
| Error (4.0) | Scope | 42 items in the last 30 days, from 2 sources: Intercom 30, CSV 12. The count comes from the ranked list and still holds. What did not load is the items behind it. | helper `[UGC]` counts |
| Error (4.0) | State | Could not load this theme | state-title |
| Error (4.0) | State | The evidence for this theme did not come back this time. Nothing is lost and no item was removed. Until it opens, treat the count above as unverified: the point of this screen is that you can check it. | state-body |
| Error (4.0) | State | Back to Synthesis | ghost-button |
| Error (4.0) | State | Try again | button `[DIV-4]` |

---

## 5 Evidence source - `evidence.html` (+ redacted)

Current edition, checked against the colour and grey pages on 2026-12-15 (Stage 12 Step 6).

The app chrome is section A.

| Screen | Zone | Line | Type |
|---|---|---|---|
| Evidence | Breadcrumb | Synthesis › Onboarding is confusing › Evidence | breadcrumb `[UGC]` |
| Evidence | Breadcrumb | Breadcrumb (aria-label of the trail, both screens) | nav |
| Evidence | Head | Feedback item | h1 `[DIV-1]` |
| Evidence | Head | The raw customer voice behind "Onboarding is confusing", in context. | subhead `[UGC]` |
| Evidence | Raw meta | 1 · Intercom · 2 days ago · Customer, mid-market | meta `[UGC]` |
| Evidence | Raw quote | "I signed up and just stared at an empty dashboard. No idea what to do first, or where my data was supposed to come from. I expected some kind of guided setup, but it was just a blank screen. I eventually found the Sources page on my own, but a first-time user should not have to hunt for that." | quote `[UGC]` |
| Evidence | Section | Provenance | h2 |
| Evidence | Source, drawn | Intercom / synced 2 hours ago | end of the thread `[DIV-2]` |
| Evidence | Provenance | Source Intercom connection / Author Not shown, PII scrubbed / Segment Mid-market / Supports theme Onboarding is confusing / Citation 1 | label / value `[DIV-2]` `[DIV-6]` |
| Evidence | Action | Back to theme | ghost-button |
| Evidence | Action | Copy quote | button |
| Evidence | Action, done | Quote copied | button label after the copy, then back to "Copy quote" |
| Evidence | Status | Quote copied with its citation | status region, read by a screen reader (added Stage 09 Step 5) |
| Redacted (5.1) | Breadcrumb | Synthesis › Onboarding is confusing › Evidence | breadcrumb `[UGC]` |
| Redacted (5.1) | Raw meta | Intercom · 9 days ago | meta |
| Redacted (5.1) | Head | This item cannot be shown / Citation 7 behind "Onboarding is confusing". | h1 / subhead `[UGC]` |
| Redacted (5.1) | Body | The raw quote was scrubbed beyond display to protect personal data, so it is not available. Rather than show a broken or fabricated quote, Sift flags it. The theme still stands on its other evidence. | state-body `[DIV-6]` |
| Redacted (5.1) | Section | Affected citation | h2 |
| Redacted (5.1) | Source, drawn | Intercom / received 9 days ago | end of the thread `[DIV-2]` |
| Redacted (5.1) | List | Theme Onboarding is confusing / Citation 7 unresolved / Reason PII scrubbed beyond display (GDPR) / Source Intercom connection | label / value `[DIV-2]` `[DIV-6]` |
| Redacted (5.1) | Action | Back to theme | button |

---

## 6 Decide and defend / Briefs - `briefs.html` (+ empty / build-brief / thin-warning / share-link / share-link-loading / shared-brief)

*Redesign, 2026-12-22: the rows of `shared-brief.html` follow the new screen. A count reads "42 items" on every screen.*

Current edition, checked against the colour and grey pages on 2026-12-15 (Stage 12 Step 6).

App chrome (bar, tabs, workspace footer) is section A. On the public Shared brief (6.4) the bar and the footer are section B. The rows below are the body of each screen. Theme names, brief titles, rationale text, customer quotes and counts such as n=42 are `[UGC]`: listed so each visible run is found, never rewritten.

| Screen | Zone | Line | Type |
|---|---|---|---|
| Briefs (6.0) | Head | Briefs | h1 |
| Briefs (6.0) | Head | Your themes, their evidence and your order, in a link anyone can open. | subhead |
| Briefs (6.0) | Head | Build brief | button |
| Briefs (6.0) | Scope | 2 briefs. Each keeps the evidence it was built from. | helper |
| Briefs (6.0) | Group heads | Shared · 1 / Drafts · 1 | h2 |
| Briefs (6.0) | Row | Q3 roadmap: what customers need most / Onboarding deep-dive | brief-title `[UGC]` |
| Briefs (6.0) | Row meta | 3 themes · 89 feedback items behind them · shared today by Alex Rivera · link is live | meta |
| Briefs (6.0) | Row meta | 1 theme · 42 feedback items behind it · started 1 week ago · no link yet, so nobody outside can see it | meta |
| Briefs (6.0) | Status | Shared / Draft | badge |
| Briefs (6.0) | Row action | Manage link, Open (shared) / Continue (draft) | ghost-button; Manage link opens 6.3 and its accessible name ends with the brief's title (the owner, 2026-12-30) |
| Briefs (6.0) | Row action | Manage link, Q3 roadmap: what customers need most | button (aria-label), the pattern Manage link, (brief title) |
| Empty (6.5) | Head | Briefs | h1 |
| Empty (6.5) | Head | Your themes, their evidence and your order, in a link anyone can open. | subhead |
| Empty (6.5) | Scope | 0 briefs. The top three themes hold 89 items to start from. | helper |
| Empty (6.5) | Lines | Onboarding 42 items / Slow export 28 items / Billing 19 items | short theme names and counts `[UGC]`; not on a phone, where the scope line says it |
| Empty (6.5) | Card | Your first brief / Pick the themes for your next roadmap conversation, put them in the order you would defend, and say why. Every quote stays attached. / Build your first brief | card-title / body / button |
| Empty (6.5) | Place | What your stakeholders open / One link, no login. They read your order and check it against the quotes instead of taking your word for it. | slot title / body |
| Build (6.1), Thin-warning (6.2), Share-link (6.3), Share-link loading | Phase strip | 1 Build / 2 Share / 3 What they see | step labels (current step marked; owner row here for all four screens) |
| Build (6.1), Thin-warning (6.2), Share-link (6.3), Share-link loading | Phase strip | Brief steps | nav (aria-label); on the generating state too, though its grey draws no strip (kept by the owner, Q-46, 2026-12-15) |
| Build (6.1), Thin-warning (6.2) | Head | Build a brief | h1 (visually hidden) |
| Build (6.1), Thin-warning (6.2) | Head | Brief title | field-label (visually hidden) |
| Build (6.1), Thin-warning (6.2) | Head | Q3 roadmap: what customers need most | title field value `[UGC]` |
| Build (6.1), Thin-warning (6.2) | Head | Draft | badge |
| Build (6.1), Thin-warning (6.2) | Head | Order the themes, say why, then generate a link your stakeholders can read without a login. | subhead |
| Build (6.1) | Notice, when a thin theme is in the brief | Dark mode requested has 4 items, so it is a lead and not a pattern. It keeps its label in the shared brief. / Wants Salesforce integration and Dark mode requested have 6 and 4 items, so they are leads and not patterns. They keep their labels in the shared brief. | notice, one theme / two themes; the first sentence is bold (the owner, 2026-12-31) |
| Thin-warning (6.2) | Notice | "Dark mode requested" is at position 2, above two themes with several times its evidence. Four mentions is a weak signal, not a confirmed pattern. Sift labels it and leaves it where you put it: the order is your call. In the shared brief it carries the same "low signal" label it has here, so the people reading it see what you saw. | notice |
| Build (6.1) | Toolbar | In this brief · 3 themes | h2 |
| Thin-warning (6.2) | Toolbar | In this brief · 4 themes | h2 |
| Build (6.1), Thin-warning (6.2) | Toolbar | Add themes | ghost-button |
| Build (6.1), Thin-warning (6.2) | Toolbar | Order = recommended priority | helper |
| Build (6.1), Thin-warning (6.2) | Theme rows | Onboarding is confusing / Slow export on large accounts / Confusing billing and invoices / Dark mode requested (6.2 only, rank 2) | theme-label `[UGC]` |
| Build (6.1), Thin-warning (6.2) | Theme meta | CSV, Intercom · latest feedback 2 days ago / Intercom · latest feedback 5 days ago / CSV · latest feedback 3 days ago / CSV only · latest feedback 12 days ago (6.2 only) | meta |
| Build (6.1), Thin-warning (6.2) | Theme rows | 42 items / 28 items / 19 items / 4 items (6.2 only; the "low signal" badge beside it is the canonical confidence indicator, owner 2.0) | confidence count `[UGC]` |
| Build (6.1), Thin-warning (6.2) | Theme rows | Remove Onboarding is confusing from this brief / Remove Slow export on large accounts from this brief / Remove Confusing billing and invoices from this brief / Remove Dark mode requested from this brief (6.2 only) | button (aria-label), one per row, the pattern Remove (theme name) from this brief |
| Build (6.1), Thin-warning (6.2) | Field | Why this order (your words, kept separate from the evidence) | field-label |
| Build (6.1) | Field | Onboarding blocks activation for every new account, so it leads. Export and billing are high volume but affect existing users, so they follow. | textarea `[UGC]` |
| Thin-warning (6.2) | Field | Onboarding blocks activation for every new account, so it leads. Dark mode has four mentions and I am ranking it second anyway, because it is the cheapest thing on this list to ship. Treat that one as a judgement call, not a finding. | textarea `[UGC]` |
| Build (6.1) | Action bar | 3 themes, 89 feedback items behind them | helper |
| Thin-warning (6.2) | Action bar | 4 themes, 93 feedback items behind them · 1 low signal | helper |
| Build (6.1), Thin-warning (6.2) | Action bar | Save draft / Preview / Generate share link | ghost-button / ghost-button / button |
| Share-link (6.3) | Dialog | The link is live | h1 |
| Share-link (6.3) | Dialog | Anyone with this link can read the brief without logging in. It carries customer feedback, scrubbed of personal details. Disable the link and it stops working for everyone. | body |
| Share-link (6.3) | Field | https://sift.app/b/7fq2-k9xa | value `[UGC]` |
| Share-link (6.3) | Field | Public brief link | field-label (aria-label of the link field) |
| Share-link (6.3) | Dialog | Copy | ghost-button |
| Share-link (6.3) | Dialog, done | Link copied | button label after the copy, and the status region, which since 2026-12-22 is the toast 8.4 (Stage 09 Step 5; the prototype has no script, so the colour page does not draw it) |
| Share-link (6.3) | Dialog | Created 2 minutes ago by Alex Rivera. Not opened yet. | meta |
| Share-link (6.3) | Action | Disable link / Done / See what they see | ghost-button / ghost-button / button |
| Share-link loading | Dialog | Generating share link | h1 |
| Share-link loading | Dialog | Publishing the brief and creating a public link. This takes a moment. | body |
| Shared brief (6.4) | Head | Evidence brief, no login required | eyebrow `[DIV-10]` |
| Shared brief (6.4) | Head | Q3 roadmap: what customers need most | h1 `[UGC]` |
| Shared brief (6.4) | Head | Three themes carry 89 of the 2,904 feedback items of the last 30 days. Onboarding leads by a wide margin: 42 items across both sources, and it is the only theme that blocks new accounts before they reach any other problem. | lede `[UGC]` |
| Shared brief (6.4) | Head meta | Prepared by Alex Rivera, Product / Published 4 August 2026 / Covers the 30 days to 4 August 2026 / Sources CSV, Intercom / Reading time 3 min | meta |
| Shared brief (6.4) | Section | Recommended priority | h2 `[DIV-12]` |
| Shared brief (6.4) | Priority list | Onboarding is confusing / Slow export on large accounts / Confusing billing and invoices, with 42 items / 28 items / 19 items | list `[UGC]` |
| Shared brief (6.4) | Rationale | Why this order, from Alex: Onboarding blocks activation for every new account, so it leads. Export and billing are high volume but affect existing users, so they follow. | label (interface) plus rationale `[UGC]` |
| Shared brief (6.4) | Section | Themes and evidence | h2 |
| Shared brief (6.4) | Theme blocks | 1 · Onboarding is confusing / 2 · Slow export on large accounts / 3 · Confusing billing and invoices | h3 `[UGC]` |
| Shared brief (6.4) | Theme blocks | New users cannot tell what to do first 1. The blank first-run screen comes up again and again, and several items describe giving up on setup 2. | summary with citation marks `[UGC]` |
| Shared brief (6.4) | Theme blocks | Exports time out or lag for accounts with large datasets, blocking reporting workflows 3. The complaint scales with workspace size 4. | summary with citation marks `[UGC]` |
| Shared brief (6.4) | Theme blocks | Invoices are hard to read 5 and the plan limits are unclear, which drives billing tickets 6. | summary with citation marks `[UGC]` |
| Shared brief (6.4) | Citation number | Citation 1 / Citation 2 / Citation 3 / Citation 4 / Citation 5 / Citation 6 | link label |
| Shared brief (6.4) | Citation number | 1 / 2 / 3 / 4 / 5 / 6 | mark in a summary and on its citation |
| Shared brief (6.4) | Theme, its citations | "I signed up and just stared at an empty dashboard. No idea what to do first, or where my data was supposed to come from." Intercom, 2 August, customer, mid-market. | citation `[UGC]` |
| Shared brief (6.4) | Theme, its citations | "My team gave up during setup because the first-run screen was blank with no guidance." Intercom, 26 July, customer, enterprise. | citation `[UGC]` |
| Shared brief (6.4) | Theme, its citations | "Exporting our account data takes minutes and sometimes just fails." Intercom, 30 July, customer, mid-market. | citation `[UGC]` |
| Shared brief (6.4) | Theme, its citations | "The bigger our workspace gets, the slower export becomes." Intercom, 27 July, customer, enterprise. | citation `[UGC]` |
| Shared brief (6.4) | Theme, its citations | "I could not tell what I was being charged for on the invoice." CSV import, 1 August, support ticket. | citation `[UGC]` |
| Shared brief (6.4) | Theme, its citations | "We reached a limit that nobody here knew our plan had." CSV import, 29 July, support ticket. | citation `[UGC]` |
| Shared brief (6.4) | Theme heads | low signal | the canonical badge of 2.0, in the priority list and in the theme, when a thin theme is in the brief (6.2, 2026-12-30) |
| Shared brief (6.4) | Section | Sources | h2 |
| Shared brief (6.4) | Sources | Intercom conversations / 2,910 / CSV import, support tickets and survey responses / 840 / Total in the workspace / 3,750 | table-label / count |
| Shared brief (6.4) | Method | How this was made: the 3,750 items above were clustered into themes and counted over the last 30 days, personal details were scrubbed before anything was stored, and any theme with thin evidence is labelled rather than dropped. Nothing in this brief was written by hand except the paragraph marked as Alex's. | meta; without that paragraph the last sentence ends at "by hand" (2026-12-31) |

---

## 7 Account / settings - `account.html` (+ plan / data / profile)

Current edition, checked against the colour and grey pages on 2026-12-15 (Stage 12 Step 6).

| Screen | Zone | Line | Type |
|---|---|---|---|
| Account | Head | Account | h1 |
| Account | Head | Your plan, your data controls, and your profile for the Northwind workspace. | subhead `[UGC]` |
| Account | Identity | Alex Rivera / alex@northwind.io · Northwind workspace | id `[UGC]` |
| Account | Card | Plan and limits / All 5 seats are taken. Add one before you invite anyone else. / Plan Growth / Sources 2 of 3 / Seats 5 of 5 / See plan and limits | card-title / body / values / ghost-button `[UGC]` |
| Account | Card | Data and privacy / Choose how personal details are handled. Export or delete your data. / PII scrub On / Stored in United States / Manage data | card-title / body / values / ghost-button `[DIV-6]` |
| Account | Card | Profile / Your name, email, and password. / Name Alex Rivera / Email alex@northwind.io / Edit profile | card-title / body / values / ghost-button `[UGC]` |
| Account | Identity | Log out | ghost-button, beside the identity |
| Plan (7.1), Data (7.2), Profile (7.3) | Account nav | Account sections (aria-label of the account navigation) | nav |
| Plan (7.1), Data (7.2), Profile (7.3) | Account nav | Account / Plan and limits / Data and privacy / Profile. No node numbers: the grey sets the prototype numbers 7.1, 7.2, 7.3 before the three names, the colour copies do not (the owner, Stage 12 Step 3; the number of a node is in the panel) | nav |
| Plan (7.1) | Head | Plan and limits | h1 |
| Plan (7.1) | Head | Your current plan and what the Northwind workspace uses of it. | subhead `[DIV-1]` `[UGC]` |
| Plan (7.1) | Section | Current plan / Growth | h2 / value |
| Plan (7.1) | Body | Full synthesis with evidence drill-down, up to 3 sources, team workspace, shareable briefs. 5 seats, billed annually. Renews 1 September 2026. | body `[DIV-2]` `[UGC]` |
| Plan (7.1) | Section | In use | h2 |
| Plan (7.1) | Limit labels | Feedback items / Sources / Seats / Evidence drill-down / Shareable briefs | table-label `[DIV-1]` `[DIV-2]` |
| Plan (7.1) | Limit values | 3,750, unlimited / 2 of 3 / 5 of 5 / Included / Included | value |
| Plan (7.1) | Section | Seats | h2 |
| Plan (7.1) | Meter label | All 5 seats are taken. Anyone you invite now needs a seat added first. | meta |
| Plan (7.1) | Action bar | Compare plans / Add seats | ghost-button / button |
| Plan (7.1) | Section | Free plan, for reference | h2 |
| Plan (7.1) | Body | Up to 250 feedback items a month, 1 source, theme names and counts only. Evidence drill-down, shareable briefs and a team workspace are paid. This workspace has been past the free limit since its first import. | body `[DIV-1]` `[DIV-2]` |
| Data (7.2) | Head | Data and privacy | h1 |
| Data (7.2) | Head | How Sift handles the feedback you import, and the controls you have over your data. | subhead |
| Data (7.2) | Section | Privacy | h2 |
| Data (7.2) | Row | Scrub PII by default / Names, email addresses and phone numbers in imported feedback are scrubbed on ingest. On by default for every source. | row-title / body (checkbox, on) `[DIV-6]` |
| Data (7.2) | Row | Data residency / Your workspace data is stored in the United States. EU data residency is available for European teams. | row-title / body |
| Data (7.2) | Section | Your data | h2 |
| Data (7.2) | Row | Export data / Download your feedback, themes, and briefs. Meets GDPR and CCPA access requests. / Export data | row-title / body / ghost-button |
| Data (7.2) | Row | Delete account / Permanently remove this workspace and all its data. You will be asked to confirm. / Delete account | row-title / body / danger-button, outlined; opens the dialog |
| Data (7.2) | Dialog | Delete this account? / The Northwind workspace goes for good, with its 3,750 feedback items, its themes and its briefs. Shared links stop working. / Keep account / Delete account | dialog-title / body / ghost-button / danger-button `[UGC]` (the name and the count) |
| Data (7.2) | Link | Read how Sift stores and protects your data on the Security and GDPR page. | link |
| Data (7.2) | Action bar | Save data settings | button |
| Profile (7.3) | Head | Profile | h1 |
| Profile (7.3) | Head | Your name, email, and password for the Northwind workspace. | subhead `[UGC]` |
| Profile (7.3) | Fields | Name / Email / Password | field-label |
| Profile (7.3) | Values | Alex Rivera / alex@northwind.io / (password) | value `[UGC]` |
| Profile (7.3) | Action | Save changes | button `[DIV-7]` |
| Profile (7.3) | Row | This session / Log out / You are logged in as alex@northwind.io. / Log out | h2 / row-title / body / ghost-button `[UGC]` |

---

## 8 System - `404.html`, `500.html`, `maintenance.html`

Current edition, checked against the grey pages on 2026-12-02 (Stage 12 Step 1).

| Screen | Zone | Line | Type |
|---|---|---|---|
| 404 (8.0) | State | Page not found | state-title |
| 404 (8.0) | State | The page you are looking for does not exist or has moved. Nothing in your workspace is lost. Head back to your synthesis, or start from home. | state-body |
| 404 (8.0) | State | Home / Go to Synthesis | ghost-button / button |
| 500 (8.1) | State | Could not load this page | state-title `[DIV-9]` |
| 500 (8.1) | State | A server error stopped this from loading. This is on our side, not yours, and your sources and data are safe. Try again in a moment, or contact us if it keeps happening. | state-body |
| 500 (8.1) | State | Contact support / Try again | ghost-button / button `[DIV-4]` |
| Maintenance (8.2) | State | Down for maintenance | state-title |
| Maintenance (8.2) | State | Sift is briefly offline for planned maintenance. Your workspace and data are safe, and there is nothing to do on your end. Check back in a few minutes. | state-body |
| Maintenance (8.2) | State | Try again | ghost-button `[DIV-4]` |
| Cookie consent (8.3) | Banner | Cookies on Sift | h2 |
| Cookie consent (8.3) | Banner | Strictly necessary cookies sign you in and keep your session. With your consent, analytics cookies also show us how Sift is used. | body |
| Cookie consent (8.3) | Banner | Accept all / Reject all / Choose cookies | ghost-button, all three: no filled button here (usage rule R1) |
| Cookie consent (8.3) | Banner, settings | Privacy policy | link, to `#cookies` of 9.0 |
| Cookie consent (8.3) | Settings | Cookie settings | h2 |
| Cookie consent (8.3) | Settings | Strictly necessary cookies are always on. Analytics stays off until you turn it on. You can change this at any time from Cookie settings in the footer. | body |
| Cookie consent (8.3) | Settings | Strictly necessary / Sign you in and keep your session. / Always on | row title / row body / row state |
| Cookie consent (8.3) | Settings | Analytics / Usage data that shows us how Sift is used. | row title / row body, a checkbox, off |
| Cookie consent (8.3) | Settings | Reject all / Save choices | ghost-button, both |
| Toast (8.4) | Source connected | Source connected. Synthesis is updating. | toast |
| Toast (8.4) | Link copied | Link copied | toast; the same line as §6 Share-link (6.3), Dialog, done |
| Toast (8.4) | Close | Close | aria-label |

The 8.3 rows were written on 2026-12-22 from the text of 9.0 (H13-17, H13-18). The full site footer carries "Cookie settings" too.

---

## 9 Content / legal - `privacy.html`, `terms.html`, `security.html`

Current edition, checked against the grey pages on 2026-12-02 (Stage 12 Step 1).

These are long-form legal prose. Inventoried at the heading and intro level; the body paragraphs
are legal content, tuned with counsel, not microcopy the Voice stage rewrites. Voice governs the
headings, the crumb, the intro line, and the related links.

| Screen | Zone | Line | Type |
|---|---|---|---|
| Privacy (9.0), Terms (9.1), Security (9.2) | Crumb | Breadcrumb (aria-label of the breadcrumb navigation) | nav |
| Privacy (9.0) | Crumb | Home › Privacy Policy | breadcrumb |
| Terms (9.1) | Crumb | Home › Terms of Service | breadcrumb |
| Security (9.2) | Crumb | Home › Security and GDPR | breadcrumb |

The crumb lost its middle step "Legal" at Stage 12 Step 2 (no Legal node exists; `ia/docs/pages/legal.md`, item 2); the grey 9.x pages still draw it and stay frozen.
| Privacy (9.0) | Head | Privacy Policy / Last updated 19 July 2026 | h1 / meta |
| Privacy (9.0) | Intro | This policy explains what data Sift handles when you turn scattered customer feedback into product decisions, how we protect it, and the rights you have over it. Handling feedback responsibly is core to the product, not an afterthought. See our cookies note below and the Security and GDPR page for how the data is stored. | intro |
| Privacy (9.0), Terms (9.1), Security (9.2) | TOC | On this page (aria-label of the contents navigation, and its visible title) | nav / eyebrow |
| Privacy (9.0) | TOC | Data we handle / PII scrubbing / Cookies / Your rights / Contact | link |
| Privacy (9.0) | h2 | Data we handle / PII scrubbing / Cookies / Your rights (GDPR and CCPA) / Contact | h2 `[DIV-6]` |
| Privacy (9.0), Terms (9.1), Security (9.2) | Related | More: | label |
| Privacy (9.0) | Related | Terms of Service / Security and GDPR / Home | link |
| Terms (9.1) | Head | Terms of Service / Last updated 19 July 2026 | h1 / meta |
| Terms (9.1) | Intro | These terms govern your use of Sift. By creating an account or using the product, you agree to them. Please read them alongside our Privacy Policy and Security and GDPR page. | intro |
| Terms (9.1) | TOC | The agreement / Acceptable use / Liability / Changes / Contact | link |
| Terms (9.1) | h2 | The agreement / Acceptable use / Liability / Changes / Contact | h2 |
| Terms (9.1) | Related | Privacy Policy / Security and GDPR / Home | link |
| Security (9.2) | Head | Security and GDPR / Last updated 19 July 2026 | h1 / meta |
| Security (9.2) | Intro | How Sift protects your data, where it can be stored, and how to put an agreement in place. Security is a day-one requirement here, because the whole product rests on a trusted link from raw feedback to a decision. For the broader data practices, see the Privacy Policy. | intro |
| Security (9.2) | TOC | Security posture / SOC 2 / Data residency / Request a DPA / Contact | link |
| Security (9.2) | h2 | Security posture / SOC 2 (planned) / Data residency (EU option) / Request a DPA / Contact | h2 |
| Security (9.2) | Body | Formal certification is planned, and we publish the report status here as it progresses. | body (year [?], owner fact open, B-32; the colour 9.2 carries this edition, the grey keeps the old one) |
| Security (9.2) | Related | Privacy Policy / Terms of Service / Data and privacy / Home | link |

---

## Divergences (history: the twelve found at Step 1, all closed)

Where the separate screens of July 2026 said the same thing differently. Nothing here is open: `voice.md` (Dictionary and
Microcopy rules) gives each its one form, and the rows above carry it. The number is the handle of `[DIV-n]`.

- **DIV-1. The unit of feedback has four names.** "feedback item" (Evidence h1, Home pricing,
  Shared brief), "signal item" / "signal" (Account plan, Sort: signal rank, appfoot, "signal
  volume"), plain "item" (Sources, CSV import, Build, Evidence count), and "feedback"
  (Synthesis subhead, "bring your feedback in"). Same object, one canonical noun needed.
- **DIV-2. The connectable thing has three names.** "source" (Sources, Connect a source, "every
  source"), "integration" (plan and pricing: "1 integration source", "3 integrations"), and
  "connection" (Manage, "Live connection", "removes the connection"). One canonical term needed,
  with a rule for the customer-facing plan copy.
- **DIV-3. Bring-data-in CTA:** "Connect a source" (Synthesis empty, Sources empty, Connect head,
  Home step) versus "Add source" (Sources toolbar). Same action, two labels.
- **DIV-4. Retry action:** "Retry" (Synthesis error, Theme error), "Try again" (500,
  Maintenance), "Retry sync" (Sources sync-error), "Retry authorization" (Intercom). One base
  verb, qualified by object where needed.
- **DIV-5. Create-a-brief action:** "Build brief" (Synthesis), "New brief" (Briefs list), "Build
  first brief" (Briefs empty), "Add to brief" (Theme), "Build evidence brief" (Build h1), "Label
  and generate link" (thin-warning). Related actions that need a consistent verb and object.
- **DIV-6. The PII action has three verbs:** "scrub" (most places), "redact" (Connect notice,
  Data and privacy, Evidence author), "strip" (Home trust strip). Plus mixed phrasing "PII
  scrubbed" / "PII is scrubbed" / "scrubs PII" / "PII scrub: On". One verb, one canonical phrase.
- **DIV-7. Auth verbs.** Log in: "Log in" (label) is consistent, but the body says "sign you in"
  / "Sign out". Sign up: the h1 is "Create your account", the button is "Create workspace", the
  switch link is "Sign up", the marketing CTA is "Start free". One canonical pair (log in / sign
  up) and a rule for the workspace-creation button.
- **DIV-8. Pre-login value tagline changes per screen:** "Feedback synthesis for product teams"
  (Auth), "Turn customer feedback into decisions you can defend" (Home), "Customer feedback,
  synthesized" (500, Maintenance, and the footer "customer feedback synthesis"). One product
  one-liner needed.
- **DIV-9. AI cliche on 500:** "Something went wrong" is the exact stock phrase the Voice stage
  removes. The body below it is already honest and specific; the title should match.
- **DIV-10. "brief" vs "evidence brief":** the list and nav say "brief" / "Briefs" / "New brief";
  the build screen and the public artifact say "evidence brief" / "Shared evidence brief". Decide
  the canonical noun and where the fuller form is used.
- **DIV-11. Two headings for "no sources":** "No sources connected yet" (Synthesis empty) and "No
  sources connected" (Sources empty). Near-duplicate; align or deliberately differentiate.
- **DIV-12. Priority named two ways:** the Synthesis action is "Set priority" (a verb-action),
  the brief calls it "Recommended priority" (a noun-label). Decide the term and whether the
  Synthesis button keeps the "Set priority" action name. *Closed 2026-12-22 (H13-6): the button left 2.0,
  so "Recommended priority" is the one name left on screen.*

## User content and synthesis output (do not rewrite) `[UGC]`

Voice governs the interface around these, never the text inside them:

- **Verbatim customer quotes** on Theme, Evidence, and Shared brief (the trust chain rests on
  them being real and unedited).
- **Theme names** (Onboarding is confusing, Slow export on large accounts, ...) and their summary
  sentences: synthesis output, shown as produced.
- **Brief titles** (Q3 roadmap: what customers need most; Onboarding deep-dive): user-named.
- **Rationale** textarea content on Build brief: user-authored.
- **Profile and identity values** (Alex Rivera, alex@northwind.io, Northwind workspace) and the
  sample share URL: user data.
- **A user's own CSV schema** (feedback-export.csv, and the column names customer_message,
  created_at, channel, email, priority): the customer's data, not our labels. The Sift-field
  option names in the mapping dropdown ARE ours and are in scope.

---

## Sample data (2026-12-29)

4.0, 4.1, 5.0 and 3.6 are drawn once and show the theme, the quote or the source that was pressed. The words that change
are user content (`[UGC]`) and live in `design/_sample.js`: names, quotes, claims, reasons, dates and counts. They are an example,
not product text. The lines around them are the rows above. The interface lines of 3.6 for a file are these:

| Screen | Zone | Line | Type |
|---|---|---|---|
| Manage (3.6), CSV | Head | Manage CSV import / Batch import, imported 2 days ago. PII is scrubbed by default. | h1 / subhead |
| Manage (3.6), CSV | Card | Re-import / Bring in a newer file. Existing items are de-duplicated and PII is scrubbed on the way in. / Import a file | card title / body / ghost-button |
| Manage (3.6), CSV | Card | Remove / Removing takes the import off the list of sources. Imported feedback and existing citations stay. / Remove CSV import | card title / body / ghost-button, danger |
| Manage (3.6), CSV | Dialog | Remove CSV import? / It leaves the list of sources. The 840 items already in Sift stay, and so do the citations. / Cancel / Remove | h2 / body / ghost-button / danger button |

One interface line of 5.0 shows only with other sample items:

| Screen | Zone | Line | Type |
|---|---|---|---|
| Evidence | Provenance | Segment Not given | label / value, when the item names no segment |

## Rewrite log (was / now)

Every line changed while rewriting screens to `voice.md`, accumulated across Steps 6 and 7. This is
the "was / now" record the stage requires. A screen may also carry lines that were already on voice
and were kept as is; those are not logged here, only the changes are.

### Step 6 - etalon: 2.0 Synthesis (base, empty, loading, error)

| Screen | Zone | Was | Now | Rule |
|---|---|---|---|---|
| 2.0 Synthesis | Theme card meta (x6) | latest signal 2 days ago | latest feedback 2 days ago | DIV-1. "signal" is reserved for "low signal" and "signal rank"; recency uses the feedback vocabulary. |
| 2.1 Synthesis empty | State title | No sources connected yet | Nothing to synthesize yet | DIV-11. Fits the Synthesis screen and separates it from the Sources-empty title "No sources connected". |
| 2.3 Synthesis error | Recovery button | Retry | Try again | DIV-4. One recovery label across the product. |

Kept as already on voice (the etalon was written to the grey contract with a level voice): the
subhead "Open a theme to see its evidence.";
the filter chips ("Source: all", "Last 30 days", "Confidence: all", "Sort: signal rank"); the
action bar ("Set priority", "Build brief"); the empty-state body and CTA "Connect a source"; the
whole loading line "Synthesizing your feedback. Ingesting, scrubbing PII, and clustering into
themes."; and the error body "We could not build the picture this time. Your sources are still
connected, so nothing is lost."

Deferred to Step 7 (global chrome, changes every screen so it rolls out with the fanout): the app
footer "Sift workspace · signal from CSV and Intercom, PII scrubbed by default" (DIV-1, "signal" to
"feedback").

### Step 7 - rollout to the remaining screens

Rolled out by eight subagents, one per screen cluster, each writing to `voice.md`, then reconciled
by a grep sweep for cross-screen consistency. Global chrome and a few volume-sense "signal" lines
the cluster agents did not own were fixed in the reconcile.

| Screen | Zone | Was | Now | Rule |
|---|---|---|---|---|
| 0.0 Home | trust strip | Names and email addresses are stripped from feedback | ... are scrubbed from feedback | DIV-6 |
| 0.0 Home | pricing Free | 1 integration source | 1 source | DIV-2 |
| 0.0 Home | pricing Starter | 3 integrations, 1 to 3 seats | 3 sources, 1 to 3 seats | DIV-2 |
| 0.0 Home | pricing Growth | All integrations, 5 to 15 seats | All sources, 5 to 15 seats | DIV-2 |
| 0.0 Home | pricing subhead | a monthly signal limit | a monthly feedback limit | DIV-1 |
| 0.0 Home | pricing Starter feature | Unlimited signal volume | Unlimited feedback volume | DIV-1 |
| 0.0 Home | footer legal | signal from CSV and Intercom | feedback from CSV and Intercom | DIV-1 |
| 1.0 Auth (x3) | public-bar tagline | Feedback synthesis for product teams | Turn customer feedback into decisions you can defend. | DIV-8 |
| 1.0 Auth signup | h1 | Create your account | Create your workspace | DIV-7 |
| 3.0 Sources | toolbar button | Add source | Connect a source | DIV-3 |
| 3.1 Connect | PII notice | ... are redacted before synthesis | ... are scrubbed before synthesis | DIV-6 |
| 3.3 Intercom | authorize button | Retry authorization | Try again | DIV-4 |
| 3.5 Sync error | notice | only new signal is paused | only new feedback is paused | DIV-1 |
| 3.5 Sync error | button | Retry sync | Try again | DIV-4 |
| 3.6 Manage | disconnect warning | but no new signal comes in | but no new feedback comes in | DIV-1 |
| 4.0 Theme (base, low-signal, loading) | header meta | latest signal | latest feedback | DIV-1 |
| 4.0 Theme error | button | Retry | Try again | DIV-4 |
| 5.0 Evidence | provenance author | Author: redacted | Author: not shown | DIV-6 |
| 6.0 Briefs | button | New brief | Build brief | DIV-5 |
| 6.5 Briefs empty | CTA | Build first brief | Build your first brief | DIV-5 |
| 6.1 Build brief (base, thin) | h1 | Build evidence brief | Build a brief | DIV-5, DIV-10 |
| 6.1 Build brief (base, thin) | theme meta | latest signal | latest feedback | DIV-1 |
| 7.0 Account | profile card | Sign out of this workspace | Log out of this workspace | DIV-7 |
| 7.1 Plan | subhead | this month's signal usage | this month's feedback usage | DIV-1 |
| 7.1 Plan | plan body | one integration source ... 5,000 signal items | one source ... 5,000 feedback items | DIV-2, DIV-1 |
| 7.1 Plan | section heading | Signal volume this month | Feedback this month | DIV-1 |
| 7.2 Data and privacy | scrub row | are redacted on ingest | are scrubbed on ingest | DIV-6 |
| 7.3 Profile | button | Sign out | Log out | DIV-7 |
| 8.1 500 | public-bar | Customer feedback, synthesized | Customer feedback synthesis. | DIV-8 |
| 8.1 500 | state title | Something went wrong | Could not load this page | DIV-9 |
| 8.2 Maintenance | public-bar | Customer feedback, synthesized | Customer feedback synthesis. | DIV-8 |
| 8.2 Maintenance | notice | ... on your end, just retry later | ... on your end, check back shortly | Forbidden: minimizer "just" |
| 9.0 Privacy | data-we-handle | This is the raw signal Sift clusters | This is the raw feedback Sift clusters | DIV-1 |
| 9.1 Terms | agreement | the Free plan carries a monthly signal limit | ... a monthly feedback limit | DIV-1 |
| Global chrome (`_nav.js`) | app footer | signal from CSV and Intercom | feedback from CSV and Intercom | DIV-1 |

Kept intentionally:
- "Wants Salesforce integration" (theme name) and the quote "Any plan for a Salesforce
  integration?": user content, the customer's own word for a feature, not our source-type term.
- "just" inside customer quotes on Theme, Evidence, and Shared brief: verbatim, untouched.
- Allowed "signal" uses: "low signal", "signal rank", "weak signal", "strong signal", "most
  signal", "scattered signal" (brand or evidence-strength senses, per the Dictionary).
- The one "Build evidence brief" left is in a source comment (the IA node name 6.1), not visible
  copy.

### Consistency after reconcile (verified by grep)

Zero residual: integration (our sense), redacted, stripped, "Add source", "latest signal",
"Sign out", "Create your account", "Something went wrong", "successfully", the old taglines, and
signal-as-volume. Action labels uniform: "Try again" on all six recover surfaces (no "Retry"),
"Connect a source" everywhere (no "Add source"), "Log out" (no "Sign out"). No em dash anywhere.

### Step 8 - audit fixes

The audit found five items; two were fixed, three accepted with rationale.

| Screen | Zone | Was | Now | Rule |
|---|---|---|---|---|
| 8.2 Maintenance | body | We expect to be back shortly, please check again in a few minutes. | We expect to be back shortly. Check back in a few minutes. | Forbidden: filler "please". |
| 0.0 Home | trust-strip subhead | so the same signal shows up here and in the footer | so the same commitments appear here and in the footer | DIV-1: "signal" used loosely; clarity. |

Accepted (not defects): "Done" on the share-link success dialog and "Continue" on the share-link
loading dialog (idiomatic finish and transit affordances); "Please read them alongside ..." in the
Terms intro (legal register, a genuine ask).

---

## Stage 04 reopened: screens rebuilt on the block bank (August 2026)

The Voice stage closed on the wireframes as they stood in July. Stage 04 was then reopened, because
the composition of the screens had no origin: the node template said "content blocks: 1, 2, 3" and
named no source, so every screen was the median list page. `ia/docs/blocks.md` was built to fix that,
and the screens were rebuilt from it. New blocks mean new lines, and this section is their record.

**The rule holds in both directions.** These lines were written to `voice.md`, not merely added: no
"Something went wrong", no "successfully", no exclamation marks, no "just" or "simply" outside a
customer quote, no filler "please", every state names the next move, and the claim is earned rather
than asserted. What follows is what changed and why. The rows of the sections above are the
current edition; this section is the delta, the same way Steps 6 to 8 recorded theirs.

### Lines that changed meaning

| Screen | Zone | Was | Now | Rule |
|---|---|---|---|---|
| 2.1 Synthesis empty | State body | Connect a source to see your first synthesis. Sift clusters your feedback into ranked themes, each with the evidence behind it. Your data is PII scrubbed by default. | Connect a source to see your first synthesis. Sift reads your feedback, removes personal details, then clusters what is left into ranked themes. Every theme keeps the items behind it, so you can open any conclusion and read the words it came from. | Earn the claim. "Each with the evidence behind it" asserts traceability; the new line says what the reader can do with it. |
| 2.3 Synthesis error | State body | ... Your sources are still connected, so nothing is lost. Try again, or check your sources. | ... Your sources are still connected and no feedback was lost, so a new run starts from the same 3,750 items. | Names what is still true with a number instead of the reassurance "nothing is lost". The two exits are buttons, so the body no longer narrates them. |
| 3.4 Sources empty | State body | Connect a source to bring your feedback in. Sift normalizes it, scrubs PII by default, then clusters it into ranked themes with the evidence behind each one. | Bring your feedback in and Sift normalizes it, scrubs personal details by default, then clusters it into ranked themes with the evidence behind each one. Pick a source below. You can add the second one later, and the themes recount when you do. | The CTA left the block and became the source cards on the same screen, so the body points at them and answers the question that stops people picking: whether the first choice is final. |
| 3.5 Sync error | h1 | Intercom sync failed | Sources | One source failing is not the screen failing. The old h1 has become the opening of the notice, where it describes the row it is about. |
| 3.5 Sync error | Notice | Affected themes: 3 themes cite Intercom evidence ... only new feedback is paused until the sync recovers. | Intercom sync failed. 3 themes cite Intercom evidence, including "Onboarding is confusing" and "Slow export on large accounts". Those citations still open, because the items already ingested are stored in Sift. What is paused is new feedback arriving. | Says WHY the citations still resolve. A promise with its reason attached is checkable; without it the reader has to trust us. |
| 4.1 Low-signal | Notice | Thin evidence. Six mentions is a weak signal, not a confirmed pattern. Treat it as a lead to watch, not a decision. The items are still fully open below. | Thin evidence. Six mentions is a weak signal, not a confirmed pattern, so treat this as a lead to watch rather than a decision. All six arrived through Intercom, which means this is one channel's view of the problem. What would change it is more of the same over time, and the count above is the thing to watch. Every item is open below, exactly as on a strong theme. | blocks.md Type 5, States: the caution now also says what would make the theme trustworthy. The channel sentence is provenance, not a diversity metric: source diversity stays out of MVP confidence (D2). |
| 4.0 Theme error | State body | The evidence for this theme did not come back this time. Nothing is lost. Try again, or go back to the ranked themes. | The evidence for this theme did not come back this time. Nothing is lost and no item was removed. Until it opens, treat the count above as unverified: the point of this screen is that you can check it. | The count stays on screen in this state, so the copy has to say what it is worth. Design principle 5. |
| 6.0 Briefs | Head subhead | Saved briefs package your themes, evidence, and a recommended priority into a link ... | A brief packages themes, their evidence, and your recommended order into a link a stakeholder can read and challenge without a Sift seat. | "Your recommended order" matches what the composer actually does: the order IS the recommendation. |
| 6.0 Briefs | Row actions | View / Edit (two ghost buttons per row) | Open (shared) / Continue (draft), one per row | blocks.md Type 3 row 8: one way in per row. What that way is depends on the status. |
| 6.5 Briefs empty | State body | A brief packages your top themes ... Build one before your next roadmap session. | Pick the themes that should drive the next roadmap conversation, put them in the order you would defend, and say why. Sift keeps every quote attached, so the people reading it can check the claim instead of taking your word for it. | Describes the act, not the artifact. "Build one before your next roadmap session" told the reader when to work. |
| 6.5 Briefs empty | Button | Build first brief | Build your first brief | Grammar; the July log had already moved the product to full sentences elsewhere. |
| 6.2 Thin warning | Notice | One selected theme is low signal. Label it, do not hide it. A stakeholder should see it is a weak signal, not a confirmed pattern. You can still include it. | "Dark mode requested" is at position 2, above two themes with several times its evidence. Four mentions is a weak signal, not a confirmed pattern. Sift labels it and leaves it where you put it: the order is your call. In the shared brief it carries the same "low signal" label it has here, so the people reading it see what you saw. | The old line addressed the wrong event. Including a thin theme is not worth an interruption; RANKING it above stronger ones is, because that is the claim the PM will defend. Also names the consequence in the shared artifact. |
| 6.2 Thin warning | Action helper | 3 themes selected · 1 low signal / Review selection / Label and generate link | 4 themes, 93 feedback items behind them · 1 low signal / Save draft / Preview / Generate share link | The state is now 6.1 plus a notice rather than a different screen, so it carries 6.1's bar. "Label and generate link" also promised a labelling step that does not exist: the label is already on the row. |

### Lines with no predecessor (new blocks)

| Screen | Zone | Line | Type |
|---|---|---|---|
| 2.1 Synthesis empty | Scope | 0 themes from 0 feedback items, across 0 sources. Nothing has come in yet, so there is nothing to count. | helper |
| 2.1 Synthesis empty | Steps | Connect a source / Scrub and cluster / Ranked themes with evidence | step |
| 2.2 Synthesis loading | Scope | Reading 3,750 feedback items from 2 sources. Themes and their counts appear when clustering finishes. You can leave this screen, the work carries on. | helper |
| 2.2 Synthesis loading | Steps | Ingested, 3,750 items / Scrubbing and clustering / Ranking by signal | step |
| 2.3 Synthesis error | Scope | The last complete synthesis is from 2 hours ago, over 12 themes and 3,750 feedback items. It is still readable: open the version from 2 hours ago. | helper / link |
| 3.4 Sources empty | Scope | 0 sources connected, 0 items in. Synthesis counts from this corpus, so it has nothing to show until one source is here. | helper |
| 3.4 Sources empty | Group heads | Connected · 0 / Available to connect | h2 |
| 3.4 Sources empty | Card body | ... Nothing to authorize, so this is the quickest way to see your own data in the product. | body |
| 3.5 Sync error | Scope | 2 sources connected, 3,750 items in. Intercom was last reached 2 days ago, so nothing new has been added since then and today's ranking is counted from the same corpus as two days ago. | helper |
| 3.5 Sync error | Row status | Sync failed | badge |
| 3.5 Sync error | Row alert | Sift could not reach Intercom on the last sync. The source may be unavailable, or the connection may need reauthorizing. | body |
| 4.1 Low-signal | Scope | 6 items from 1 source: Intercom 6, CSV 0. First seen 5 weeks ago, latest 9 days ago. | helper |
| 4.1 Low-signal | Summary | Six accounts ask to push themes into Salesforce so their CS and RevOps teams can see them without a Sift seat [Intercom +4]. Two of the six name it as the reason a wider rollout is on hold [Intercom +2]. | body `[UGC]` synthesis output |
| 4.1 Low-signal | Reason | Why these items are one theme: all six name Salesforce specifically and ask for the same direction of travel, out of Sift and into their CRM. Requests to import Salesforce records into Sift were left out ... | body |
| 4.1 Low-signal | Group heads | Intercom · 6 items / CSV · 0 items | h2 |
| 4.1 Low-signal | List note | No CSV item mentions Salesforce. The group is shown so the gap is visible rather than assumed. | helper |
| 4.1 Low-signal | List note | All 6 items are on this screen. There is nothing further to load. | helper |
| 4.0 Theme loading | Scope | 42 items from 2 sources: Intercom 30, CSV 12. Opening the items and their citations. | helper |
| 4.0 Theme error | Scope | 42 items from 2 sources: Intercom 30, CSV 12. The count comes from the ranked list and still holds. What did not load is the items behind it. | helper |
| 6.0 Briefs | Scope | 2 briefs. Each keeps the evidence it was built from. | helper |
| 6.0 Briefs | Group heads | Shared · 1 / Drafts · 1 | h2 |
| 6.0 Briefs | Row meta | 3 themes · 89 feedback items behind them · shared 2 days ago by Alex Rivera · link is live | meta |
| 6.0 Briefs | Row meta | 1 theme · 42 feedback items behind it · started 1 week ago · no link yet, so nobody outside can see it | meta |
| 6.5 Briefs empty | Scope | 0 briefs. The top three themes hold 89 items to start from. | helper |
| 6.5 Briefs empty | Group head | Your briefs · 0 | h2 |

### Canonical data corrected while rebuilding

Two contradictions between screens were found by reading a screen against its own numbers. Both are
data, not voice, but they are recorded here because the strings carry them.

- **T5 "Wants Salesforce integration" said "Intercom only" on 2.0 and listed a CSV item on 4.1.**
  Six of six are Intercom. Single-channel concentration is what makes the theme thin, so the item was
  wrong, not the card. Item 3 is now Intercom, Customer, SMB.
- **The brief title differed between the composer and the document it produces:** "Q3 planning ..."
  on 6.1 and 6.0, "Q3 roadmap ..." on 6.4. One artifact cannot have two names along one chain. All
  four screens now carry the recorded title, "Q3 roadmap: what customers need most".

### The free-plan limit (closed)

The monthly limit stood as `[?]` on 7.1, because the repo held four values (250, 500, 5,000, and a demo corpus of 3,750).
The owner closed it in August 2026: 250 items a month. See "Two owner decisions" below.

### Strings the inventory was missing (found by the Codex pass, Step 9)

The rewrite log above recorded the lines that CHANGED. These are lines that were added to a screen
during the rebuild and never entered the inventory at all, which is the same defect seen from the
other side: a string with no owner. They are recorded here, and each was checked against `voice.md`
rather than merely transcribed.

| Screen | Zone | Line | Type |
|---|---|---|---|
| 2.0 Synthesis | Toolbar | Clear filters | ghost-button |
| 2.0 Synthesis | List foot | Load 6 more themes | button |
| 4.0 Theme | Evidence controls | Group by source | chip |
| 4.0 Theme | List foot | Load 36 more items | button |
| 3.2 CSV | Drop zone | Choose a different file | ghost-button |
| 6.3 Share-link | Dialog | Disable link | ghost-button |
| 7.1 Plan | Action bar | Compare plans | ghost-button |
| 7.1 Plan | Action bar | Upgrade to unlock evidence | button |

Two of them are worth a note rather than a row. **"Load 6 more themes" and "Load 36 more items"**
carry the remainder rather than reading "Load more": the count is the point, because a list that hides
its remainder cannot be checked against its own denominator. **"Upgrade to unlock evidence"** names
the feature the reader was trying to reach instead of the transaction, which is what `aarrr.md` asks
for in as many words: surface the thing the user wanted, not a generic wall.

### Two owner decisions, and what they did to the strings (August 2026)

Both were recorded as open in `ia/docs/blocks.md` and both were answered by the owner. They are here
because each one retired or rewrote product copy.

**The free plan is 250 feedback items a month.** `research/docs/strategy.md` is the only source that
sets a value with a reason attached, so it wins: the 500 in the pricing block on 0.0 was a stale v1
number, and the 5,000 that 7.1 used to show was invented at the wireframe stage. The number was the
smaller half of the finding. The canonical Northwind workspace has two sources, evidence drill-down
and a public shared brief, all of which `strategy.md` puts behind the paywall, so it was never a free
workspace; 7.1 had to invent a limit because it had put the scenario on the wrong plan.

| Screen | Zone | Was | Now | Rule |
|---|---|---|---|---|
| 0.0 Home | Pricing, free tier | Up to 500 feedback items per month | Up to 250 feedback items per month | The value with a reason attached wins. |
| 7.1 Plan | Plan name | Free | Growth | The workspace uses three paid capabilities. A screen cannot demonstrate them on a plan that excludes them. |
| 7.1 Plan | Limits | 3,750 of [?] · 2 of 1 sources · Evidence drill-down: paid plans only | 3,750, unlimited · 2 of 3 sources · 5 of 5 seats · Evidence drill-down: included | The metered dimension on a paid plan is seats, not volume. "2 of 1" was the wrong plan showing through. |
| 7.1 Plan | Action | Upgrade to unlock evidence | Add seats | Type 8 block 4 asks for the upgrade to sit beside the thing that is limited. On this plan that is the seat count. |
| 7.1 Plan | Notice | The monthly item limit is [?] and is not resolved ... | Up to 250 feedback items a month, 1 source, theme names and counts only ... This workspace has been past the free limit since its first import. | The free plan stays on screen as the reference the conversion surface needs, stated as fact rather than as an open question. |

**3.1 Connect chooser is folded into 3.0.** The chooser showed the three options 3.0 already shows and
stood between the user and the source on the activation path. Its strings are retired: the head
"Connect a source", the subhead "Pick where your feedback lives ...", the three source cards, the PII
notice and "Back to sources" no longer appear anywhere, because the available-sources group on 3.0
carries its own copy. Its rows are gone from section 3; the rewrite log keeps the line it changed. Two lines moved rather than died: "Back to chooser" on 3.2 and 3.3 became **"Back to
sources"**, since there is no chooser to go back to.

# Microcopy inventory - Sift (Voice, Step 1; rows kept current from Stage 12)

This file owns every interface string of the product. The per-screen section row (A, B, 0 to 9) is
the current edition of a string, and the screens read it from here. A string that shows on several
screens lives once: in section A (app chrome), in section B (pre-login shell), or in the row of its
owner screen, with the other screens named in that row's Screen cell. The logs further down ("Rewrite
log (was / now)", "Stage 04 reopened", "Lines that changed meaning", "Lines with no predecessor",
"Canonical data corrected", "Strings the inventory was missing", "Two owner decisions") are history,
a record of what changed and why. They are not a source: when a log and a row disagree, the row wins.

Sections that carry the line "Current edition, checked against the grey pages on 2026-12-02 (Stage 12
Step 1)." were compared with the grey pages in `wireframes/` on that date and now hold the current
edition. Sections without that line are still the July snapshot, one row per string as it stood at
Voice Step 1, and are brought up to date when the rollout reaches their screens.

Scope: product interface text only. The prototype chrome (top bar, left page rail, roadmap
sidebar) is process scaffolding, not product UI, so it is excluded. The product language is
English (US and EU market), so the inventory is in English, the language of the strings. Long legal
prose is not microcopy: only the headings, the last-updated line, the contents list, the crumb, the
footer and the links of the legal pages are listed here.

The same thing named differently across screens is marked inline and listed in "Divergences" at the
end.

## Legend

- **Line type:** brand, nav, tab, h1, subhead, h2 (section head), button, ghost-button, link,
  field-label, placeholder, helper, state-title, state-body, notice, breadcrumb, meta, footer,
  eyebrow, table-label, option, field-error.
- **`[DIV-n]`** marks a line that is part of divergence n (see the Divergences section).
- **`[UGC]`** marks user content or synthesis output (customer quotes, theme names, brief titles,
  rationale, profile values, a user's own CSV schema). We do not rewrite these. Voice governs the
  interface around them, not the content inside them.

---

## A. Global chrome (rendered once from `_nav.js`, on every app screen)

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

## B. Pre-login shell text (the light Sift bar and footer on public screens)

Current edition, checked against the grey pages on 2026-12-02 (Stage 12 Step 1).

These are not one shared string; each public screen sets its own tagline and footer. That is the
problem: the value line and the product one-liner change from screen to screen. `[DIV-8]`

| Screen | Zone | Line | Type |
|---|---|---|---|
| Auth (log in / sign up / reset), 500, Maintenance, Privacy, Terms, Security | Public bar | SIFT | brand |
| Auth (log in / sign up / reset) | Public bar | Turn customer feedback into decisions you can defend. | subhead `[DIV-8]` |
| Home | Public bar | Turn customer feedback into decisions you can defend | subhead `[DIV-8]` |
| 500 / Maintenance | Public bar | Customer feedback synthesis. | subhead `[DIV-8]` |
| Shared brief | Public bar | Shared evidence brief · read-only | subhead |
| Privacy (9.0) | Public bar | Legal · Privacy Policy | subhead |
| Terms (9.1) | Public bar | Legal · Terms of Service | subhead |
| Security (9.2) | Public bar | Legal · Security and GDPR | subhead |
| Auth (all) | Footer | Sift · Privacy · Terms | footer |
| 500 | Footer | Sift · customer feedback synthesis · we are looking into it | footer `[DIV-8]` |
| Maintenance | Footer | Sift · customer feedback synthesis · back soon | footer `[DIV-8]` |
| Legal (all) | Footer | Sift · Privacy · Terms · Security and GDPR · Home | footer |
| Shared brief | Footer | Shared with Sift · sift.app · read-only, no login required · PII scrubbed | footer |

---

## 0 Home + shell

### 0.0 Home (marketing landing) - `home.html`

| Zone | Line | Type |
|---|---|---|
| Hero | For product teams drowning in scattered signal | eyebrow |
| Hero | Turn scattered customer feedback into decisions you can defend. | h1 |
| Hero | Sift reads your support tickets, sales calls, reviews, and interviews, and gives you a ranked, evidence-backed picture of what customers need most, with every claim traceable to the quote behind it. | lead |
| Hero | Start free | button `[DIV-7]` |
| Hero | Log in | ghost-button `[DIV-7]` |
| Hero | Free plan, no card required. Start with a CSV export or connect Intercom. | helper |
| How it works | How Sift works | h2 |
| How it works | Three steps from scattered signal to a call you can stand behind. It mirrors the path you take inside the app. | subhead |
| How it works | Connect a source | h3 `[DIV-3]` |
| How it works | Import a CSV export or connect Intercom. Feedback is normalized on the way in, and PII is scrubbed by default. | body `[DIV-6]` |
| How it works | See ranked themes with confidence | h3 |
| How it works | Sift clusters the feedback into themes and shows how strong each one is, so you can tell a real pattern from a thin one. | body |
| How it works | Trace every claim to evidence | h3 |
| How it works | Open any theme to read the exact customer quotes behind it. If a claim cannot be traced, it is marked, not dressed up. | body |
| Trust strip | Built to be trusted, not taken on faith | h2 |
| Trust strip | Sift handles sensitive feedback, so the same signal shows up here and in the footer. | subhead |
| Trust strip | Transparency / Traceability / PII scrubbed by default | h3 x3 `[DIV-6]` |
| Trust strip | (three trust paragraphs) | body x3 |
| Pricing | Pricing | h2 |
| Pricing | Start free with a monthly signal limit. Upgrade when you need full coverage and traceability. Plan names, limits, and prices are early hypotheses, not final. | subhead `[DIV-1]` |
| Pricing | Free / Starter / Growth / Enterprise | tier-name x4 |
| Pricing | $0 / $30 to $60 per seat / month / Custom per seat, scales down / Custom | tier-price |
| Pricing | Up to 500 feedback items per month | feature `[DIV-1]` |
| Pricing | Theme clusters, basic synthesis / 1 integration source / ... | feature `[DIV-2]` |
| Pricing | Start free | button `[DIV-7]` |
| Pricing | See plans and limits | ghost-button |
| Footer | Turn scattered customer feedback into decisions you can defend. | footer-tag |
| Footer | Product / Legal (column heads); Start free, Log in, Privacy policy, Terms of service, Security and GDPR | footer-links |
| Footer | Sift · signal from CSV and Intercom, PII scrubbed by default · GDPR-ready, EU data residency | footer-legal `[DIV-1]` |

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
| Reset | Card | Reset password | h1 |
| Reset | Card | Enter the email on your account and we will send a link to set a new password. | value |
| Reset | Step | Step 1 · Request a reset | eyebrow |
| Reset | Field | Work email / alex@northwind.io | field-label / placeholder `[UGC]` |
| Reset | Button | Send reset link | button |
| Reset | Step | Step 2 · Reset link sent | eyebrow |
| Reset | Card | Check your inbox | h2 |
| Reset | Body | If an account exists for that email, we have sent a link to reset your password. Open it to continue. The link expires in 30 minutes. | body |
| Reset | Step | Step 3 · Set a new password | eyebrow |
| Reset | Card | Choose a new password | h2 |
| Reset | Field | New password / At least 8 characters | field-label / placeholder |
| Reset | Field | Confirm new password / Re-enter your new password | field-label / placeholder |
| Reset | Button | Set new password | button |
| Reset | Form notice (in the step 3 card) | This reset link has expired, since a link lasts 30 minutes. Send yourself a new one with the form above. | notice (new, Stage 12 Step 1); screen: 1.2 expired state (auth-reset-expired.html) |
| Reset | Switch | Back to log in | link |
| All auth forms | Field error (email field) | Enter a full email address, like name@company.com. | field-error (new, Stage 12 Step 1); screens: 1.0, 1.1, 1.2 on submit, drawn on no page (named for the field component) |

---

## 2 Synthesis - `synthesis.html` (+ empty / loading / error)

| Screen | Zone | Line | Type |
|---|---|---|---|
| Synthesis | Toolbar | Source: all / Last 30 days / Confidence: all | filter-chip |
| Synthesis | Toolbar | Sort: signal rank | sort-label `[DIV-1]` |
| Synthesis | Toolbar (compact) | Filter / signal rank | chip / sort-label |
| Synthesis | Head | Synthesis | h1 |
| Synthesis | Head | Your feedback, clustered into ranked themes. Open one to trace the evidence behind it. | subhead `[DIV-1]` |
| Synthesis | Theme card | Onboarding is confusing / Slow export on large accounts / ... (6 themes) | theme-label `[UGC]` |
| Synthesis | Theme card | CSV, Intercom · latest signal 2 days ago (meta per card) | meta `[DIV-1]` |
| Synthesis | Theme card | n=42 / n=28 / n=19 / n=14 / n=6 / n=4 | confidence |
| Synthesis | Theme card | low signal (on n=6, n=4) | badge |
| Synthesis | Action bar | 1 theme selected | helper |
| Synthesis | Action bar | Set priority | ghost-button `[DIV-12]` |
| Synthesis | Action bar | Build brief | button `[DIV-5]` |
| Empty (2.1) | State | No sources connected yet | state-title `[DIV-11]` |
| Empty (2.1) | State | Connect a source to see your first synthesis. Sift clusters your feedback into ranked themes, each with the evidence behind it. Your data is PII scrubbed by default. | state-body `[DIV-6]` |
| Empty (2.1) | State | Connect a source | button `[DIV-3]` |
| Loading (2.2) | Head | Synthesis | h1 |
| Loading (2.2) | Head | Synthesizing your feedback. Ingesting, scrubbing PII, and clustering into themes. | subhead `[DIV-6]` |
| Error (2.3) | State | Synthesis failed | state-title |
| Error (2.3) | State | We could not build the picture this time. Your sources are still connected, so nothing is lost. Try again, or check your sources. | state-body |
| Error (2.3) | State | Go to Sources | ghost-button |
| Error (2.3) | State | Retry | button `[DIV-4]` |

---

## 3 Sources / ingestion - `sources.html` (+ empty / manage / sync-error / connect / connect-csv / connect-intercom)

Current edition, checked against the grey pages on 2026-12-02 (Stage 12 Step 1). Brought up to date: the 3.3 and 3.6 rows only. The other rows of this section are still the Step 1 edition.

| Screen | Zone | Line | Type |
|---|---|---|---|
| Sources | Toolbar | Status: all / Type: all | filter-chip |
| Sources | Toolbar | Add source | button `[DIV-3]` |
| Sources | Head | Sources | h1 |
| Sources | Head | 2 sources connected, 3,750 items in. Every source is PII scrubbed by default. | subhead `[DIV-1]` `[DIV-6]` |
| Sources | Row | CSV import / Batch import | source-name / type `[DIV-2]` |
| Sources | Row | Intercom / Live connection | source-name / type `[DIV-2]` |
| Sources | Row labels | Status / Items / Imported / Last sync / PII scrub | table-label `[DIV-1]` |
| Sources | Row values | Imported / Synced / 840 / 2,910 / 2 days ago / On | value |
| Sources | Row | Manage | link/button |
| Empty (3.4) | State | No sources connected | state-title `[DIV-11]` |
| Empty (3.4) | State | Connect a source to bring your feedback in. Sift normalizes it, scrubs PII by default, then clusters it into ranked themes with the evidence behind each one. | state-body `[DIV-6]` |
| Empty (3.4) | State | Connect a source | button `[DIV-3]` |
| Connect (3.1) | Head | Connect a source | h1 `[DIV-3]` |
| Connect (3.1) | Head | Pick where your feedback lives. Sift normalizes and clusters it after it comes in. | subhead |
| Connect (3.1) | Card | CSV upload / Upload a file. A one-off import batch, mapped to Sift fields. | source-name / method |
| Connect (3.1) | Card | Intercom / Connect with OAuth. A live connection that syncs new conversations. | source-name / method `[DIV-2]` |
| Connect (3.1) | Card | Zendesk / Gong · Later · Same connection pattern as Intercom. Coming later. | source-name / method |
| Connect (3.1) | Notice | PII is scrubbed by default on every source. Names and email addresses in your feedback are redacted before synthesis. You can review this in Data and privacy. | notice `[DIV-6]` |
| Connect (3.1) | Action | Back to sources | ghost-button |
| CSV (3.2) | Head | Import a CSV | h1 |
| CSV (3.2) | Head | Upload your file, then map each column to a Sift field. PII is scrubbed on the way in. | subhead `[DIV-6]` |
| CSV (3.2) | Drop | Drop your CSV here / or choose a file from your computer / Choose file | drop-title / drop-sub / button |
| CSV (3.2) | File | feedback-export.csv, 840 rows, 5 columns detected. | helper `[UGC]` |
| CSV (3.2) | Section | Map columns | h2 |
| CSV (3.2) | Map head | Source column / Sift field | table-label |
| CSV (3.2) | Map rows | customer_message, created_at, channel, email, priority | source-column `[UGC]` |
| CSV (3.2) | Options | Feedback text / Date / Source channel / Contact (PII scrubbed) / Rating / Do not import / Choose a field | option `[DIV-1]` `[DIV-6]` |
| CSV (3.2) | Notice | 1 column is not mapped. "priority" has no Sift field yet. Map it or set it to Do not import before you import. | notice |
| CSV (3.2) | Action | 1 column unmapped / Back to chooser / Import 840 items | helper / ghost-button / button `[DIV-1]` |
| Intercom (3.3), Manage (3.6) | Breadcrumb | Sources › Intercom | breadcrumb |
| Intercom (3.3), Manage (3.6) | Breadcrumb | Breadcrumb (aria-label of the breadcrumb navigation) | nav |
| Intercom (3.3) | Head | Connect Intercom | h1 |
| Intercom (3.3) | Head | Authorize Sift to read your Intercom conversations. Feedback is normalized and PII scrubbed on the way in. | subhead `[DIV-6]` |
| Intercom (3.3) | Notice | Authorization failed. Intercom did not confirm access, so nothing was connected. Check that you approved the request in the Intercom window, then try again. | notice |
| Intercom (3.3) | Panel | Authorize Sift / When you continue, Intercom opens its approval window. Sift will be allowed to: | h2 / body |
| Intercom (3.3) | Scopes | Read conversations and their tags / Sync new conversations as they arrive / Scrub names and email addresses before synthesis | list `[DIV-6]` |
| Intercom (3.3) | Action | Try again | button `[DIV-4]` |
| Intercom (3.3) | Action | Back to sources | ghost-button |
| Sync-error (3.5) | Head | Intercom sync failed | h1 |
| Sync-error (3.5) | Head | Sift could not reach Intercom on the last sync, so new feedback since 2 days ago has not come in. The source may be unavailable, or the connection may need reauthorizing. | subhead `[DIV-2]` |
| Sync-error (3.5) | Notice | Affected themes: 3 themes cite Intercom evidence, including "Onboarding is confusing" and "Slow export on large accounts". Existing citations still resolve, only new signal is paused until the sync recovers. | notice `[UGC]` |
| Sync-error (3.5) | Action | Last successful sync 2 days ago / Manage source / Retry sync | helper / ghost-button / button `[DIV-4]` |
| Manage (3.6) | Head | Manage Intercom | h1 |
| Manage (3.6) | Head | Live connection, synced 2 days ago. PII is scrubbed by default. | subhead `[DIV-2]` `[DIV-6]` |
| Manage (3.6) | Section | Source detail | h2 |
| Manage (3.6) | Detail labels | Type / Status / Items / Last sync / PII scrub | table-label `[DIV-1]` |
| Manage (3.6) | Detail values | Live connection, OAuth / Synced / 2,910 / 2 days ago / On, default | value `[DIV-2]` |
| Manage (3.6) | Section | Re-import | h2 |
| Manage (3.6) | Body | Pull the history from Intercom again. Existing items are de-duplicated and PII is scrubbed on the way in. | body `[DIV-6]` |
| Manage (3.6) | Button | Re-import from Intercom | ghost-button |
| Manage (3.6) | Section | Disconnect | h2 |
| Manage (3.6) | Body | Disconnecting stops the live sync and removes the connection. Imported feedback and existing citations stay, but no new feedback comes in. | body `[DIV-2]` |
| Manage (3.6) | Buttons | Cancel / Disconnect Intercom | ghost-button / button |

---

## 4 Theme detail - `theme.html` (+ low-signal / loading / error)

| Screen | Zone | Line | Type |
|---|---|---|---|
| Theme | Breadcrumb | Synthesis › Onboarding is confusing | breadcrumb `[UGC]` |
| Theme | Head | Onboarding is confusing | h1 `[UGC]` |
| Theme | Head meta | n=42 · latest signal 2 days ago · CSV, Intercom | meta `[DIV-1]` |
| Theme | Head | New users cannot tell what to do first. The setup steps, the empty first-run screen, and the initial import are the most cited points of friction. | subhead `[UGC]` |
| Theme | Head | Add to brief | button `[DIV-5]` |
| Theme | Section | Evidence · 42 items | h2 `[DIV-1]` |
| Theme | Snippet | (6 verbatim customer quotes) | quote `[UGC]` |
| Theme | Snippet meta | 1 · Intercom · 2 days ago · Customer, mid-market | meta `[UGC]` |
| Low-signal (4.1) | Head | Wants Salesforce integration / n=6 · low signal | h1 / meta `[UGC]` |
| Low-signal (4.1) | Notice | Thin evidence. Six mentions is a weak signal, not a confirmed pattern. Treat it as a lead to watch, not a decision. The items are still fully open below. | notice `[DIV-1]` |
| Low-signal (4.1) | Section | Evidence · 6 items | h2 `[DIV-1]` |
| Loading | Section | Evidence · loading | h2 |
| Error | State | Could not load this theme | state-title |
| Error | State | The evidence for this theme did not come back this time. Nothing is lost. Try again, or go back to the ranked themes. | state-body |
| Error | State | Back to Synthesis / Retry | ghost-button / button `[DIV-4]` |

---

## 5 Evidence source - `evidence.html` (+ redacted)

| Screen | Zone | Line | Type |
|---|---|---|---|
| Evidence | Breadcrumb | Synthesis › Onboarding is confusing › Evidence | breadcrumb `[UGC]` |
| Evidence | Head | Feedback item | h1 `[DIV-1]` |
| Evidence | Head | The raw customer voice behind "Onboarding is confusing", in context. | subhead `[UGC]` |
| Evidence | Raw meta | 1 · Intercom · 2 days ago · Customer, mid-market | meta `[UGC]` |
| Evidence | Raw quote | (the full verbatim item) | quote `[UGC]` |
| Evidence | Section | Provenance | h2 |
| Evidence | Provenance | Source: Intercom connection · synced 2 days ago | list `[DIV-2]` |
| Evidence | Provenance | Author: redacted (PII scrubbed by default) · segment: mid-market | list `[DIV-6]` |
| Evidence | Provenance | Supports theme: Onboarding is confusing n=42 · citation 1 | list; `n=42` is the confidence atom, usage rule R7 (Stage 09 Step 5) |
| Evidence | Action | Back to theme / Copy quote | ghost-button / button |
| Evidence | Action, done | Quote copied | button label after the copy, then back to "Copy quote" |
| Evidence | Status | Quote copied with its citation | status region, read by a screen reader (added Stage 09 Step 5) |
| Redacted (5.1) | Raw meta | Intercom · 9 days ago | meta |
| Redacted (5.1) | Head | This item cannot be shown | state-title |
| Redacted (5.1) | Body | The raw quote was scrubbed beyond display to protect personal data, so it is not available. Rather than show a broken or fabricated quote, Sift flags it. The theme still stands on its other evidence. | state-body `[DIV-6]` |
| Redacted (5.1) | Section | Affected citation | h2 |
| Redacted (5.1) | List | Theme: Onboarding is confusing n=42 · citation 7 is flagged as unresolved | list; `n=42` is the confidence atom, usage rule R7 (Stage 09 Step 5) |
| Redacted (5.1) | List | Reason: PII scrubbed beyond display (GDPR) | list `[DIV-6]` |
| Redacted (5.1) | List | Source: Intercom connection · synced 9 days ago | list `[DIV-2]` |
| Redacted (5.1) | Action | Back to theme | button |

---

## 6 Decide and defend / Briefs - `briefs.html` (+ empty / build-brief / thin-warning / share-link / share-link-loading / shared-brief)

| Screen | Zone | Line | Type |
|---|---|---|---|
| Briefs | Head | Briefs | h1 `[DIV-10]` |
| Briefs | Head | Saved briefs package your themes, evidence, and a recommended priority into a link a stakeholder can read and challenge without a Sift seat. | subhead |
| Briefs | Head | New brief | button `[DIV-5]` |
| Briefs | Row | Q3 roadmap: what customers need most / 3 themes · shared 2 days ago | brief-title / meta `[UGC]` |
| Briefs | Row | Onboarding deep-dive / 1 theme · created 1 week ago | brief-title / meta `[UGC]` |
| Briefs | Status | Shared / Draft | badge |
| Briefs | Actions | View / Edit | ghost-button |
| Empty (6.5) | State | No briefs yet | state-title |
| Empty (6.5) | State | A brief packages your top themes, their evidence, and a recommended priority into a link a stakeholder can read and challenge without a Sift seat. Build one before your next roadmap session. | state-body |
| Empty (6.5) | State | Build first brief | button `[DIV-5]` |
| Build (6.1) | Head | Build evidence brief | h1 `[DIV-5]` `[DIV-10]` |
| Build (6.1) | Head | Pick the themes to include, set a recommended priority, then generate a link your stakeholders can read without a login. | subhead |
| Build (6.1) | Section | Select themes | h2 |
| Build (6.1) | Theme rows | (canonical theme cards) | theme-label `[UGC]` |
| Build (6.1) | Section | Recommended priority | h2 `[DIV-12]` |
| Build (6.1) | Priority list | 1 Onboarding is confusing n=42 ... | list `[UGC]` |
| Build (6.1) | Field | Rationale (why this order) | field-label |
| Build (6.1) | Field | Onboarding blocks activation for every new account, so it leads. Export and billing are high volume but affect existing users, so they follow. | textarea `[UGC]` |
| Build (6.1) | Action | 3 themes selected / Save draft / Generate share link | helper / ghost-button / button |
| Thin-warning (6.2) | Notice | One selected theme is low signal. Label it, do not hide it. A stakeholder should see it is a weak signal, not a confirmed pattern. You can still include it. | notice |
| Thin-warning (6.2) | Theme meta | CSV · latest signal 12 days ago · flagged low signal | meta `[UGC]` |
| Thin-warning (6.2) | Action | 3 themes selected · 1 low signal / Review selection / Label and generate link | helper / ghost-button / button `[DIV-5]` |
| Share-link (6.3) | Dialog | Share link ready | h1 |
| Share-link (6.3) | Dialog | Anyone with this link can read the brief. No login needed to view, and the data is PII scrubbed like everywhere else. | body `[DIV-6]` |
| Share-link (6.3) | Field | https://sift.app/b/7fq2-k9xa | value `[UGC]` |
| Share-link (6.3) | Action | Copy / Done / Preview brief | button / ghost-button / button |
| Share-link (6.3) | Action, done | Link copied | button label after the copy, and the status region (added Stage 09 Step 5) |
| Share-link loading | Dialog | Generating share link | h1 |
| Share-link loading | Dialog | Publishing the brief and creating a public link. This takes a moment. | body |
| Share-link loading | Action | Continue | button |
| Shared brief (6.4) | Bar | Shared evidence brief · read-only | subhead `[DIV-10]` |
| Shared brief (6.4) | Head | Evidence brief · no login required | eyebrow |
| Shared brief (6.4) | Head | Q3 roadmap: what customers need most | h1 `[UGC]` |
| Shared brief (6.4) | Head | Built from 3,750 feedback items across CSV and Intercom, PII scrubbed. Prepared by the product team. Every theme below links back to the customer voices behind it. | subhead `[DIV-1]` `[DIV-6]` |
| Shared brief (6.4) | Section | Recommended priority | h2 `[DIV-12]` |
| Shared brief (6.4) | Section | Themes and evidence | h2 |
| Shared brief (6.4) | Theme blocks | (3 theme titles, summaries, and verbatim quotes) | h3 / body / quote `[UGC]` |

---

## 7 Account / settings - `account.html` (+ plan / data / profile)

Current edition, checked against the grey pages on 2026-12-02 (Stage 12 Step 1). Brought up to date: the 7.1 and 7.3 rows only. The 7.0 and 7.2 rows are still the Step 1 edition.

| Screen | Zone | Line | Type |
|---|---|---|---|
| Account | Head | Account | h1 |
| Account | Head | Your plan, your data controls, and your profile for the Northwind workspace. | subhead `[UGC]` |
| Account | Identity | Alex Rivera / alex@northwind.io · Northwind workspace | id `[UGC]` |
| Account | Nav | Account / Plan and limits / Data and privacy / Profile | nav |
| Account | Card | Plan and limits / Free plan. 3,750 of 5,000 items used this month. Review usage and upgrade. | card-title / body `[DIV-1]` |
| Account | Card | Data and privacy / PII scrub on by default, EU data residency, export or delete your data. | card-title / body `[DIV-6]` |
| Account | Card | Profile / Your name, email, and password. Log out of this workspace. | card-title / body |
| Plan (7.1) | Head | Plan and limits | h1 |
| Plan (7.1) | Head | Your current plan and this month's feedback usage for the Northwind workspace. | subhead `[DIV-1]` `[UGC]` |
| Plan (7.1), Profile (7.3) | Account nav | Account sections (aria-label of the account navigation) | nav |
| Plan (7.1), Profile (7.3) | Account nav | Account / Plan and limits / Data and privacy / Profile. No node numbers: the grey sets the prototype numbers 7.1, 7.2, 7.3 before the three names, the colour copies do not (the owner, Stage 12 Step 3; the number of a node is in the panel) | nav |
| Plan (7.1) | Section | Current plan / Growth | h2 / value |
| Plan (7.1) | Body | Full synthesis with evidence drill-down, up to 3 sources, team workspace, shareable briefs. 5 seats, billed annually. Renews 1 September 2026. | body `[DIV-2]` `[UGC]` |
| Plan (7.1) | Section | This month | h2 |
| Plan (7.1) | Limit labels | Feedback items ingested / Connected sources / Seats used / Evidence drill-down / Shareable briefs | table-label `[DIV-1]` `[DIV-2]` |
| Plan (7.1) | Limit values | 3,750, unlimited / 2 of 3 / 5 of 5 / Included / Included | value |
| Plan (7.1) | Section | Seats | h2 |
| Plan (7.1) | Meter label | All 5 seats are taken. Anyone you invite now needs a seat added first. | meta |
| Plan (7.1) | Action bar | Compare plans / Add seats | ghost-button / button |
| Plan (7.1) | Section | Free plan, for reference | h2 |
| Plan (7.1) | Body | Up to 250 feedback items a month, 1 source, theme names and counts only. Evidence drill-down, shareable briefs and a team workspace are paid. This workspace has been past the free limit since its first import. | body `[DIV-1]` `[DIV-2]` |
| Data (7.2) | Head | Data and privacy | h1 |
| Data (7.2) | Head | How Sift handles the feedback you import, and the controls you have over your data. | subhead |
| Data (7.2) | Section | Privacy | h2 |
| Data (7.2) | Row | Scrub PII by default / Names and email addresses in imported feedback are redacted on ingest. On by default for every source. | row-title / body `[DIV-6]` |
| Data (7.2) | Row | Data residency / Your workspace data is stored in the United States. EU data residency is available for European teams. | row-title / body |
| Data (7.2) | Section | Your data | h2 |
| Data (7.2) | Row | Export data / Download your feedback, themes, and briefs. Meets GDPR and CCPA access requests. | row-title / body |
| Data (7.2) | Row | Delete account / Permanently remove this workspace and all its data. You will be asked to confirm. | row-title / body |
| Data (7.2) | Link | Read how Sift stores and protects your data on the Security and GDPR page. | link |
| Data (7.2) | Buttons | Export data / Delete account / Save data settings | button |
| Profile (7.3) | Head | Profile | h1 |
| Profile (7.3) | Head | Your name, email, and password for the Northwind workspace. | subhead `[UGC]` |
| Profile (7.3) | Fields | Name / Email / Password | field-label |
| Profile (7.3) | Values | Alex Rivera / alex@northwind.io / (password) | value `[UGC]` |
| Profile (7.3) | Actions | Log out / Save changes | ghost-button / button `[DIV-7]` |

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
| Maintenance (8.2) | State | Sift is briefly offline for planned maintenance. Your workspace and data are safe. We expect to be back shortly. Check back in a few minutes. | state-body |
| Maintenance (8.2) | Notice | This is planned downtime. Nothing to do on your end, check back shortly. | notice |
| Maintenance (8.2) | State | Try again | ghost-button `[DIV-4]` |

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

## Divergences (the payload of Step 1)

Where the separate screens say the same thing differently. Step 3 (Dictionary) and Step 4
(Microcopy rules) resolve each of these to one canonical form; the number is the handle.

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
  Synthesis button keeps the "Set priority" action name.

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
subhead "Your feedback, clustered into ranked themes. Open one to trace the evidence behind it.";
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
than asserted. What follows is what changed and why. The tables above stay the July snapshot; this
section is the delta, the same way Steps 6 to 8 recorded theirs.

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
| 6.0 Briefs | Scope | 2 briefs, built from the 12 themes on Synthesis. A brief keeps the evidence it was built from, so an old link stays readable even after the themes move on. | helper |
| 6.0 Briefs | Group heads | Shared · 1 / Drafts · 1 | h2 |
| 6.0 Briefs | Row meta | 3 themes · 89 feedback items behind them · shared 2 days ago by Alex Rivera · link is live | meta |
| 6.0 Briefs | Row meta | 1 theme · 42 feedback items behind it · started 1 week ago · no link yet, so nobody outside can see it | meta |
| 6.5 Briefs empty | Scope | 0 briefs. There are 12 themes on Synthesis to build one from, and the top three carry 89 feedback items between them. | helper |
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

### Still open, and it is not a voice decision

The free-plan monthly item limit is `[?]` on 7.1 and remains so. Four values exist across the repo
(250, 500, 5,000, and a demo corpus of 3,750). The screen states the question rather than inventing
an answer. See `ia/docs/blocks.md`, Type 8.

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
carries its own copy. The July rows for Connect (3.1) stay in the inventory above as the record of
what existed. Two lines moved rather than died: "Back to chooser" on 3.2 and 3.3 became **"Back to
sources"**, since there is no chooser to go back to.

# Onboarding gaps - Sift handoff

*Stage 13, Step 1 (2026-12-15). The order for the whole stage: what a reader with a clean context
could not understand, or understood as something else, with the verdict of verification and the step
of this stage that closes it. Not a report: a row with no closing step is raised to the owner. The
column "closed by" fills in as the stage goes; Step 7 adds the gaps of the feature exam. This file is
the critique log of the stage. Its visible place: `handoff/handoff.html`, section "Was unclear,
now" (Step 5 builds the page, Step 8 fills the section).*

*Internal document, English. No em dash anywhere in this file.*

Verdicts: **truly absent** (the repository holds no answer), **exists, not where looked** (a route
defect, Step 5), **exists, not seen** (a form defect, Step 5; a stand page this stage cannot edit
goes to the backlog), **deliberate, not written** (a conscious decision nobody wrote down: it goes to
`docs/decisions.md` or a `CLAUDE.md`), **understood wrongly** (the reader drew a confident wrong
conclusion: the dearest class).

## 1. The rollout readers (Stage 12), entered first

27 page agents read the documentation of Stages 08 to 11 for the first time at Stage 12 and wrote
down what they had to ask. Source: `design/kit/docs/rollout.md` section 6, by class in "The questions
by class". Most were answered during the rollout; the four left open are marked.

| # | Question | Where it looked | Who found | Verdict | Step | Closed by |
|---|---|---|---|---|---|---|
| Q-1 | STOP. `.src-panel`, `.src-scopes`, `.src-scope-ic` are not in the system; the page was not written | `inventory.md` lists the scope list as a one-off (line 165) that was never declared; the ... | rollout (1, 3.3) | truly absent (then) | closed at Stage 12 | The owner, Step 3: the component `panel` (A-11) and the one-off scope list (A-12); a NEW agent built the page on them |
| Q-2 | The scope mark: the grey draws an empty square; which glyph | `icons.html`, `iconslot.html` | rollout (1, 3.3) | truly absent (then) | closed at Stage 12 | The owner, Step 3: `i-check` from the sprite, secondary ink (A-12) |
| Q-3 | Which state is the page: the grey draws only auth-failed | `rollout.md` 1b | rollout (1, 3.3) | truly absent (then) | closed at Stage 12 | The grey's state; 1b now says so |
| Q-4 | "Try again" leads to `synthesis-loading.html` (the grey's target) | `sources.md`, the 3.3 flow | rollout (1, 3.3) | truly absent (then) | closed at Stage 12 | As the grey |
| Q-5 | The node numbers 7.1 to 7.3 before the account nav items: the grey and `microcopy.md:360` draw them, the kit page and the colour 7.0 and 7.2 do not | `account-shell.html`, `microcopy.md` | rollout (1, 7.1 and 7.3) | truly absent (then) | closed at Stage 12 | The owner, Step 3: no numbers; the microcopy row now says so (A-13) |
| Q-6 | Which tab is current on an account page: the header has no Account tab | `rollout.md` 1b, `shell.html` | rollout (1, 7.1 and 7.3) | truly absent (then) | closed at Stage 12 | 1b and the shell line of the contract now say it |
| Q-7 | robots: the example says `noindex, nofollow`, row 1b says `noindex, follow` | `rollout.md` 4 | rollout (1, 3.6, 7.1 and 7.3) | truly absent (then) | closed at Stage 12 | 1b, as the contract said; the contract now says "not from the example" |
| Q-8 | The password field: the grey's `value="northwind-2026"` against "(password)" in `microcopy.md` | `rollout.md` 3, `microcopy.md` | rollout (1, 7.3) | truly absent (then) | closed at Stage 12 | Kept the grey's masked value; "(password)" names the masked field, not a string |
| Q-9 | Log out is a link that ends a session: a link or a button | `link.html`, `account.md` | rollout (1, 7.3) | truly absent (then) | closed at Stage 12 | The grey's link to 0.0 ("Log out (to 0.0)") |
| Q-10 | The account section titles are a `div` (`.acct-section-t`), `microcopy.md` types them `h2` | `account-shell.html` | rollout (1, 7.1) | truly absent (then) | closed at Stage 12 | As the kit and 7.2; the heading structure of the account panel goes to Step 5 as a system question |
| Q-11 | `.provlist` reads label then value and drops the grey's right-aligned value column | `provlist.html`, Limits | rollout (1, 7.1) | deliberate, not written (then) | closed at Stage 12 | The owner's B-02 and B-14, as decided |
| Q-12 | `.actionbar` mid-panel: it closes the Seats block | `actionbar.html`, Limits | rollout (1, 7.1) | deliberate, not written (then) | closed at Stage 12 | As B-16 |
| Q-13 | A lone ghost button under a section note, with no wrapper | `section-note.html`, `button.html` | rollout (1, 3.6) | truly absent (then) | closed at Stage 12 | Accepted; the spacing measured as the system gives it |
| Q-14 | The brand: "SIFT" in `microcopy.md` A, "Sift" in the shell markup | `microcopy.md` A | rollout (1, 3.6) | deliberate, not written (then) | closed at Stage 12 | The component sets the word in capitals; the screen shows SIFT, no difference |
| Q-15 | Breadcrumb markup taken from the sample screens rather than `breadcrumb.html` | the contract's reading order | rollout (1, 3.6) | not a documentation question | closed at Stage 12 | The same markup; no defect |
| Q-16 | `microcopy.md:354` (the 7.0 card) reads "Free plan. 3,750 of 5,000", against the canonical Growth plan | `microcopy.md` | rollout (1, 7.1) | not a documentation question | closed at Stage 12 | The Voice Step 1 snapshot rows of the colour pages; Step 6 (B-31 remainder) Still open at Step 6: the reconcile found the same ... |
| Q-17 | No phase strip: `blocks.md` Type 4 names a step indicator, the grey draws none | `sources.md`, the grey | rollout (1, 3.3 (second agent)) | truly absent (then) | closed at Stage 12 | As the grey. The register in `inventory.md` lists the phase strip on 3.3, and the grey 3.3 carries no `.steps`: a register row ... |
| Q-18 | The order inside the panel: note, scope list, button | `panel.html` "Copy this", the one-off comment | rollout (1, 3.3 (second agent)) | not a documentation question | closed at Stage 12 | Answered by the documents; no defect |
| Q-19 | "Try again" as a link (`a.btn`), not a button | the grey, `button.html` | rollout (1, 3.3 (second agent)) | not a documentation question | closed at Stage 12 | As the grey: it leads to a page |
| Q-20 | ORDER. "Forgot password" has no 44px target: `.link` as `field.html` shows it gives 21px; the grey's `wf-auth-forgot` is 44 (`_wf.css:555`). It did ... | `field.html` (marks the class `[?]`), `field-label.html` (shows `.link--muted`), ... | rollout (2, 1.0 Auth) | truly absent (then) | closed at Stage 12 | The owner, Step 4: a part of the field label, `.field-label-link` (A-14; backlog R12-6 closed). A NEW agent rebuilt 1.1, 1.1 ... |
| Q-21 | Two filled buttons on the reset page (step 1 and step 3): R1 says one per screen, and its source column names "1.0 reset draws three steps with one ... | `architecture.md` R1 | rollout (2, 1.2) | truly absent (then) | closed at Stage 12 | The owner, Step 4: R1 counts per step card on 1.2, as it counts per section on 0.0; written into R1 (`architecture.md`, ... |
| Q-22 | The divider and the SSO button stand after the `<form>` in `auth-card.html`, inside it in the grey; tied back with `form=` and `formaction` | `auth-card.html` "Copy this" | rollout (2, 1.1 and 1.0) | truly absent (then) | backlog (a kit page; this stage does not edit stands) | backlog H13-3 (Step 1) |
| Q-23 | "reset your password" in the mismatch line is plain text, not a link | `microcopy.md` section 1 | rollout (2, 1.1 error) | not a documentation question | closed at Stage 12 | As the row: it gives no link |
| Q-24 | The email field keeps `alex@northwind.io` as a value on the error states, so the form reads as a retry; the grey draws no value | `auth.md` States | rollout (2, 1.1 error and SSO error) | truly absent (then) | 2 | `behaviour.md` D-10: the email stays, the password is cleared; the colour pages draw the email empty since Stage 12, backlog H13-7 |
| Q-25 | Added `role="alert"` on the two notices and `aria-invalid` on the mismatched field: `notice.html` and `field.html` say nothing | `notice.html`, `field.html` | rollout (2, the three states) | truly absent (then) | closed at Stage 12 | Left on the pages; now two notices of eight carry a role. Settled with R12-4 at Step 5 |
| Q-26 | The brand: "SIFT" in `microcopy.md` B, "Sift" in the shell markup | `microcopy.md` B | rollout (2, all six) | deliberate, not written (then) | closed at Stage 12 | As Q-14 |
| Q-27 | The state block requires a glyph; the grey draws an empty circle on all three. 8.0 and 8.1 took `i-alert` (as 2.3); 8.2 stopped: `i-alert` paints a ... | `state.html` (icon zone "required", no rule for which), `icons.html` | rollout (3, 8.0 and 8.1; STOP on 8.2) | truly absent (then) | closed at Stage 12 | The owner, Step 4 ("as you recommend"): `i-alert` stays on 8.0 and 8.1; `i-clock` enters the sprite for 8.2 (A-15), and ... |
| Q-28 | The grey puts the notice "This is planned downtime..." inside the state block, between the explanation and the button; `state.html` names four zones ... | `state.html`, `notice.html` Limits | rollout (3, 8.2 (with the STOP)) | truly absent (then) | closed at Stage 12 | The owner, Step 4: allowed, as the optional note zone of the centred block, 8.2 only, no css (A-16); written as a zone on ... |
| Q-29 | Which main stands under the public bar for a lone state, `.appmain` or `.public-main`: only `.appmain` centred its only-child state | `shell.html`, `rollout.md` 1b | rollout (3, 8.2 and 8.1) | truly absent (then) | closed at Stage 12 | `.public-main`, as 8.1 built it; the screen shell now centres a lone state in either main (fixed in the system at the gate) |
| Q-30 | robots `noindex` in the 1b row against `noindex, nofollow` in the grey and the example | `rollout.md` 1b, `system.md` | rollout (3, 8.0 to 8.2) | not a documentation question | closed at Stage 12 | 1b, which is what `system.md` asks |
| Q-31 | `system.md` names a search or four quick links on 8.0, an apology and a status link on 8.1; the grey and `microcopy.md` give two exits and no apology | `system.md` | rollout (3, 8.0 and 8.1) | not a documentation question | closed at Stage 12 | As the grey and `microcopy.md`; the voice forbids the apology. The `system.md` lines are stale |
| Q-32 | The footer: `microcopy.md` B keeps the grey one-liner ("Sift · Privacy · Terms · Security and GDPR · Home"), IA and 1b ask for the full site footer, ... | `microcopy.md` B, `footer.md` | rollout (3, 9.0 to 9.2) | not a documentation question | closed at Stage 12 | The full form with the 0.0 strings; Home stays in the related line. The B row is stale, Step 6 |
| Q-33 | Where the breadcrumb stands on 9.x. All three agents put it inside the column; the crumb is a frame band with its own gutter, so in a column its text ... | `legal-doc.html` ("placed by the screen"), `breadcrumb.html` | rollout (3, 9.0 to 9.2 (not asked: found at acceptance)) | understood wrongly | closed at Stage 12 | The owner, Step 4: in the frame, between `.public-bar` and `.public-main`, never in a column; written on `breadcrumb.html` ... |
| Q-34 | The IA section outlines (`legal.md`: "Plans and billing", "Sub-processors") differ from the grey text, which the pages carry verbatim | `legal.md` | rollout (3, 9.1 and 9.2) | not a documentation question | closed at Stage 12 | The grey, as block C says; the outline lines are stale |
| Q-35 | The wide column `.public-main--wide` is stated only in a `legal-doc.css` comment, nowhere in the contract | `legal-doc.html`, `rollout.md` 1b | rollout (3, 9.0 to 9.2) | truly absent (then) | closed at Stage 12 | As `legal-doc.css`; the three agents agreed |
| Q-36 | The 0.0 footer legal row in `microcopy.md` reads "signal from CSV and Intercom" (DIV-1) against "feedback" on the kit and on 0.0 | `microcopy.md` 0 | rollout (3, 9.2) | not a documentation question | closed at Stage 12 | As the kit and 0.0; the row is stale, Step 6 Closed at Step 6: section 0 reads "feedback". |
| Q-37 | Where to copy the full site footer from: `site-footer.html` "Copy this" shows the full form elided and without its Product column, so one agent ... | `site-footer.html` (Copy this) | rollout (3, 9.0 and 9.2 (second round)) | truly absent (then) | closed at Stage 12 | The markup came out the same on all three (one hash), by luck of the siblings; the kit page should write the full form out. ... |
| Q-38 | `microcopy.md` section 3 still holds the Step 1 edition of the 3.5 rows (h1 "Intercom sync failed", "Retry sync"); the grey has h1 "Sources", "Try ... | `microcopy.md` section 3 head; contract section 4 | rollout (Step 5 rebuild, 3.5) | not a documentation question | closed at Stage 12 | The grey, which the Stage 07 page already carried: the rebuilt 3.5 has the same text, word for word, but for the card it dropped. ... |
| Q-39 | The public block of `shell.html` stands in `.appframe`; the agent copied it, and its own self-check caught the class | `shell.html` | rollout (Step 5 rebuild, 9.1) | understood wrongly | closed at Stage 12 | `.app`, as every product page; `shell.html` now says in both block comments that `.appframe` is the stand's exhibit frame |
| Q-40 | `legal-doc.html` "Copy this" showed the crumb as Home › Legal › page, against the Step 2 decision (Home › page) | `legal-doc.html` | rollout (Step 5 rebuild, 9.1) | understood wrongly | closed at Stage 12 | Home › page; the sample corrected |
| Q-41 | `account-shell.html` put the identity block on 7.0 and 7.2; the grey 7.2 draws none | `account-shell.html` | rollout (Step 5 rebuild, 7.2) | understood wrongly | closed at Stage 12 | As the grey: 7.0 only. The Stage 07 7.2 carried one; the kit page, the css header and the register recounted |
| Q-42 | `microcopy.md` 7.2 reads "redacted on ingest", the grey "scrubbed on ingest" | `microcopy.md` section 7 head | rollout (Step 5 rebuild, 7.2) | not a documentation question | closed at Stage 12 | The grey, as the screen already said; a known debt (B-31), Step 6 Closed at Step 6: section 7 reads "scrubbed on ingest". |
| Q-43 | `microcopy.md` B still lists the grey one-line legal footer and a "SIFT" bar brand in capitals; the kit draws the full footer and "Sift" | `microcopy.md` B | rollout (Step 5 rebuild, 9.0 to 9.2) | not a documentation question | closed at Stage 12 | As the kit (Q-32); B is brought up at Step 6 Closed at Step 6: section B as the kit: the full site footer, "Sift". |
| Q-44 | The SEO copy on 0.0 (grey and colour alike) differs from `home.md` blocks B and C: the problem H2 and paragraph ("The evidence is there. It just ... | `ia/docs/pages/home.md` B and C | rollout (Step 6 reconcile, 0.0) | not a documentation question | closed at Stage 12 | The owner, 2026-12-15, as recommended: `home.md` blocks B and C and `ia/home.html` (the SEO block and the mockup's headings) ... |
| Q-45 | The colour 3.4 footer reads "Sift workspace · no sources connected yet, PII scrubbed by default"; the grey 3.4 carries the section A footer ... | none recorded | rollout (Step 6 reconcile, 3.4) | not a documentation question | closed at Stage 12 | The row takes the page and names it as the 3.4 form of the A footer. The owner, 2026-12-15: keep; the grey line is false on a ... |
| Q-46 | The colour `share-link-loading.html` draws the phase strip, the grey does not | `inventory.md` and `census.md` list the strip on 6.3 "with its generating state", with no ... | rollout (Step 6 reconcile, 6.3 generating) | not a documentation question | closed at Stage 12 | The row takes the page. The owner, 2026-12-15: keep; one strip through the flow, and the generating state is a step of it |
| Q-47 | "Quote copied", "Quote copied with its citation", "Link copied": rows for the done form of a copy action the prototype cannot draw (no script) | `button.html` (the done form), `decisions.md` S5-2 | rollout (Step 6 reconcile, 5.0 and 6.3) | not a documentation question | 2 | `behaviour.md` Flow 2 (5.0 copy) and Flow 4 (6.3 copy): the done form is specified from the microcopy rows and marked "not drawn: no script" |
| Q-48 | Where user content ends: a row meta composed of fixed words and data ("3 themes · 89 feedback items behind them · shared 2 days ago by Alex Rivera · ... | `microcopy.md` Legend (`[UGC]`) | rollout (Step 6 reconcile, 6.0 and 6.4) | not a documentation question | 3 | `map.md`, How to read: the fixed words of a composed line are the row's and voice governs them; the data inside is `[UGC]` (the Legend of `microcopy.md`) |
| Q-49 | The 7.0 card "Free plan. 3,750 of 5,000 items used this month. Review usage and upgrade." stands on the grey and the colour 7.0; the canonical plan ... | `rollout.md` 3, `conventions.md` | rollout (Step 6 reconcile, 7.0) | not a documentation question | closed at Stage 12 | The owner, 2026-12-15, as recommended: "Growth plan. 3,750 feedback items this month, 2 of 3 sources. Review usage and seats.", ... |
| Q-50 | `textcheck.js` read only leaf elements, so the text of a bare `div` or `footer` (state bodies, notices, footers on 3.2, 3.4, 3.5, 6.0, 6.5, 7.0) was ... | the instrument | rollout (Step 6 reconcile, all) | not a documentation question | closed at Stage 12 | Fixed in the instrument: every text node, the sections only, a label and its value set inline pass when each part is found. ... |

## 2. The Step 1 reader (a clean-context subagent, 2026-12-15)

**The run.** A general-purpose subagent with no chat, given the repository, `AGENTS.md` and
`CLAUDE.md`. Forbidden by path: `wireframes/docs/critique.md`; `design/kit/docs/critique.md`,
`tokens-audit.md`, `census.md`, `rollout.md`; `research/docs/quality-check.md`;
`design/kit/pixel-proof.html`; the critique, before-after and rollout sections of
`design/overview.html` (lines 63 to 240); the before-after section of `wireframes/overview.html`
(128 to 195); the critique section of `design/concept/concept.html` (469 to 506); the quality-check
section of `research/research.html` (1823 to 1940); `handoff/`; anything outside the repository; git
history. It was told to read from disk and to treat anything already in its context as a stale
snapshot.

**The reading journal, checked three ways.** (1) Against the forbidden paths: no forbidden file was
read. One `wc -l` over `wireframes/docs/*.md` counted the lines of `critique.md` (114) without
opening its content; the agent reported it itself. Not an answer leak, the run stands. (2) Every
"where it looked" names a file in the journal: yes, all 12 rows. (3) Terms that exist only outside
the repository: one, row U-21, "the chat is Russian (global rules)": it comes from the owner's
global instructions, which load into every agent automatically and cannot be forbidden by path. It
carries no answer to the audit questions; it is itself a finding (U-21). The journal: 38 entries,
from `README.md` and `CLAUDE.md` through `architecture.md`, `tokens.css`, `design/_nav.js`,
`synthesis.html`, `microcopy.md`, `backlog.md`, the IA nodes and the system css.

**Idle control.** The first list has 12 rows: the run was not formal.

### 2a. Could not understand

| # | Question | Where it looked | Who found | Verdict | Step | Closed by |
|---|---|---|---|---|---|---|
| N-1 | A step-by-step "how to add a screen" | `README.md`, `CLAUDE.md`, `architecture.md` (Contributing), `why.html#grow`, `design/_nav.js`, `gate.sh`; `CLAUDE.md:145` points at `rollout.md` section 4, forbidden in the run | Step 1 reader | **exists, not where looked**: the procedure is the Stage 12 subagent contract, `rollout.md` section 4, inside a stage log, in the language the agents received it; no reader takes a stage log for a how-to | 7 (`one-shot.md`), 5 (route) | Step 5: the route on `handoff/handoff.html` and README name where a screen starts (`ia/`, then `design/`); the procedure itself is Step 7 |
| N-2 | `onboarding-gaps.md` named in `README.md:28` does not exist | `find`, `README.md`, `docs/decisions.md` | Step 1 reader | **truly absent**: it is this file | 1 | this file |
| N-3 | What "Set priority", "Load 6 more themes" and the filters do; where a priority is kept; what a click does | `sitemap.md` (E5, line 50 `[?]`), `synthesis.md`, `backlog.md` A11-1, A11-2, A11-9 | Step 1 reader | **truly absent** | 2 (`behaviour.md`) | `behaviour.md` Flow 0, steps 0.3, 0.4 and 0.6 (the filters, Load more, the selection bar); a priority is kept only in the brief's order, "Set priority" leaves 2.0 (D-9, backlog H13-6) |
| N-4 | Stack, backend, data model, API, how it is built and run | `README.md`, `AGENTS.md:8-11`, `CLAUDE.md`, `sitemap.md` E1 to E7 | Step 1 reader | **truly absent**: the boundary of the package (a clickable prototype, no data, no API, no router, states as files) is written nowhere whole | 5 (section "Package boundary") | Step 5: `handoff/handoff.html#boundary` and README "How to run it": a clickable product, no data, no API, no router, states as files |
| N-5 | The threshold for the "low signal" badge (the mock shows it on n=6 and n=4, not on n=14) | `strategy.md:228`, `synthesis.md:103`, `CLAUDE.md` D2 | Step 1 reader | **truly absent**: D2 fixes the badge for MVP and puts thresholds in v2; which rule draws the MVP badge is not written | 2, list "not decided" | `behaviour.md` D-6: n below 10, an MVP assumption read from the mock (the owner, 2026-12-15) |
| N-6 | The formula of "signal rank" | `cjm-to-be.md:64`, `sitemap.md:47-49` | Step 1 reader | **truly absent** | 2, list "not decided" | `behaviour.md` D-7: `[?]`, a product decision left open for the build (the owner, 2026-12-15) |
| N-7 | The 30-day window of 2.0 against "first seen 5 weeks ago" on 4.0 | `theme.html`, `decisions.md:1854` | Step 1 reader | **truly absent**: the open check the owner's decision of 2026-12-15 left for this stage | 2 | `behaviour.md` D-8: 4.0 inherits the window and names it; the pages wait as backlog H13-5 |
| N-8 | A pattern needs three grey screens, but the grey is frozen and no new grey is drawn: how does a new composition become a pattern | `architecture.md:141, 177`, `CLAUDE.md:143-147`, `wireframes/CLAUDE.md:3`, `why.html#grow` | Step 1 reader | **truly absent**: the growth rule of Stage 09 was written before Stage 12 retired the grey; the two rules now contradict | the owner, then 7 (`one-shot.md`) | the owner, 2026-12-15: counted on the colour corpus; `architecture.md`, `design/system/CLAUDE.md`, `CLAUDE.md` (Step 1); the stand mirrors, backlog H13-1 |
| N-9 | `design/synthesis.html:15` says links to uncoloured screens point to `../wireframes/`; `gate.sh` and `design/overview.html` say no link goes there | `synthesis.html`, `gate.sh:7`, `design/overview.html:54-55` | Step 1 reader | **exists, not seen**: `gate.sh` is right; the head comment of 3 product pages (`synthesis.html`, `shared-brief.html`, `overview.html`) still states the Stage 06 ownership; product pages are not edited at this stage | backlog row; 5 (the route names which is right) | backlog H13-2 (Step 1); Step 5: the route (README and `handoff.html`): no product page links into the grey, `scripts/rollout/gate.sh` checks it |
| N-10 | One accessibility checklist | `conventions.md` 5, backlog R12-4, R12-5, R12-15, R12-20, R12-22 | Step 1 reader | **truly absent** | 4 (`a11y.md`) | `handoff/docs/a11y.md`: 25 items, each with its place in the code, its check (`scripts/handoff/a11y.js`) and its status; 7 debts in the backlog |
| N-11 | How to run the instruments other than `gate.sh` | `gate.sh`, `lib.js`, `microcopy.md:13-17` | Step 1 reader | **exists, not seen**: every script carries its usage line (`accept.js:3`, `textcheck.js:4`, `cover.js:4`, `census.js:4`); nothing leads there | 5 (route) | Step 5: the route: the first lines of each script give its command |
| N-12 | Which number is current: 50, 51 or 54 components; 37 or 40 pages | `README.md` rows, `design/overview.html:249` | Step 1 reader | **exists, not seen**: the stage rows of `README.md` are reports dated at their stage, the tree and the registries are current; README reads as a report, not a route | 5 (README rewritten) | Step 5: README rewritten as a route; its status intro says a stage row carries the numbers of its date and where the current ones are |

### 2b. Understood as: the reader's decisions, checked against what was meant

Thirty decisions. **24 match what the documents mean, with nothing to add** (U-1 to U-3, U-5,
U-6, U-8 to U-15, U-17 to U-19, U-22 to U-28, U-30): the first file, the order of sources, the dark
theme as the shipped one, what a token change reaches, where texts come from, the empty list, links
between screens, MVP or LATER, confidence, one primary action, width, motion, the line between
component, pattern and one-off, where a fix lands, the backlog, the registries, colour through
roles, compliance and robots, canonical data, a new state, no script, the typefaces, the component
page, what is not its own. **Six need a row:** three understood wrongly (U-20, U-21, U-29), and three
right but resting on something unwritten or incomplete (U-4, U-7, U-16).

| # | The reader's decision | What is meant | Who found | Verdict | Step | Closed by |
|---|---|---|---|---|---|---|
| U-4 | Change an existing screen through the IA node, `microcopy.md` and the colour page; the grey is not touched | Right; but `wireframes/CLAUDE.md` rule 3 still says structure, text and states belong to the grey and a colour copy that changes them is a defect, against `CLAUDE.md` since Stage 12. The reader resolved it right by the source order | Step 1 reader | **deliberate, not written**: the grey is frozen history, and the superseded rule 3 is named nowhere (the audit of 2026-12-15 listed the stale grey docs, not this rule) | `docs/decisions.md` (by Step 8) | `docs/decisions.md`, Stage 13 Step 1 |
| U-7 | Add a screen in six steps (node, microcopy rows, page on the nearest screen, DESIGN_NAV, `gate.sh`, browser at 360) | Right in outline; it misses what the contract of Stage 12 also binds: the title and robots row, the panel's `data-node` and `data-state`, `accept.js` and `textcheck.js`, the coverage map, the placer's `container-type` | Step 1 reader | **exists, not where looked** (as N-1) | 7 (`one-shot.md`, block "file and registration") | `one-shot.md`: the head, the panel attributes, the registry, the instruments, the placer |
| U-20 | After a feature: a record in `docs/decisions.md`, a status row in `README.md` and a `done` flag in `/_nav.js` | **Understood wrongly.** The status table and `done` are per stage; a feature after the handoff registers in `design/_nav.js` (the panel and the coverage map), its states in the IA node, its decision in `docs/decisions.md` | Step 1 reader | **understood wrongly** | 7 (`one-shot.md`), 5 (README says what its table is) | Step 5: README status intro: a feature after the handoff gets no row, it registers in `design/_nav.js` (Step 7 writes the full procedure) |
| U-21 | Files in English, no em dash; "the chat is Russian (global rules)" | **Understood wrongly, from outside the repository.** `CLAUDE.md:42` says the chat is Ukrainian; the owner's global instructions, outside the repository, say Russian, and this session's chat has been Russian. Two editions of one rule | Step 1 reader | **deliberate, not written**: which language the chat is in is the owner's call, and the repository says the other one | the owner, then `CLAUDE.md` | the owner, 2026-12-15: Russian, by the global rule; `CLAUDE.md` (Step 1) |
| U-29 | Do not run Codex without the owner's explicit request | **Understood wrongly.** `CLAUDE.md:35-39`: every critique runs on Claude and Codex, Codex unavailable is a stop; "stated explicitly in the step" means the step names the instrument, not that the owner asks for it | Step 1 reader | **understood wrongly**: the wording of the rule reads two ways | 6 (`CLAUDE.md`, the Handoff section pass) | Step 8: `CLAUDE.md`, "How we work": every critique runs on both instruments and needs no separate request (the owner, 2026-12-22) |
| U-16 | A new composition becomes a pattern after three grey screens | Right by the documents, impossible since the grey is frozen (as N-8) | Step 1 reader | **truly absent** (as N-8) | the owner, then 7 | as N-8 |

## 3. Orders to the steps of this stage

| Step | Rows |
|---|---|
| 2 `behaviour.md` | N-3, N-5, N-6, N-7, Q-24, Q-47 |
| 3 `map.md` | Q-48 |
| 4 `a11y.md` | N-10 |
| 5 `handoff.html` and README | N-1 (route), N-4, N-9 (route), N-11, N-12, U-20 |
| 6 release, `CLAUDE.md` Handoff section | U-29 |
| 7 `one-shot.md` and the exam | N-1, N-8 and U-16 (after the owner), U-7, U-20; the exam's own gaps are section 4 |
| `design/kit/docs/backlog.md` (a stand or product page this stage does not edit) | N-9 (the 3 head comments), Q-22 |
| `docs/decisions.md` | U-4 |
| **The owner** | N-8 and U-16 (the growth rule without grey), U-21 (the chat language) |

## 4. The Step 7 exam, run 1 (a clean-context subagent, 8.3 Cookie consent, 2026-12-16)

The reader got `handoff/docs/one-shot.md` with its two placeholders filled (8.3,
`ia/docs/pages/system.md`), the repository and nothing else; forbidden by path:
`onboarding-gaps.md`, `wireframes/docs/critique.md`, `design/kit/docs/critique.md`,
`tokens-audit.md`, `census.md`, `rollout.md`, and the critique, before-after and rollout sections of
`design/overview.html`. Its reading log (34 entries) holds none of them: the run is valid. It built
2 pages (`design/cookie-consent.html`, `design/cookie-consent-manage.html`), registered 8.3 in
`design/_nav.js`, widened one shell rule (`screen-shell.css`: a lone dialog is centred in
`.public-main` as in `.appmain`) and added 8 rows to `microcopy.md` section 8. Every check clean,
re-run by Claude: the gate 0 0 0 0 0 [] [] on both pages, `cover.js` 42 of 42, `textcheck.js` 0 not
found. **17 gaps.** Classes: **docs** (closed by a line in the documentation), **owner** (a product
decision no document can make), **product** (a fix of the product or the system: a backlog row).

| # | Where the reader stumbled or guessed | Class | Closed by |
|---|---|---|---|
| E-1 | 8.3 has no States section, and the prompt says to stop then; the two states were found in the captions of the mockup `ia/system.html` | docs | `one-shot.md`, "Structure, states, SEO": the captions of the mockup when the md covers several nodes; `ia/docs/pages/system.md`, "States (8.3)" |
| E-2 | Whether widening a rule of an existing component (`screen-shell.css`) needs the owner's "keep" | docs | `one-shot.md`, "Markup": widening a rule with no new look is the builder's, reported in list 3; a new look is the owner's |
| E-3 | A toggle drawn as a checkbox, guessed from 3.2 (`inventory.md`: radio and toggle do not exist) | docs | `one-shot.md`, "Markup": an on and off choice is a checkbox |
| E-4 | Title and robots of a global component the node does not give; taken from the 8.x neighbours | docs | `one-shot.md`, "The file and its registration": the form of the neighbours in the cluster |
| E-5 | Whether the measured "Where it stands" counts on kit pages are updated when a screen reuses a component | docs | `one-shot.md`, "The record": recounted from the new `map.md`, dated |
| E-6 | Where the decision of a feature is written: README says `docs/decisions.md`, the prompt says nothing | docs | `one-shot.md`, "The record": `docs/decisions.md` |
| E-7 | `handoff/docs/map.md` goes stale after a new screen; the prompt does not say to regenerate it | docs | `one-shot.md`, "The record": `map.js`, then `page.py` |
| E-8 | The policy link: no "Cookie policy" page; 9.0 was taken (`privacy.html#cookies`), as the node allows | docs | `ia/docs/pages/system.md`, 8.3 "Policy link": 9.0 `#cookies`, no separate page |
| E-9 | `acct-row` used outside the account although its Limits say "a setting of the account" | docs | `one-shot.md`, "Markup": Limits that refuse are not a licence; the case goes to list 5 |
| E-10 | A state that needs data (consent stored and reopened) cannot be drawn; the prompt does not say so | docs | `behaviour.md`, "How to read this file", and `one-shot.md`: not drawn, named in the roll call |
| E-11 | The node's Marketing cookie category against 9.0 "We do not use advertising cookies" | owner | backlog H13-15, closed 2026-12-22: no Marketing category |
| E-12 | GDPR's equal Accept and Reject against "exactly one primary action": the banner was given no filled button | owner | backlog H13-16 |
| E-13 | The dialog titles "Cookie consent" and "Cookie settings", invented from the IA names | owner | backlog H13-17 |
| E-14 | Strings taken from the mockup that break the voice: a bare "Manage", US "Anonymized" against "anonymised" on 0.0 | owner | backlog H13-18 |
| E-15 | The node asks for a bottom sheet at 360 and a bottom bar on the desktop; the system has no dialog over a page, so 6.3's form was used | product | backlog H13-19 |
| E-16 | Usage rule R8 does not name 8.3 among the public pages | product | backlog H13-20 |
| E-17 | The prototype panel always adds "Grey original" to `../wireframes/<file>`; for a screen with no grey page the link leads nowhere (`design/_nav.js:187`) | product | backlog H13-21 |

Already in the backlog, named again by the reader: the footer's "Cookie settings" link (R12-12) and
the dialog semantics (H13-10).

**Closed 2026-12-22, the owner took the recommendation:** the probe screen is deleted (fork B, see
`docs/decisions.md`, Stage 13 Step 7); E-1 to E-10 are closed in the documents the table names;
E-11 to E-17 are backlog rows H13-15 to H13-21, for when 8.3 is built properly. Whether the ten
documentation answers work is not proved by writing them: run 2, on 8.4 Toast, tests that, and its
list has to be shorter than 17.

## 5. The Step 7 exam, run 2 (a clean-context subagent, 8.4 Toast, 2026-12-22)

The same terms as run 1; also forbidden: section 4 above and the rows H13-15 to H13-21. Its 67 tool
calls were scanned: no forbidden file was read, so the run is valid. It built one page
(`design/toast.html`, the success toast over 2.2) and one new component. Re-run by Claude on that
page: the gate, `accept.js`, `textcheck.js` and `cover.js` clean, `a11y.js` one failure older than the
run (H13-9). **18 gaps, against a gate of fewer than 17: not passed.** Two repeat known backlog rows,
which leaves 16; that is not counted as a pass. The feature was harder: it needed a new component,
and run 1 did not.

| # | Where the reader stumbled or guessed | Class | Closed by |
|---|---|---|---|
| F-1 | The stop clause: the kinds of 8.4 are named only in the node's prose | docs | `one-shot.md`, "Structure, states, SEO": prose counts; a kind with no event goes to list 5 |
| F-2 | A global component is "not a page", and the prompt asks for a page: on which screen | docs | `one-shot.md`, the same place: a copy of the screen where its event happens |
| F-3 | Three documents keep 8.4 outside until after the handoff | docs (exists, not seen) | `one-shot.md`, the same place: the task is the decision to build it |
| F-4 | "Share link copied." in the mockup, "Link copied" in `microcopy.md` | docs (exists, not seen) | `one-shot.md`, "Text": `microcopy.md` wins |
| F-5 | Who approves a new component: the prompt lets the builder add one, `CLAUDE.md` asks for the owner's "keep" | docs | `one-shot.md`, "Markup", and `CLAUDE.md`, "Contributing to the system": the builder drafts, the owner's "keep" admits |
| F-6 | The look of a toast | owner | backlog H13-22 |
| F-7 | Its place above the tabs: the height of the bar is not a token | owner | backlog H13-23 |
| F-8 | The role of the announcement, taken by analogy with D6 | docs | `one-shot.md`, "Markup": alert, status or none |
| F-9 | No line type for a toast or a hidden name | docs | `microcopy.md`, "Legend" |
| F-10 | The name of an icon button: `.vh` on the kit page, `aria-label` on some screens | docs | `one-shot.md`, "Markup": `.vh`, as the kit page |
| F-11 | Close does nothing, and no document says whether it should | docs | `behaviour.md`, "How to read this file" |
| F-12 | 2.2 has no `aria-current` on its step and tab | product | already backlog H13-11 and H13-12 |
| F-13 | `map.md` counts app-header by `.brand` too, the kit page by `.appbar` | docs | `one-shot.md`, "The record": which class to count |
| F-14 | `map.js` keyed two rows of the page to the wrong place | product | backlog H13-24 |
| F-15 | "Grey original" leads nowhere | product | already backlog H13-21 |
| F-16 | "The same checks pass" on a kit page, though the tools are for product screens | docs | `one-shot.md`, "Check your own work": two tools, compared with `kit/notice.html` |
| F-17 | Counts the prompt does not name (inventory, overview, `uses`, the handoff page) | docs | `one-shot.md`, "The record": the four places |
| F-18 | Where a missing thing goes: list 5 or a backlog row | docs | `one-shot.md`, list 5: both |

**Closed 2026-12-22, on the owner's yes:** the probe is deleted, 13 gaps are closed in the documents,
3 are new backlog rows, 2 were there already. Run 3 tests the new wording on a state the product
needs anyway: the unmapped-column error of 3.2 (R12-26). Its gate: fewer than 16.

## 6. The Step 7 exam, run 3 (a clean-context subagent, the unmapped-column error of 3.2, 2026-12-22)

The same terms; also forbidden: sections 4 and 5 above and the rows H13-15 to H13-24. Its calls were
scanned: no forbidden file was opened; it reported seeing the tail of one backlog row (H13-24), which
has no bearing on the task. One page, no new component. Re-run by Claude: the gate, `textcheck.js` and
`cover.js` clean; `a11y.js` three failures older than the run (H13-8, H13-9, H13-12) and the disabled
button, which is exempt. **14 gaps, against a gate of fewer than 16: passed.**

| # | Where the reader stumbled or guessed | Class | Closed by |
|---|---|---|---|
| G-1 | The same column is a warning on the base page and an error in the flow and the mockup | owner | D-11: an optional column warns, a missing "Feedback text" is the error; `sources.md`, `ia/sources.html`, `behaviour.md` |
| G-2 | The tone: `notice.html` gives a recoverable failure the warning and a blocking one the error, and this is both | docs | `design/kit/notice.html`, "Limits" |
| G-3 | Which column is the unmapped one: the mockup says Channel, the data says priority | owner | D-11 |
| G-4 | Where the error loops back to: `flows.md` said the upload, `sitemap.md` the mapping | docs | `ia/docs/flows.md` and `ia/flows.html`: the mapping |
| G-5 | The bar shows its action only as an available link | docs | `design/kit/actionbar.html`; `one-shot.md`, "Markup" |
| G-6 | How a message outside the field is tied to its select | docs | `one-shot.md`, "Markup"; a visible mark on the row is backlog H13-26 |
| G-7 | "Columns imported 4 of 5" counts a column with no field | owner | it counts the columns with Import on; `microcopy.md` section 3 |
| G-8 | File name, key, label and title of a new state; the neighbours disagree on titles (R12-21) | docs | `one-shot.md`, "The file and its registration" |
| G-9 | `why.html` says it shows the whole backlog and lacks the H13 rows | product | backlog H13-28 |
| G-10 | The record list leaves out the `behaviour.md` row and the backlog row a page changes | docs | `one-shot.md`, "The record" |
| G-11 | `a11y.md` lists the roles and counts 40 pages | docs | the roles updated; dated counts stay, `one-shot.md`, "The record" |
| G-12 | Untouched kit pages say "of the 40 pages" | docs | the same line: a dated count stays |
| G-13 | The tools count a disabled button as a contrast failure | docs | `one-shot.md`, "Check your own work" |
| G-14 | "Grey original" opens the grey of the base state | product | backlog H13-21, extended |

**Closed 2026-12-22, on the owner's yes:** 9 in the documents, 3 by the owner's decision D-11, 2 in the
backlog. The page is kept, and redrawn for the case the owner chose. The new wording of this round is
not tested by a fourth run.

## 7. The Step 8 critique (2026-12-22)

Three sets, taken apart and merged after: Codex (read-only, the sources), Claude (scripts and a
browser at 360, 768 and 1280), and the `impeccable` audit of `handoff/handoff.html` (15 of 20). The
two reader sets are sections 2 and 4 to 6. Severity: none high.

| # | Class | What was found | Who found | Severity | Status |
|---|---|---|---|---|---|
| K-1 | gap without closing | U-29 had no "closed by": the Codex rule in `CLAUDE.md` read two ways | several (Codex, Step 1 reader) | medium | fixed: the rule reworded |
| K-2 | accessibility | `handoff/handoff.html` had no main region; `design/overview.html` has none either | Claude | medium | fixed on the handoff page; the hub is backlog H13-30 |
| K-3 | spec against code | The 3.2 validation rows in `behaviour.md` did not know the split of D-11 | Claude | medium | fixed |
| K-4 | accessibility | 207 table heads with no `scope` | Claude | low | fixed in `scripts/handoff/page.py` |
| K-5 | accessibility | A table that scrolls sideways could not be reached by keyboard in every browser | Claude | low | fixed: it takes focus and a name while it overflows |
| K-6 | copy instead of link | `behaviour.md` quotes control labels beside their keys | Codex | low | kept, and written as a rule in "How to read this file" |
| K-7 | form | The page was 55,000px tall at 1280 and 78,000px at 360 | several (impeccable, Claude) | low | fixed: this log is folded, the comparison stands above it |
| K-8 | spec against code | "Button" in the spec, a link in the markup | Codex | medium | withdrawn on verification: "button" is the component, and a move to another page is a link; the reading rule now says so |
| K-9 | copy instead of link | `one-shot.md` repeats rule syntax | Codex | low | withdrawn on verification: the prompt is pasted whole and has to carry its bans |
| K-10 | form | The U-29 row is a broken table row | Codex | medium | withdrawn on verification: seven cells, the last one empty; the same finding as K-1 |
| K-11 | form | 877 em dashes on the page | impeccable | low | withdrawn on verification: the character is not in the file |
| K-12 | form | Tables flush against their border | impeccable | low | withdrawn on verification: the inset is in the cells |

## 8. The stage checklist (2026-12-22)

The third instrument: the first two read what exists, this one asks whether each condition of the stage
was met. Separate from section 7 on purpose.

| Condition | Answer | Proof |
|---|---|---|
| The audit was made by a clean-context subagent, the chat forbidden | done | section 2 |
| Every "deliberate, not written" is written down | done | U-4 and U-21 in `docs/decisions.md` |
| The behaviour spec covers every flow, each row with a source | done | 5 of 5 flows; "Not decided" is empty, three `[?]` are the owner's |
| No copy instead of a link: no hex, no pixel size, no css in the spec | done | search over `handoff/docs/`: 0 outside this log; labels in quotes are the rule of K-6 |
| The map comes from the code and has the reverse list | done | `scripts/handoff/map.js`, rerun with no change; section 5 of `map.md` |
| Idle control of the map | done | dead tokens 0, unworn files 0, screens outside the map 0 but 8.3 and 8.4 |
| The map holds every control form of the third census | done | the 13 classes it names, checked against the map; `.wf-app` is the grey shell's name |
| Every accessibility row has a check, every debt a backlog row | done | 18 confirmed; H13-8 to H13-13, R12-22 |
| README leads, one status table, every link opens | done | 25 local links, 0 dead |
| The page has the boundary, the theme, who decides, what is left out | done | `handoff/handoff.html` |
| `one-shot.md` leads to all three documents and to the registration | done | the three exam readers opened all three |
| The second exam gave a shorter list | **not met by run 2** (18 against 17); met by run 3 (14) | the owner chose a third run, sections 5 and 6 |
| Every exam page has a decided fate | done | 8.3 and 8.4 deleted, the 3.2 error kept |
| All reader runs isolated by path, the log checked | done | sections 2, 4, 5, 6 |
| At most two clicks from the root to the page | done | one, from the roadmap |
| The clean clone opens with no build | done | Step 6 on `b03fff0`; repeated on the final commit |
| The product did not change outside the fork | done, base `57ff9e3` | the 3.2 pages of Step 7 with their "Import a file" links and kit counts, one rule in `design/system/CLAUDE.md`, the coverage map, and the backlog on `why.html` (H13-28), each on the owner's yes |
| The critique by two instruments and the reader sets, a status on every row | done | section 7 |
| Every file has a named reader and an exam that proves it | **skipped for one file** | the list below |

**Who reads what.** The new developer: `handoff.html`, `behaviour.md`, `map.md`, `a11y.md`. Claude in a new
session: `one-shot.md`, and from it the same three. All five were opened in each of the three exams. The
owner a year later: this file. No exam proves it, and none can: the exams forbid it by path, because
it holds the answers.

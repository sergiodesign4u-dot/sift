# Backlog - Sift design system

*What the system and the prototype still lack, one row each: an ID, what is missing, where it shows, the
level of the system that closes it, a priority and the state. Open rows first, then the half closed, then
the closed in one line each. A new row takes the next free ID of its series and goes under "Open"; a row that
closes moves to "Closed" with its date and the place of the decision. What to close, and when, is the owner's
call.*

*The same rows stand on `design/kit/why.html`, section "System backlog"; change both in one step.*

*The first letters of an ID say where the row came from: B, Stage 08 and Stage 09 Steps 1 and 2; S5 and S6,
Stage 09 Steps 5 and 6; R10, the width audit; A11, the motion inventory; R12, the rollout and the audit after
it; H13, the handoff and after.*

*Internal document, English. No em dash anywhere in this file.*

## Open (33)

| # | What is missing | Where it shows, and why it waits | Level | Priority | State |
|---|---|---|---|---|---|
| B-11 | Where the phase strip stands on a screen | under the app bar on 2.1, 2.2, 6.1 and 6.3, under the breadcrumb on 3.2 (colour). Stage 09 Step 1: usage rule R9 holds the count (one per screen); the placement differs from screen to screen and no rule fixes it yet | usage rule | medium | Open. After the handoff. The rollout did not meet it: none of its 13 pages carried a strip. The rule proposed on 2026-12-02 ("under the breadcrumb, otherwise under the app bar") was withdrawn on verification: 2.1 and 2.2 put the strip after the scope line |
| B-26 | One word alone on the last line | 0.0 trust list and a section heading, 3.2 file line. Step 9, `/impeccable audit`, advisory: `text-wrap: pretty` or `balance` as a system rule | usage rule | low | Open. Not taken at Stage 10 (the owner): a typesetting rule, not a width answer |
| B-29 | May the theme card stand on a second screen | 6.1, 6.4 (the IA claim, `inventory.md`, Findings). Step 9, the reader: the page calls 2.0 "the declared exception" and the owner question from Step 2 is still open | the owner | medium | Open. After the handoff, the owner |
| A11-2 | "Load more": the appended rows and the busy foot | 2.0 "Load 6 more themes", 4.0 "Load 36 more items" (moment C3, CONNECTION); the list foot is still a candidate pattern on two screens | IA state, then pattern | medium | Open |
| A11-4 | The 6.3 dialog over its underlay | 6.1, 6.2 to 6.3: today the dialog is its own page, so it cannot come from its button (moment C5, CONNECTION) | IA, then organism state (dialog) | medium | Open |
| A11-5 | A theme picker for "Add themes" | 6.1, 6.2: the chip opens nothing in any file, and the register has no owner for it (moment C6, CONNECTION) | IA block, then component | medium | Open |
| A11-6 | The 6.2 notice band's "before" form | 6.2: the warning band exists only already shown (moment C7, CONNECTION) | IA state | low | Open |
| A11-9 | A busy state of the Button | 3.6 "Re-import from Intercom", 3.3 the approval wait, 7.2 "Export data", and the Form's submitting `[?]` (moments S6, S7, S9, STATUS) | component state (button) | medium | Open. After the handoff. Stage 12 drew no busy form on 3.3 and 3.6: the rollout drew what the grey drew |
| A11-10 | The CSV uploading state | 3.2: the page draws the file already parsed (moment S8, STATUS) | IA state, one-off | low | Open |
| A11-11 | The dragging state of the composer row and its handle | 6.1, 6.2: dragging is `[?]` in the register | component state | low | Open |
| R12-8 | A hint line under a field that stays while the person types | Found by the batch 2 critique: the sign up password rule "At least 8 characters" lives only in the placeholder and goes when typing starts; `field.css` has `.field-err` and no hint | component (field), text | low | Open. After the handoff: the grey draws a placeholder |
| R12-11 | Two lines of the 3.3 authorize step | Found by the 3.3 critique (batch 1): "Scrub names and email addresses before synthesis" stands in the list under "Sift will be allowed to", but it is Sift's promise, not a permission Intercom grants, and this is where a person gives consent under GDPR; the note opens "When you continue" over a button that reads "Try again". Both lines are `microcopy.md`'s and the grey's, so the rollout keeps them | text (`microcopy.md` 3.3) and IA (`sources.md`), voice | medium | Open. After the handoff. The scope line before the product is shown to a customer |
| R12-13 | "Try again" on 8.1 leaves for 2.0 instead of retrying | Found by the batch 3 critique: the grey sends it to `synthesis.html`, so a guest on a public page that failed would land in the signed-in app; the label promises a retry | IA (`system.md` 8.1), then page markup | low | Open. After the handoff: drawn so in the grey |
| R12-14 | Voice of 8.0, 8.1 and the full footer | Found by the batch 3 critique: the 8.0 and 8.1 bodies narrate their own buttons (dropped from 2.3 by the rewrite log, `microcopy.md:625`); the 8.1 footer "we are looking into it" claims what the page cannot show; the footer line "GDPR-ready, EU data residency" says more than 9.2 (EU storage is an option); the footer reads "Privacy policy", the pages "Privacy Policy". Found by the second batch 3 critique: the 8.2 notice repeats the body ("check back shortly" beside "back shortly" and "check back in a few minutes", the footer "back soon"), so only "nothing to do on your end" is a second claim; on 9.x the public bar names the page ("Legal · Privacy Policy") a third time beside the crumb and the h1, and names a parent, Legal, that the crumb (Home, then the page) skips | text (`microcopy.md` 8, 0, B, 9) | low | Open. After the handoff |
| R12-16 | The full SEO head of 9.x and of 0.0 | Found by the batch 3 critique: `legal.md` blocks A and D ask for hreflang, OG and Twitter tags and the `WebPage` plus `BreadcrumbList` JSON-LD; the grey carries none and the contract (section 4) excluded them, so the colour copies carry title, description, canonical and robots only. Widened by the audit of 2026-12-30 to 0.0: `design/index.html` has no canonical address, no picture for a shared link and no structured data, and `ia/docs/pages/home.md` asks for them. | IA to the build (handoff) | medium | Open. After the handoff: a production head, not a prototype one. It needs the real domain, so it waits for the build |
| R12-17 | 8.2: when Sift is back, and a way out | Found by the second batch 3 critique: IA asks for "where known, an expected-back time" (`ia/docs/pages/system.md:30`) and planned downtime has a known window, yet the page says "shortly"; its one exit reloads the same page, where 8.1 offers "Contact support". No source names the time or a second exit, so both stay `[?]` | IA (`system.md` 8.2), then text | low | Open. After the handoff |
| R12-20 | Whole-screen error states are not announced | Found by the Step 7 critique (D7): the `.state` of 2.0 error, 4.0 error and 8.0 has no `role="alert"`; R12-4 covered `.notice--error` only. A whole-page error is read on load, so the loss is small | component (state) | low | Open |
| R12-22 | No skip link | Found by the Step 7 critique (D9): none on the 40 pages; one `main`, the header and the footer landmarks soften it | component (screen shell) | low | Open |
| R12-23 | Literals past the scale | Found by the Step 7 critique (D11, Codex and impeccable): `1.55` in 8 rules, a leading the scale lacks between `--leading-tight` and `--leading-body`; the footer's literals; four off-ramp sizes (`state.css:33`, `step-card.css:15`, `theme-card.css:56`, `public-doc.css:37`). All declared as kept, except the 1px radius of `tier-card.css:19`, declared nowhere | value, the owner | low | Open |
| R12-24 | A bordered box inside the bordered auth card | Found by the Step 7 critique (D12): `.auth-sent` on 1.2, and `.notice--error` on 1.1 SSO and 1.2 expired, are hairline boxes with a radius inside `.auth-card` | component (auth card) | low | Open |
| R12-25 | The hub's flow strips put 5.0 next to 6.1 and 6.4 | Found by the Step 7 critique (D13): `design/_nav.js:107,110`. No 5.0 state links to 6.1 or 6.4, in grey or in colour; the way runs 5.0, 2.0 "Build brief", 6.1, two taps | prototype registry | low | Open |
| R12-27 | The prose of `DESIGN.md` has no page | Found by the consistency audit (2026-12-15): the tokens of `DESIGN.md` are on `color.html` and `typography.html`, its rules and do and do not are on no page | kit page | low | Open |
| H13-1 | The stand pages still teach the grey corpus | Stage 13 Step 1 (the owner, 2026-12-15: a pattern and a usage rule are counted on the colour corpus): `architecture.md`, `design/system/CLAUDE.md` and `CLAUDE.md` say it; the mirrors `design/kit/architecture.html` (the layers, the table, "A composition", "Usage rules"), `patterns.html` and `why.html` still say "three grey screens". Stand pages are not edited during the handoff | kit pages | medium | Open |
| H13-14 | Text under 11px in the prototype chrome | Stage 13 Step 5, the design hook on `handoff/handoff.html`, measured in the browser: the table head of the hub frame at 10px and the `ov-h4` heading at 10.5px (`design/_panel.css`), on `handoff/handoff.html` and on `design/overview.html`, where the node labels, chips and tile meta are 10px as well; the roadmap count in `/_nav.css` at 10px. Prototype chrome, not product, and older than Stage 13; changing `_panel.css` changes the hub, which this stage does not edit | prototype chrome (`design/_panel.css`, `/_nav.css`) | low | Open |
| H13-3 | `auth-card.html` does not say why the divider and the SSO button stand after the form | Stage 12 Q-22, open: they are tied back with `form=` and `formaction`, and the page gives no reason | kit page | low | Open |
| H13-27 | The 3.2 lines for more than one column with no field | Building the 3.2 unmapped-column error (2026-12-22): the notice and the action bar note in `voice/docs/microcopy.md` section 3 are written for one column; no row gives the form for two or more, nor says how many names the notice lists | voice (microcopy) | low | Open |
| H13-35 | The order of themes in a brief cannot be changed by keyboard | Found by the audit of 2026-12-30: 6.1 and 6.2: the order of the themes is the recommendation, and the only way to change it is to drag the handle (WCAG 2.1.1, 2.5.7). For the build: "Move up" and "Move down" on each row, with the new place announced | component (composer row), IA, text | medium | Open. For the build |
| H13-36 | 4.0: "this theme was merged" | Found by the audit of 2026-12-30: `ia/docs/pages/theme.md`, block 3, marked MVP: a notice for a theme that was merged or whose evidence no longer resolves. No page draws it | IA state, then screen | medium | Open. For the build |
| H13-37 | 5.0: the claim that the item supports | Found by the audit of 2026-12-30: `ia/docs/blocks.md`, Type 10, marked MVP: the claim quoted back, with a link up to it. 5.0 names the theme and links to it, not the claim | IA block, then screen | medium | Open. For the build |
| H13-38 | 9.x: a plain summary beside the legal text | Found by the audit of 2026-12-30: `ia/docs/blocks.md`, the block for legal pages, marked MVP. 9.0, 9.1 and 9.2 carry the legal text alone | IA block, text, then component | low | Open. For the build |
| H13-39 | 3.2: the name of the required column at the drop zone | Found by the audit of 2026-12-30: `ia/docs/blocks.md`, the drop zone row, marked MVP: the zone names what the file must hold before it is chosen. `design/connect-csv-upload.html` does not say that "Feedback text" is the one required field (D-2) | text (`microcopy.md` 3.2) | low | Open. For the build |
| H13-40 | The choice of a data region when a workspace is set up | Found by the audit of 2026-12-30: the legal pages spoke of a region chosen at workspace setup, and the sign up (1.0) has no such choice; 7.2 shows where the data is stored. EU data residency is a rule of day one (`research/docs/strategy.md` section 7) | IA (`auth.md` 1.0), then screen | medium | Open. For the build |
| H13-41 | 2.0 on Free: the first theme with its evidence | Found by the audit of 2026-12-31: a free user sees names and counts and no quotes, while the activation moment (`research/docs/aarrr.md`) is a theme with its evidence. So a free user cannot reach it. A possible answer, not decided: one theme open with its quotes (`research/docs/strategy.md`, open questions) | product, then IA (`synthesis.md`) | medium | Open. The owner decides |

*The A11 rows: motion lands only on a state that exists. Each is closed in IA first, then by the system
(the owner, 2026-11-28).*

## Half closed (7)

| # | What is missing | Where it shows, and why it waits | Level | Priority | State |
|---|---|---|---|---|---|
| B-15 | The usage meter and its label: not in `one-off.css`; no near-limit or over-limit form, which IA names (`ia/docs/pages/account.md:38-39`) | 7.1 (`account-plan.html:87-88`). Step 9 dry run: listed as a one-off in the Stage 07 inventory, declared nowhere in the system | component and its states | medium | Half closed 2026-12-02 by the owner, Stage 12 Step 1: the meter is a one-off in `one-off.css` in its drawn form only; the full form changes the width and never the colour, the words say the seats are taken. The near-limit and over-limit forms stay open: IA names them and no grey page draws them |
| S5-4 | An unresolved form of the citation marker and of the snippet, and its string | 5.1 says citation 7 "is flagged as unresolved" and "Sift flags it", but the flag shows nowhere: on 5.1 the marker is the same cyan as a resolved one, and 4.0 has no unresolved mark. Also "the theme still stands on its other evidence" could be a count ("its other 41 items") | component state (citation, snippet), microcopy | medium | Half closed 2026-12-23: 5.1 says "7 unresolved" in its facts. Open: the marker keeps the look of a resolved one, and 4.0 has no unresolved mark |
| R12-9 | Auth states and blocks IA does not name | Found by the batch 2 critique: no submitting state for Log in, SSO or Create workspace (`button.css` has no busy form); no way to help after an SSO failure; no resend on "Check your inbox"; no consent or data line on sign up; the expired reset link points at "the form above", which a person arriving from the email does not have | IA (`auth.md`), then text and system | medium | Half closed 2026-12-23: "Check your inbox" has "Send it again", and the expired link has its own page with the email form. Open: a submitting state, help after an SSO failure, a consent line on sign up |
| R12-15 | The legal contents rail shows no current section | Found by the batch 3 critique: the sticky rail at 1280 has no current state, and the footer link to the page you are on has no `aria-current` | component (legal TOC, site footer) | low | Half closed 2026-12-07 by the owner, Stage 12 Step 5: the footer link to the current legal page carries `aria-current="page"` (`site-footer.html` Limits, no style); NEW agents rebuilt 9.0 to 9.2 on it. Open: the rail's current section needs a script, which the prototype does not carry; after the handoff |
| R12-21 | State pages share one title | Found by the Step 7 critique (D8): 1.1 and its two error states share "1.1 Log in (in colour)", 1.2 and its expired state share "1.2 Reset password (in colour)"; every other state page names its state | prototype head | low | Half closed 2026-12-23: 1.2 link sent and new password name their state. Open: 1.1 and its three states share one title, 1.2 and its expired state share another |
| R12-26 | States the IA names with no page of their own | Found by the consistency audit (2026-12-15): `ia/docs/pages/sources.md` names the 3.2 unmapped-column error and the normalize loading, and the 3.3 sync loading; `ia/docs/pages/auth.md` names the 1.2 "sent" and "set-new" steps. None has a page in grey or in colour, against the rule that each state is its own page. **The 3.2 unmapped-column error drawn 2026-12-22** (`design/connect-csv-unmapped-error.html`); the others stay open | screen states (IA, then colour) | medium | Half closed 2026-12-23: 1.2 "sent" and "set-new" have their pages. Open: the 3.2 normalize loading, the 3.3 sync loading, 2.0 filtered to nothing, and nothing usable found after 2.2 |
| H13-10 | The 6.3 dialog has no dialog semantics | Stage 13 Step 4: `design/share-link.html` draws the dialog as the page, with no `role="dialog"`, no `aria-modal`, no name tied to its title, no focus kept inside, no Escape and no return of focus to "Generate share link". The prototype has no script, so none of it can be drawn; the build has to add it, and `design/kit/dialog.html` does not say so | component (dialog), build | medium | Half closed 2026-12-22: `role="dialog"` and the name are drawn on both pages of 6.3; modality, focus, Escape and the return of focus are the build's, written on `design/kit/dialog.html` |

## Closed (84)

*A name in quotes, or a stage and a step, is a section of `docs/decisions.md`. All dates are of 2026. The full
text of every row, as it stood before 2026-12-29: `git show 673e246:design/kit/docs/backlog.md`.*

*Four more were closed in the first weeks and have no ID: the selection trigger, `.theme .check:checked`; the
warning band on a raised surface, usage rule R5; the action bar starts at the left; and the avatar, kept at 28px
on 2026-11-26 and 40px in the bar since the redesign (`avatar.css`).*

| # | What was missing | Closed | How | Where the decision is |
|---|---|---|---|---|
| B-01 | The provenance list in colour on 3.6 | 12-02 | No decision left. The list itself left the system on 2026-12-23: facts about one thing take `.src-stats--band` | "Two components leave the system" |
| B-02 | The gap between label and value in the provenance list | 12-02 | A word space after the strong label. The list left the system on 2026-12-23 | "Two components leave the system" |
| B-03 | Whether links in the provenance list wear `.link` | 12-02 | They keep the browser underline and do not wear it. The list left the system on 2026-12-23 | "Two components leave the system" |
| B-04 | An error tone on the failed Intercom authorization | 12-02 | 3.3 wears `.notice--error` (the row named 3.4 by mistake) | `design/kit/notice.html`, Limits |
| B-05 | `.field-err` drawn on a screen | 12-02 | The colour copy draws the states the IA names: `auth-error.html`, `auth-sso-error.html`, `auth-reset-expired.html` | Stage 12, Step 1 |
| B-06 | Whether `.redacted` is used | 12-07 | No page wore it, so it was removed; 5.1 keeps its notice | Stage 12, Step 5, the owner's decisions |
| B-07 | The breakpoint: 600 or 820 | 12-23 | One viewport point, `--bp-shell-wide` 37.5rem, for the navigation; a container query for every other width | Stage 10; `responsive.md` |
| B-08 | 3.6: an inline confirm or a dialog | 12-02 | Inline at first. Since `v2.2` it is a modal dialog, see A11-7 | Stage 12, Step 1 |
| B-09 | "Primary" and "Sections", two names for one navigation | 12-02 | "Sections" for both forms | Stage 12, Step 1 |
| B-10 | `.legal-crumb` against `.breadcrumb` | 12-02 | `.legal-crumb` removed; 9.x wears `.breadcrumb` | Stage 12, Step 1 |
| B-12 | The rename map for the grey classes | 12-02 | It stands in `inventory.md`, "The rename map" | `inventory.md` |
| B-13 | The plan name and sentence on 7.1 | 12-02 | The text-only `.acct-row` at first; 7.1 draws `.acct-plan` since the redesign | Stage 12, Step 1 |
| B-14 | The limits list on 7.1 | 12-02 | A content form of the provenance list, which left the system on 2026-12-23 | Stage 12, Step 7 |
| B-16 | The action row inside a panel | 12-02 | `.actionbar` closes a screen, or a panel or block inside it | Stage 12, Step 1 |
| B-17 | 7.1 strings with no microcopy row | 12-02 | Rows added | `microcopy.md`, section 7 |
| B-18 | Auth error strings | 12-02 | Four strings written | Stage 12, Step 1; `microcopy.md`, section 1 |
| B-19 | A message for the whole auth form | 12-02 | `.notice--error` inside the card. The card stands on `--bg-surface`, so R5 holds | Stage 12, Step 1 |
| B-20 | The auth page title | 12-02 | `.auth-title`, worn by the `h1` inside the card | Stage 12, Step 1 |
| B-21 | The size of the legal title | 12-02 | `.legal-title` reads the type step of the document title | Stage 12, Step 1 |
| B-22 | A footer with links | 12-02 | `site-footer`: full on 0.0 and 9.x, compact on 1.x, every link a 44px target | Stage 12, Step 1 |
| B-23 | Legal strings with no rows | 12-02 | Rows added | `microcopy.md`, section 9 |
| B-24 | The 10px micro step | 12-02 | Kept at 10px then. The redesign ended the question: the smallest text is `--type-3xs`, 14px | Stage 12, Step 1; `tokens.css` |
| B-25 | Lines longer than about 80 characters | 11-27 | The named lines read `--container-text`, 52ch | Stage 10 |
| B-27 | A sticky contents rail on 9.x | 11-27 | `.legal-body`: a sticky 13rem rail from a 46rem place | `responsive.md`; `design/kit/legal-doc.html` |
| B-28 | Whether 8.0, 8.1 and 8.2 take `.state` unchanged | 12-02 | Yes, centred | Stage 12, Step 1 |
| B-30 | "Sign out" in IA, "Log out" in microcopy | 12-02 | "Log out" everywhere | Stage 12, Step 1 |
| B-31 | `microcopy.md` against the rule in `CLAUDE.md` | 12-02 | The rule follows the file: the row in the screen's section is the current edition, the logs are history | Stage 12, Step 1; `CLAUDE.md` |
| B-32 | SOC 2 Type II: year 1 or year 2 | 12-15 | Planned in year 1, certified in year 2. 9.2 says "planned" with no year | "After Stage 12"; `research/docs/strategy.md`, section 7 |
| S5-1 | One feedback item standing alone | 11-26 | The raw item, `rawitem.css`; 5.0 and 5.1 wear it | Stage 09, Step 5 |
| S5-2 | A done state for a copy, and what is copied | 11-26 | The done form of the button; the copy carries the quote with its source chain | Stage 09, Step 5; `ia/docs/pages/evidence.md` |
| S5-3 | The confidence where 5.0 names the theme | 11-26 | R7 widened to a theme named in a line of facts; 5.0 and 5.1 show n=42 | Stage 09, Step 5 |
| S5-5 | The narrow form of the breadcrumb | 11-27 | A back chevron and the parent under the 360 frame (22.5rem); 360 keeps the full chain | Stage 10 |
| S5-6 | Two editions of the author line on 5.0 | 12-23 | "Author", "Not shown, PII scrubbed" | `microcopy.md`, section 5 |
| S6-1 | A note under a section heading | 12-02 | `.section-note`, an atom | Stage 12, Step 1 |
| S6-2 | A destructive action that is itself the confirm | 12-02 | The plain filled `.btn` at first, and the words say what is lost. Since the dialogs of `v2.2` the button that opens the confirm is outlined in the danger ink, `.btn--danger` | Stage 12, Step 1; `button.css` |
| R10-1 | A picture for the hero of 0.0 | 12-23 | The redesign drew it: the threads stand beside the text from a 68rem place | "The redesign"; `ia/docs/pages/home.md` |
| R10-2 | "Why this order" showed three rows | 12-23 | Seven rows on 6.1 and 6.2 (`rows="7"`) | the two pages |
| R10-3 | The group heading out of line with its rows at 360 | 12-23 | Measured at 360 on 3.0, 4.0, 4.1 and 6.0: both start at 22px | the measurement is this row |
| A11-1 | The open filter on a phone | 12-23 | Filter opens a dialog with the three facets, every value with its count | "The filter opens on a phone" |
| A11-3 | The row a citation leads to does not say so | 12-23 | `:target > .snippet` takes the selected ground, since `v2.0` | `snippet.css` |
| A11-7 | The closed form of the disconnect confirm on 3.6 | 12-23 | A modal dialog that opens from "Disconnect Intercom", since `v2.2` | `dialog.css`; `design/_dialog.js` |
| A11-8 | The confirm of "Delete account" on 7.2 | 12-23 | A modal dialog that opens from the button, since `v2.2` | `dialog.css`; `design/_dialog.js` |
| A11-12 | The "Synced" form of a source row | 12-23 | The Intercom row of 3.0 wears the tag "Synced", since `v2.2` | `design/sources.html` |
| A11-13 | A phase strip that advances while the page stays | 12-23 | 2.2 moves its strip | `design/_loading.js` |
| R12-1 | The authorize panel on 3.3 | 12-03 | The component `panel` | `design/kit/panel.html` |
| R12-2 | The OAuth scope list and its mark | 12-03 | `.src-scopes` and `.src-scope-ic` in `one-off.css`; the mark is `i-check` | `one-off.css` |
| R12-3 | A heading element for the sections of the account panel | 12-07 | `<h2 class="acct-section-t">` | Stage 12, Step 5 |
| R12-4 | How a notice is announced | 12-07 | An error notice carries `role="alert"`; the warning and information tones carry none | Stage 12, Step 5; `notice.html`, Limits |
| R12-5 | Decorative glyphs of the shell read aloud | 12-07 | `aria-hidden="true"` on the mark and the tab glyphs | Stage 12, Step 5 |
| R12-6 | The link at the end of a field label | 12-03 | `.field-label-link`, a part of the label with a 44px target | Stage 12, Step 4, batch 2 |
| R12-7 | A link told apart by colour alone | 12-07 | `.link` is underlined at rest | Stage 12, Step 5, the owner's decisions |
| R12-10 | The last link of the compact footer off its separator | 12-07 | Each word stands at the start of its 44px box | Stage 12, Step 5, the owner's decisions |
| R12-12 | A way back to cookie consent | 12-22 | 8.3 is built; "Cookie settings" in the full footer opens it | Stage 13, Step 7; commit `6350069` |
| R12-18 | A connected source under "Available to connect" | 12-23 | It leaves that group on 3.0 and 3.5 | `design/sources.html` |
| R12-19 | Text at 200%: three rows wider than 360 | 12-22 | Closed with H13-13 | "After the handoff" |
| H13-2 | Old ownership comments in three pages | 12-22 | They name IA, microcopy and the system as the owners | "After the handoff" |
| H13-4 | The import button available while a column has no field | 12-22 | Disabled on 3.2 and on `actionbar.html` (D-1) | Stage 13, Step 2 |
| H13-5 | 4.0 did not name its window | 12-22 | The scope line says "in the last 30 days" in all four states (D-8) | "After the handoff" |
| H13-6 | "Set priority" on the selection bar | 12-22 | Removed: a priority lives only in the order of the brief (D-9) | "After the handoff" |
| H13-7 | A sign-in error lost the email | 12-22 | The email stays, the password is cleared (D-10) | "After the handoff" |
| H13-8 | Decorative glyphs in controls and states read aloud | 12-22 | `aria-hidden="true"` on 27 more glyphs, the component pages first | "After the handoff" |
| H13-9 | Two targets under 44px | 12-22 | The avatar is hit at 44 by 44. The brief title was withdrawn on verification: its overlay is 67px high | "After the handoff" |
| H13-11 | A current item marked by class only | 12-22 | `aria-current="page"` on the bottom tab of 2.0 and on the home link of 7.0 | `wireframes/docs/conventions.md`, section 5 |
| H13-12 | A current step marked by class only | 12-22 | `aria-current="step"` on the pages with a strip | `design/kit/phase-strip.html` |
| H13-13 | Sideways scroll at 360 with the text at 200% | 12-22 | The toolbar, the source row's actions and the confidence indicator wrap | "After the handoff" |
| H13-15 | A Marketing cookie category in 8.3, none in 9.0 | 12-22 | It left 8.3; the text of 9.0 stands | "After the handoff" |
| H13-16 | 8.3: equal answers against one primary action | 12-22 | No filled button on 8.3, an exception in R1 | "After the handoff" |
| H13-17 | The dialog titles of 8.3 | 12-22 | "Cookies on Sift" and "Cookie settings" | `microcopy.md`, section 8 |
| H13-18 | The strings of 8.3 broke the voice | 12-22 | Rewritten, "Choose cookies" among them | "After the handoff" |
| H13-19 | No dialog over a page | 12-22 | The consent strip, `consent.css` | "After the handoff" |
| H13-20 | R8 did not name 8.3 | 12-22 | It does: the public bar stands behind the strip | "After the handoff" |
| H13-21 | "Grey original" led nowhere for a page with no grey | 12-22 | `grey: false` on a state in `design/_nav.js` takes the link away | "After the handoff" |
| H13-22 | The look and behaviour of the toast | 12-22 | The component `toast`, two pages of 8.4. How a person learns that 2.2 finished stays `[?]` (D-5) | "After the handoff"; `handoff/docs/behaviour.md` |
| H13-23 | The height of the bottom tabs was not a token | 12-22 | `--size-tabs`, read by the bar and by the toast | "After the handoff" |
| H13-24 | `map.js` named the wrong row on a page over another screen | 12-22 | `over` in `design/_nav.js` names the screen behind | "After the handoff" |
| H13-25 | When the 3.2 warning becomes the error | 12-22 | The owner's rule D-11 | `handoff/docs/behaviour.md` |
| H13-26 | No mark on the mapping row at fault | 12-22 | `.field-err` under the select of the row | "After the handoff" |
| H13-28 | `why.html` did not show the backlog in full | 12-22 | Every row here has its row on that page, checked by ID | this file |
| H13-29 | No page of 3.2 was ready to import | 12-22 | `design/connect-csv-ready.html` | "Feature: the unmapped-column error of 3.2" |
| H13-30 | The hub had no main region | 12-22 | Its content is a `main` | Stage 13, Step 8 |
| H13-31 | An applied filter told by tone alone | 12-22 | `aria-pressed` on every chip | "After the handoff" |
| H13-32 | 8.3 called the analytics data anonymised, 9.0 did not | 12-22 | The word left 8.3; it returns only with a source, and in 9.0 first | "After the handoff" |
| H13-33 | 3.2 scrolled sideways at 320 with the text at 200% | 12-23 | Measured at 320 and 360: no sideways scroll on the three mapping pages | the measurement is this row |
| H13-34 | The facet chips of 2.0 opened nothing | 12-23 | They open the dialog of A11-1, one place to choose at every width | "The filter opens on a phone" |

**Asked, and never a row.** Two questions of the critique of 5.0 were left to the owner, because they are
structure and belong to IA: the theme is named four times on 5.0, and there is no way to the previous or
the next item.

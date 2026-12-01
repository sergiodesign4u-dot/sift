# Backlog - Sift design system

*Stage 08 Steps 6, 7 and 9, and Stage 09 Steps 1 and 2. What the reconciliation of the system with the product, the theme stress
test, and the Step 9 critique and dry run over the still-grey screens, and the Stage 09 usage rules decided NOT to fill in now, with the reason and the stage that closes it. One row per item: an ID, what is missing, where it shows, why it is deferred, the level of the system that closes it, the priority, and who closes it (IDs, levels and priorities added at Stage 09 Step 6; the priorities were proposed and accepted by the owner). Closed by Stage 09 Step 1 and removed: the selection trigger (narrowed to `.theme .check:checked`) and the warning band on a raised surface (usage rule R5); both are in `docs/decisions.md`. Closed by the owner on 2026-11-26 and removed: the avatar stays 28px, and the action bar keeps its alignment at the start; both in `docs/decisions.md`, Stage 09 Step 2. Shown in full,
every section, on `design/kit/why.html`, section "System backlog"; `design/kit/overview.html` links there.*

*Internal document, English. No em dash anywhere in this file.*

| # | What is missing | Where it shows | Why it is deferred | Level | Priority | Who closes it |
|---|---|---|---|---|---|---|
| B-01 | The provenance list in colour on 3.6 | 3.6, grey | The component exists (`provlist.css`, built at Step 6 from the grey anatomy). 5.0 and 5.1 wear it since Stage 09 Step 5; painting 3.6 is the rollout's job | rollout | medium | Stage 12 |
| B-02 | The label/value gap in the provenance list | 3.6 (`<b>Type</b> Live connection`) | The grey draws only a word space; nothing to copy, so the page marks it `[?]` | component | low | Stage 12, when 3.6 is painted |
| B-03 | Whether the links in the provenance list wear `.link` | 5.0, 5.1 | The grey draws a bare `<a>` in primary ink with the browser's underline; `.link` would remove the underline, which the grey never asked for | component | low | Stage 12 |
| B-04 | `.notice--error` on its screen | 3.4 Connect Intercom, "Authorization failed" (`wireframes/connect-intercom.html:50`) | The grey draws the failure as a plain notice with no tone | rollout | medium | Stage 12 puts the modifier on |
| B-05 | `.field-err` drawn on a screen | 1.0 Log in, 1.2 Reset (`wireframes/auth.html:21`, `auth-reset.html:20` name "errors on the field") | The state is named in the node but no grey page draws it | rollout, a state page | medium | Stage 12, as a state page of 1.0 and 1.2 |
| B-06 | Whether `.redacted` is used | 5.1 Evidence redacted | The inventory gives the snippet a redacted form; the grey 5.1 shows the redacted case as a notice plus a reason line, not as a mark in the meta line | component variant | low | Stage 12 decides; if 5.1 keeps the notice, the mark is deleted then |
| B-07 | The breakpoint: 600 or 820 | the app header, the bottom tabs, the toolbar, the account shell | The grey contract switches at a 600px CANVAS (a container query on the stand); the colour layer at an 820px VIEWPORT. Both are written down, neither is wrong for its layer, and naming the breakpoints by what changes is that stage's first step | value (breakpoints) | high, the first step of Stage 10 | Stage 10, Responsive |
| B-08 | 3.6 is not a dialog | 3.6 Source manage | The inventory listed the dialog on 6.3 and 3.6 until Stage 09 Step 6, which corrected the row: the grey 3.6 draws its confirmation inline (`.src-confirm`), a block on one screen. Whether it stays inline (then `one-off.css`) or becomes a dialog content form is undecided; see also S6-2 | component variant, IA | medium | Stage 12 decides the form, with S6-2 |
| B-09 | "Primary" and "Sections" | the `aria-label` of the app header's nav and the bottom tabs: "Primary" on the four 2.0 screens and in the grey, "Sections" on the other 16 colour screens | Two names for one navigation; an interface string, and those belong to `voice/docs/microcopy.md` | microcopy | low | Stage 12, through microcopy |
| B-10 | `.legal-crumb` against `.breadcrumb` | 9.0, 9.1, 9.2 (grey) | Two classes for one job; the legal one is grey only | component | low | Stage 12, when 9.x is painted |
| B-11 | Where the phase strip stands on a screen | under the app bar on 2.1, 2.2, 6.1 and 6.3, under the breadcrumb on 3.2 (colour) | Stage 09 Step 1: usage rule R9 holds the count (one per screen); the placement differs from screen to screen and no rule fixes it yet | usage rule | medium | Stage 12, before the next screen with a phase strip is painted |
| B-12 | The rename map rows for the grey | 31 + 23 screens in `wireframes/` | `wireframes/` is never edited after Stage 05; the map is the input of the rollout. Step 6 added one row (`.acct-card-*` to `.cardrow-*`) | rollout input | high, the input of Stage 12 | Stage 12 |
| B-13 | The plan summary: plan name (`acct-plan-name`) and the account row's description zone used as a bare paragraph | 7.1 Plan and limits (`wireframes/account-plan.html:59-60,96`) | Step 9 dry run: no component, no inventory row; never put to the component or one-off question | component or one-off | medium | Stage 12, before 7.1 is painted |
| B-14 | The limits list: label against used/limit (`acct-limits`, `acct-limit-*`) | 7.1 (`account-plan.html:63-84`) | Step 9 dry run: neither a component nor a one-off. One-off on one screen, or a form of the provenance list | component or one-off | medium | Stage 12, before 7.1 |
| B-15 | The usage meter and its label: not in `one-off.css`; no near-limit or over-limit form, which IA names (`ia/docs/pages/account.md:38-39`) | 7.1 (`account-plan.html:87-88`) | Step 9 dry run: listed as a one-off in the Stage 07 inventory, declared nowhere in the system | component and its states | medium | Stage 12, with the 7.1 state pages |
| B-16 | The panel action row ("Compare plans", "Add seats" beside the meter) | 7.1 (`account-plan.html:90-93`) | Step 9 dry run: `.actionbar` is a screen's closing row; this one sits mid-panel. Fold or declare | component variant | medium | Stage 12; Stage 09 if the action bar gains a placement axis |
| B-17 | 7.1 strings with no microcopy row: the plan body, "This month", "Seats", "Free plan, for reference", the five limit labels, the meter label | 7.1 | Step 9 dry run: the August rebuild delta logged values and actions, not these lines | microcopy | medium | Stage 12, through microcopy |
| B-18 | Auth error strings: invalid email, wrong password, expired reset link, SSO failure | 1.0 log in and reset (`ia/docs/pages/auth.md:32`) | Step 9 dry run: the form exists (`.field-err`), the copy does not; `field.html` carries a `[?]` | microcopy | high: 1.0 has no error copy | Stage 12, through microcopy, with the `.field-err` row above |
| B-19 | A form-level message inside the auth card (SSO failure, expired link); the danger band on `--bg-surface` is unmeasured | 1.0, all three states | Step 9 dry run: not a field error; `.notice--error` in the card or another form is undecided | component form | medium | Stage 12, with the 1.0 error states; contrast measured then |
| B-20 | The auth page title: the system has only `.auth-h2`, the grey has an `h1` and a step title | 1.0, all three states | Step 9 dry run and the reader: a copied 1.0 would have no `h1`. A title form for the card, or `.h1` from the screen head | component form | high: a copied 1.0 has no h1 | Stage 12, before 1.0 is painted |
| B-21 | The legal document title size | 9.0, 9.1, 9.2 (`wireframes/security.html:41`, 24px in grey) | Step 9 dry run: `legal-doc.css` declares no title; a value, so a decision | value | low | Stage 12, when 9.x is painted |
| B-22 | The app footer has no form with links; IA asks for the full marketing footer on 9.x | 1.0 and 9.x public footers | Step 9 dry run: `app-footer` is one non-interactive line. The target size of a footer link is undecided | component variant, usage rule | medium | Stage 12 (the variant), Stage 09 (the 44px rule for it) |
| B-23 | Legal strings with no rows: the 9.1 and 9.2 crumbs, "On this page", the short TOC labels, "More:" and the 9.1 and 9.2 related links | 9.x | Step 9 dry run | microcopy | low | Stage 12, through microcopy |
| B-24 | The 10px micro step: group headings, tags, source stat labels, account section titles, bottom tab labels; the cite chip at 10.5px | every app screen; the bottom tabs are the most seen | Step 9, `/impeccable audit`: under the detector's 11px floor for functional text. Not a WCAG threshold: the micro step was decided at Stage 07, uppercase and tracked. Owner: backlog | value (type scale) | medium | **returned open by Stage 10 Step 6 (D18):** a fluid curve cannot lift it, because its low end at 360 is the Stage 08 scale and 360 moves by 0 pixels. Raising the micro step is a change of value on the scale itself, for the owner, at the latest before Stage 12 rolls it onto every screen. Stage 10 made it follow the reader's font size (rem, D1) |
| B-25 | Line measure past about 80 characters at 1440 | the warning band on 6.2 (about 165), the notice on 5.1 (about 170), `.reason` (120), the method note and lede on 6.4 (109, 92), the raw item's quote on 5.0 (about 108: it reads `--measure-prose`, 92ch, where S5-1 asked for 65 to 75; added at Stage 09 Step 6) | Step 9, `/impeccable audit`. The measure is a container question, not a token | layout (container) | medium | **closed 2026-11-27, Stage 10:** every named line reads `--container-text` (52ch): the notice, the raw item's quote (round 2), `.reason` (round 3), the 6.4 lede and method note (Step 6, D3) |
| B-26 | One word alone on the last line | 0.0 trust list and a section heading, 3.2 file line | Step 9, `/impeccable audit`, advisory: `text-wrap: pretty` or `balance` as a system rule | usage rule | low | **not taken at Stage 10** (owner, Step 4, round 3): a typesetting rule, not a width answer; open |
| B-27 | A sticky contents rail on desktop | 9.x | Step 9: IA asks for a sticky left rail; grey and system draw one in-flow box | layout | low | **closed 2026-11-27, Stage 10 Step 4, round 3:** `.legal-body` in `legal-doc.css`, a sticky 13rem rail from a 46rem place; the prose reads `--container-text`. 9.x takes it in the wide public column (Stage 12) |
| B-28 | 404, 500 and maintenance: do they take `.state` unchanged | 8.0, 8.1, 8.2, grey only | Step 9, the reader: the state page says "grey only" and nothing more | rollout | low | Stage 12, when they are painted |
| B-29 | May the theme card stand on a second screen | 6.1, 6.4 (the IA claim, `inventory.md`, Findings) | Step 9, the reader: the page calls 2.0 "the declared exception" and the owner question from Step 2 is still open | the owner | medium | the owner, at Stage 09 |
| B-30 | "Sign out" in IA, "Log out" in microcopy | 7.3 (`ia/docs/pages/account.md:48`) | Step 9: microcopy owns the string, the IA page is synced to it | microcopy | low | Stage 12, through microcopy |
| B-31 | `microcopy.md` is per-screen rows plus a was/now log, not the unique-lines table with a "screens" column that `CLAUDE.md` describes | `voice/docs/microcopy.md` | Step 9: either the rule or the file changes. The rollout is its first heavy reader | rule against a file | high: before the first string is placed | Stage 12, before the first string is placed |
| B-32 | SOC 2 Type II: planned in year 1 or year 2 | 9.2 heading, `ia/docs/pages/footer.md:16`, `microcopy.md:384` say year 2; `CLAUDE.md` says year 1 | Step 9: a fact about the company, with no source in `research/`. Not verified | the owner (a fact) | medium | the owner |

## Stage 09 Step 5: what the first screen built from the system could not find

*5.0 Evidence source and its state 5.1, assembled from `design/system/index.css` alone, with no
style on the screen and nothing added to the system on the way. What was missing is listed here
and NOT drawn in by hand; the screen shows what the existing parts make of it. Found by the
assembly and by `/impeccable critique` (two isolated assessments, a design review and the
detector). Columns as Stage 09 asks: what is missing, what it was needed for, the level of the
system that closes it, the priority. What to close and when is the owner's call.*

| # | What is missing | What it was needed for | Level | Priority |
|---|---|---|---|---|
| S5-1 | A raw item: one feedback item standing alone in full, meta above the quote with its own gap, the quote at a reading step larger than a list row, a leading hairline, a measure of about 65 to 75 characters. Not a link and no hover | 5.0, and the meta line of 5.1. Assembled from the snippet's parts (`.snippet-meta`, `.snippet-quote`) without the strip, the meta lands 0px above the quote, and the quote is 13.5px under a 22px generic title: the customer's words are smaller than "Feedback item" on the one screen whose job is the quote (`ia/docs/pages/evidence.md:50`, "readable in a meeting") | component (molecule: a new one, or a non-link form of the snippet) | **closed 2026-11-26 by the owner:** the raw item, `components/rawitem.css` and `kit/rawitem.html`, five things; 5.0 and 5.1 moved onto it |
| S5-2 | A done state for a copy action, announced in a live region, and its string ("Copied", or "Quote copied with its citation"); and what is copied: the quote alone, or the quote with source, date, segment and a link back | "Copy quote" on 5.0 changes nothing visible; "Copy" on 6.3 has the same gap. A bare quote pasted into a slide breaks "traceable or it does not exist" the moment it leaves Sift | component state (button), microcopy, IA (the payload in `ia/docs/pages/evidence.md`) | **closed 2026-11-26 by the owner:** the done form on `kit/button.html` (content, no new style), "Quote copied" and "Link copied" in `microcopy.md`, the payload (quote plus its chain) in `ia/docs/pages/evidence.md` and `ia/evidence.html`, a status region on 5.0 |
| S5-3 | The theme's confidence where 5.0 names the theme: a provenance line form "theme link plus `.conf`", and its string ("Supports theme: Onboarding is confusing, n=42 · citation 1") | the IA's defend-live surface is "n=X plus the verbatim quote" (`ia/docs/pages/evidence.md:50`); the screen has the quote and no n=X, so the count must be remembered from 4.0. Usage rule R7 covers only `.theme` rows and heads, so it did not catch this; whether R7 widens to any theme named as a claim is a decision on D2's reach | component content form (provenance list), microcopy; the owner for R7 | **closed 2026-11-26 by the owner:** R7 widened to provenance lines; the provenance list's prose form carries `.conf` (no new style); the two lines in `microcopy.md`; 5.0 and 5.1 show n=42 |
| S5-4 | An unresolved form of the citation marker and of the snippet, and its string | 5.1 says citation 7 "is flagged as unresolved" and "Sift flags it", but the flag shows nowhere: on 5.1 the marker is the same cyan as a resolved one, and 4.0 has no unresolved mark. Also "the theme still stands on its other evidence" could be a count ("its other 41 items") | component state (citation, snippet), microcopy | medium |
| S5-5 | The breadcrumb's narrow form: a back chevron plus the theme name at 360 | `ia/docs/pages/evidence.md:37` asks for it; the breadcrumb has one form, and the three-level chain fits at 360 today only because the theme name is short | component variant (breadcrumb) | **closed 2026-11-27 by the owner (option A), Stage 10 Step 4, round 3:** the narrow form under the 360 frame, `@container (width < 22.5rem)`; 360 keeps the full chain |
| S5-6 | One edition of the 5.0 author line | `microcopy.md:255` reads "Author: redacted", its own rewrite log at `:500` reads "Author: not shown"; the screen follows the grey and the log. Two editions of one line | microcopy | low, Stage 12 |

**Not rows, and why.** The closing actions were first put in a plain block on the claim that no
component existed; `.actionbar` is that component, so it was an assembly error and was fixed on
the screen. 5.1's `h1` is the state's title, which usage rule R6 forbade outside 8.0 to 8.2: the
rule was too narrow and was widened in `architecture.md` (5.1 is a screen whose whole content is
the state). The 10px section label and the 5.1 notice's line length are already rows above (the
micro step, the line measure). The theme named four times on 5.0 and the missing previous / next
item are structure, owned by IA and the grey, and are left to the owner as questions.

## Stage 09 Step 6: what the reader could not find

*A subagent with a clean context built 3.6 Source: manage from the system's pages alone (Stage 09
Step 6). Two of the places it could not answer are gaps in the system, not in its pages. Columns as
in Step 5.*

| # | What is missing | What it was needed for | Level | Priority |
|---|---|---|---|---|
| S6-1 | A note that explains a section, a short paragraph under a `.group-t--section` heading | 3.6, twice in the grey (`.src-note`): "Pull the history from Intercom again..." and "Disconnecting stops the live sync...". No component page offers a body paragraph under a section heading; `.sub` belongs to the screen head, `.actionbar-note` to the closing bar | component, or one-off if 3.6 stays its only screen | medium, Stage 12 when 3.6 is painted |
| S6-2 | A destructive action that is itself the confirm: filled or outline, and whether a danger emphasis exists | 3.6, "Disconnect Intercom". `button.html` and `dialog.html` cover a destructive action held apart from the primary one (`.u-apart`, 6.3), not one that is the primary. The grey draws it filled | component variant (button), the owner | medium, Stage 12 with B-08 |


## Stage 10: what the width audit named and the stage did not close

*Stage 10 Step 6, the idle check from the audit side and the owner's decisions. Columns as in
Step 5.*

| # | What is missing | What it was needed for | Level | Priority |
|---|---|---|---|---|
| R10-1 | A product still for the 0.0 hero: the right column of the wide hero | 0.0 at 600 and up, audit row "hero in two columns" from `ia/docs/pages/home.md:51` ("copy left, product still right"). Neither the grey nor the colour copy has the still, so the hero stays one column with its copy at the measure (N3, the owner's decision A) | visual asset, then a 0.0 one-off layout | medium, Stage 12 or a visuals pass |
| R10-2 | The "Why this order" field beside the list shows its three rows | 6.1 and 6.2 from a 55rem place (N4): at 20rem the owner's rationale runs about six lines, so three show and the rest scrolls. A taller field would move 360 (`rows` is markup), so it was not done here | component variant (textarea) or the screen's `rows` | low, Stage 12 |
| R10-3 | Aligning the group heading with its rows at 360 | 8 grouped-list screens: at 360 the heading's text stands at 16px, the rows' at 8, the drift of the phone kept for the 360 promise (round 4). Aligning it moves 360 by 8px on 8 screens | value (pattern padding), the owner | low |

## Stage 11: states the motion inventory needs

*Stage 11 Step 1, `docs/motion.md` section 2. Motion lands on states that exist; these moments have
a job (CONNECTION or STATUS) but the state they move between is not drawn in the grey or in the
system. The owner's decision, 2026-11-28: none is drawn at this stage. A state that first appears in
a wireframe or on a colour screen is an IA defect, so each is closed upstream in IA and then by the
system, not invented by the motion. Priorities proposed at Step 1. Columns as in Stage 09 Step 5.*

| # | What is missing | What it was needed for | Level | Priority |
|---|---|---|---|---|
| A11-1 | The open filter panel under the compact toolbar | 2.0 below the toolbar's 39rem place: "Filter" opens a panel no file draws, so at 360 the button leads nowhere (moment C2, CONNECTION) | IA state, then component (toolbar) | high |
| A11-2 | "Load more": the appended rows and the busy foot | 2.0 "Load 6 more themes", 4.0 "Load 36 more items" (moment C3, CONNECTION); the list foot is still a candidate pattern on two screens | IA state, then pattern | medium |
| A11-3 | The "arrived" form of an evidence row reached from a citation chip (`:target`) | 4.0, 4.1: the chip scrolls to `#e1`, the row never says it is the one (moment C4, CONNECTION; the reference in table C waits for it) | component state (snippet) | medium |
| A11-4 | The 6.3 dialog over its underlay | 6.1, 6.2 to 6.3: today the dialog is its own page, so it cannot come from its button (moment C5, CONNECTION) | IA, then organism state (dialog) | medium |
| A11-5 | A theme picker for "Add themes" | 6.1, 6.2: the chip opens nothing in any file, and the register has no owner for it (moment C6, CONNECTION) | IA block, then component | medium |
| A11-6 | The 6.2 notice band's "before" form | 6.2: the warning band exists only already shown (moment C7, CONNECTION) | IA state | low |
| A11-7 | The collapsed form of the inline disconnect confirm | 3.6: the confirm is drawn permanently open (moment C8, CONNECTION); tied to B-08 and S6-2 | IA state, one-off | low |
| A11-8 | The delete-account confirm, inline or dialog | 7.2: "You will be asked to confirm" with no confirm drawn (moment C9, CONNECTION); tied to S6-2 | IA state, then component | medium |
| A11-9 | A busy state of the Button | 3.6 "Re-import from Intercom", 3.3 the approval wait, 7.2 "Export data", and the Form's submitting `[?]` (moments S6, S7, S9, STATUS) | component state (button) | medium |
| A11-10 | The CSV uploading state | 3.2: the page draws the file already parsed (moment S8, STATUS) | IA state, one-off | low |
| A11-11 | The dragging state of the composer row and its handle | 6.1, 6.2: dragging is `[?]` in the register | component state | low |
| A11-12 | The "Synced" form of a source row | 3.0, 3.5: "Syncing" and "Sync failed" are drawn, the good resolution is not (moment S5, STATUS) | content state (source row, tag) | low |
| A11-13 | A phase strip that advances inside one document | 2.1 to 2.3: each step is its own page, so the step change (moment S2, STATUS) arrives with its document; a live advance while the page stays is not drawn (Stage 11 Step 6) | component state (phase strip) | low |

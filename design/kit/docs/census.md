# Control census - Sift

*Which version: a record of the system before the redesign (v2.0), measured three times, the last on 2026-12-05 to 2026-12-07 over 40 pages. It does not describe the screens of today.*

*Stage 08 Step 1, part B. Not read out of the code: measured in a browser with
`getComputedStyle` on every control of every colour screen, at two viewports. The file says what
a class declares; this says what the pixel actually is, and the difference between the two is
where the drift lives.*

*Internal document, English. No em dash anywhere in this file.*

---

## Measurement before the system (Step 1)

**Corpus.** 22 colour screens (all of `design/*.html` except the hub), each at **360px and
1440px**. The 360 is measured and not intended: `document.documentElement.clientWidth === 360` was
asserted on every page before anything was read, and `scrollWidth > clientWidth` was taken beside
it as the horizontal-scroll flag. Both viewports are walked because four controls in this product
exist in one width only: the header tabs and the full filter row above 820px, the bottom tabs and
the compact filter below it.

**What counts as a control.** `a[href]`, `button`, `input`, `select`, `textarea`, `label`,
`[role=button]`, `[onclick]`, or an element introducing `cursor: pointer` that its parent does not
have. The last clause is what catches a div pretending to be a button; there are none in this
product.

**What was taken.** For each control: font size, weight and family, all four paddings, radius,
border width and colour, background, text colour, transform and box-shadow, plus its rendered
box. Everything was captured first and folded afterwards, so that no property could be lost to
the key it was grouped by.

**478 controls captured** across the two viewports.

---

## 1. Drift inside a family

*More than one value on one property is a candidate for drift, not a variant, until the axis in
`inventory.md` that produces it is named. The table names the axis for every row.*

| Family | Controls | Property | Values | The axis, or the defect |
|---|--:|---|---|---|
| `btab` | 80 | bc | rgb(134, 143, 153) x60, rgb(51, 196, 204) x20 | same, and border-color here is currentColor, not a drawn border |
| `btab` | 80 | col | rgb(134, 143, 153) x60, rgb(51, 196, 204) x20 | rest against active. Declared state axis |
| `(unclassed <a>)` | 72 | fs | 13.5px x42, 12.5px x12, 12px x10 | unclassified, see below |
| `(unclassed <a>)` | 72 | fw | 400 x64, 590 x8 | unclassified, see below |
| `(unclassed <a>)` | 72 | pad | 0px 12px 0px 12px x42, 0px 0px 0px 0px x30 | unclassified, see below |
| `(unclassed <a>)` | 72 | r | 6px x42, 0px x30 | unclassified, see below |
| `(unclassed <a>)` | 72 | bc | rgb(134, 143, 153) x62, rgb(234, 238, 242) x10 | unclassified, see below |
| `(unclassed <a>)` | 72 | col | rgb(134, 143, 153) x62, rgb(234, 238, 242) x10 | unclassified, see below |
| `btn--ghost` | 52 | fs | 13.5px x46, 15px x6 | medium against large. Declared size axis (.btn--lg) |
| `btn--ghost` | 52 | pad | 0px 16px 0px 16px x46, 0px 22px 0px 22px x6 | medium against large |
| `btn--ghost` | 52 | ff | Inter x44, Arial x8 | **DEFECT. 8 of 52 render in Arial.** .btn--ghost never declares font-family, and a button does not inherit one. The same class on an <a> renders in Inter |
| `check` | 24 | bc | rgb(58, 68, 76) x14, rgb(51, 196, 204) x10 | unchecked against checked |
| `check` | 24 | bg | rgb(30, 37, 43) x14, rgb(51, 196, 204) x10 | unchecked against checked. Declared state axis |
| `input` | 20 | fs | 12.5px x12, 22px x4, 13.5px x4 | base against .input--dense against .input--title. Declared variants |
| `input` | 20 | fw | 400 x16, 590 x4 | .input--title carries the heading weight, by declaration |
| `input` | 20 | pad | 9px 32px 9px 10px x10, 11px 12px 11px 12px x6, 2px 0px 6px 0px x4 | the same three variants |
| `input` | 20 | r | 6px x16, 0px x4 | same |
| `input` | 20 | bc | rgb(58, 68, 76) x16, rgb(234, 238, 242) x4 | same |
| `input` | 20 | bg | rgb(21, 26, 31) x16, rgba(0, 0, 0, 0) x4 | .input--title is borderless and groundless by declaration |
| `input` | 20 | ff | Inter x18, IBM Plex Mono x2 | .input--mono, declared at the Stage 07 critique |
| `acct-nav-link` | 12 | bc | rgb(134, 143, 153) x10, rgb(234, 238, 242) x2 | rest against current |
| `acct-nav-link` | 12 | bg | rgba(0, 0, 0, 0) x10, rgb(11, 14, 17) x2 | rest against current. Declared state axis |
| `acct-nav-link` | 12 | col | rgb(134, 143, 153) x10, rgb(234, 238, 242) x2 | rest against current |
| `chip` | 12 | bc | rgb(38, 45, 52) x8, rgb(58, 68, 76) x4 | off against on |
| `chip` | 12 | bg | rgb(21, 26, 31) x8, rgb(30, 37, 43) x4 | off against on. Declared state axis |
| `chip` | 12 | col | rgb(134, 143, 153) x8, rgb(234, 238, 242) x4 | off against on |

**Everything above is a declared axis except one row, and that row is the whole reason this
census is taken in a browser.** `.btn--ghost` and `.chip` are complete declarations rather than
modifiers of `.btn`, and neither sets `font-family`. On an `<a>` the font is inherited from the
body and the control looks right; on a `<button>` the user agent's own default wins and the
control renders in Arial. Reading the stylesheet shows nothing. The count: 8 ghost buttons and 9
chips, on 7 screens.

The same clause reaches the checkbox, where it is invisible: an `<input type=checkbox>` has no
text, so its Arial does not render. It is fixed at the same time and for the same reason.

**Transform and box-shadow: one value each, across all 478 controls.** Nothing in this product
moves or lifts on interaction, which is the calm the language signed up for, and it is worth
recording as a measured fact before Stage 11 starts adding motion.

---

## 2. One job, several forms

| Job | Forms measured | Verdict |
|---|---|---|
| Primary action | `.btn` on 36 controls, one size, one padding, one radius, one ground | One form. Nothing to consolidate |
| Secondary action | `.btn--ghost` on 52, two sizes by the declared axis, plus the Arial defect above | One form plus one declared size. The typeface is a defect, not a form |
| A text action | `.link--action` on 2 (Clear filters) | One form, folded at Stage 07 from the old `.clear` |
| Bare action | `.btn--bare` on 4 (Load more) | One form |
| Row that opens something | `.snippet` 24, `.cardrow` 6, `.theme-main` 12, `.brief-title` 4 | **Four classes for one job**, and they are four components by anatomy rather than four forms of one: the evidence snippet is a quote, the card row is a title and a line, the theme main is a label plus a quote plus provenance, the brief title is a title with a widened hit area. Kept apart, and the reason recorded so it is not re-opened at Step 2 |
| Icon-only action | `.btn--icon` on 14 | One form |

---

## 3. Control without a form

*The VARIANTS column of `design/kit/docs/inventory.md` was read from all 38 wireframes. This is
that column minus what is actually drawn on the seven painted screens. Long by construction: the
colour layer is a sample of 7 screens plus 2 seeds out of a product of 38.*

| Component | Form declared in the inventory | Drawn in colour? |
|---|---|---|
| Button | disabled | No. The kit declares `[disabled]`, and no screen carries one. **Kept**: the state is real and Step 5 has to show it |
| Text input | error, focus | Error is drawn on 3.2. Focus is a state and cannot be drawn at rest; Step 5 shows it as a snapshot |
| Field label | visually hidden | Drawn on 6.1 |
| Filter chip | on | Drawn on 2.0 and 4.0 |
| Confidence | low signal | Drawn on 2.0, 4.1, 6.2 |
| Citation marker | static, linked | Both drawn, on 6.4 and 4.0 |
| Status tag | alert | Drawn on 3.5 |
| Avatar | 40px on the identity block | Drawn on 7.0 |
| Icon slot | 4 sizes | 3 of 4 drawn. The 17px numbered circle of the phase strip is drawn; the 26px marketing one is drawn on 0.0 |
| Theme card | hover, selected, clamped quote | Selected and clamped are drawn. Hover is a state, snapshot at Step 5 |
| Source row | syncing, failed | Both drawn on 3.0 and 3.5 |
| Evidence snippet | redacted | **Not drawn.** 5.1 is not in the sample. The class exists in the kit |
| Auth card | form, value, sent | **Not drawn.** 1.x is not in the sample. All three classes exist in the kit |
| Legal document | the whole organism | **Not drawn.** 9.x is not in the sample. The classes exist in the kit |
| Dialog | confirm with a destructive action apart | Drawn on 6.3, and 3.6 is not in the sample |
| Marketing page shell | the whole organism | Drawn on 0.0 |

**Nothing here is a defect.** Every undrawn form has a class in the kit already, because the kit
was built from the inventory of the whole product and not from the painted sample. What the list
is for is Step 5: each of these has to appear on its component page, or the next person to build
that screen will invent the form again.

**Verified before it was believed.** A control that is hidden by a state rather than absent is
not a finding. Every row above was checked against `kit.css`: all of them are declared. Nothing
was withdrawn.


---

## Measurement after the system (Step 6)

**The same instrument, the second time.** The same 22 colour screens at 360 and 1440, the same
definition of a control, the same properties. One difference in the setup: every screen was
rendered twice, A as shipped on `kit.css` and B with `kit.css` replaced by
`design/system/index.css`. The prototype panel was excluded from both. B is "after the system": the
product as it will look at Step 8 once `kit.css` is deleted, measured before that happens. The
script is `census2.js`, kept beside the Step 6 report (scratchpad); its rows are copied here.

**478 visible controls, the same count as Step 1.** 0 horizontal scroll at 360 under the system
alone, 0 console errors.

### The numbers, before and after

| | Step 1 (kit.css) | Step 6, first pass (system alone, before the fixes) | Step 6, after the fixes |
|---|--:|--:|--:|
| Control families (first class) | not recorded `[?]` | 23 | 23 |
| Rows with more than one value on one property | 26 | 28 | 27 |
| Rows that are a defect rather than a declared axis | 1 (Arial on a `<button>`) | 1 + the missing one-offs | **0** |
| Classes worn on a screen and declared nowhere in the system | n/a | 31 | **0** |
| Icons drawn as a stroke | 145 of 145 | 0 of 145 (40 of 40 measured on 6 screens rendered filled) | 145 of 145 (40 of 40 measured) |
| "Control without a form" rows still open | 16 listed, all closed at Step 2 | 1 (the provenance list) | **0** |

**Folded:** the one defect row of Step 1 is closed: no control renders in Arial. The new rows are
the large size of the filled button on 0.0 (a declared axis; Step 1 recorded `.btn` as 36 controls
of one size and the measurement now finds 42 with 6 large ones, and why Step 1 missed them is
`[?]`, because its script is not in the repo) and four sizes on the unclassed links instead of
three (the trust links on 0.0 at 14px, which Step 1's row does not list). Every remaining
multi-value row is a declared axis, as at Step 1.

### The three lists, as found (before any change)

**1. Missing in the system.**
- The `.ic` base rule: 145 icons.
- `.list`: 14 uses.
- The provenance list, a component with no colour form.
- 31 one-off classes on 0.0, 3.2, 4.0, 4.1 and 6.3.
- `.summary`, `.titlerow` and `.block`.
- `.src-map`, declared nowhere at all.

**All closed at Step 6**, see `tokens-audit.md`, "Moved onto system classes (Step 6)".

**2. Screens drawing past the system.** 0 `style=`, 0 `<style>` and 0 old names on the 22 screens.
The rename map was already executed for the colour layer at Stage 07; its rows stand for Stage 12
over `wireframes/`. One local name was found and moved: `.acct-card-t/-d` became
`.cardrow-t/-d`. The contextual rules inside one-offs (`.src-drop .iconslot`, `.src-map-row .input`
and the like) are layout on a block's own children and moved with their blocks.

**3. Classes nobody wears.** Counted in two corpora: the colour sample, then `wireframes/`.

| Class | Sample | wireframes/ | Verdict |
|---|--:|---|---|
| Auth card, 8 classes | 0 | 1.0, 1.1, 1.2 | waits for the rollout |
| `.field` | 0 | 10, on 4 screens | waits for the rollout |
| `.form` | 0 | 5 forms, on 4 screens | waits for the rollout |
| Legal document and Legal TOC | 0 | 9.0, 9.1, 9.2 | waits for the rollout |
| `.field-label-row` | 0 | 1 (1.0) | waits for the rollout |
| `.u-full` | 0 | 6 (the auth buttons) | waits for the rollout |
| `.notice--error` | 0 | 1, drawn as a plain notice on 3.4 | waits; backlog |
| `.field-err` | 0 | 0 drawn; named in the states of 1.0 and 1.2 | waits; backlog |
| `.link--muted` | 0 | 0 by class; **26 by form**: the inventory's 88 unclassed links include the footer and legal columns in secondary ink | waits for the rollout. **Withdrawn on verification:** the Step 6 report proposed deleting it on a class grep; `link.html` and the inventory count the form, not the class |
| `.redacted` | 0 | 0 | kept; backlog: 5.1 draws the redacted case as a notice, and Stage 12 decides whether the mark is used |
| `.appframe` | 0 product | stand only | moved to `design/kit/_page.css` |

### Found by the same measurement

The toolbar on 4.0, 4.1, 6.1 and 6.2 at 360. The evidence chips sat in `.toolbar-full`, which hides
at 820 and below, and these screens have no compact twin, so at 360 the controls vanished: on
4.0 the toolbar was 33.75px tall with nothing but a heading and the sort note. The grey draws them at
every width. Closed at Step 6 with the row form `.toolbar-row`.

After the fixes, the only differences B shows against A on any element are named in
`tokens-audit.md`:
- the Step 4 control boundary, with its corrected "was";
- the chip's on border;
- the control font inheritance;
- the citation chip hover;
- the toolbar row at 820 and below.

Two more differences show in the computed style, and neither has a pixel.
- The avatar's `color` goes from the user agent's link blue to the page ink (`a { color: inherit }`
  in `base.css`). The avatar has no text.
- The sort note's auto margin follows the width of the chips beside it.

---

## Measurement over the whole product (Stage 12 Step 5)

**The same instrument, the third time, and the first over the whole product** (2026-12-05). Stage 08
measured twice, both times on the colour sample of 22 pages; the rollout has painted the rest, so
the product the instrument now sees is complete. The instrument is in the repo this time:
`scripts/rollout/census.js` captures, `scripts/rollout/census-fold.js` folds. The Stage 08 scripts
lived in a scratchpad, which is why the Step 6 report could not say why Step 1 missed the large
buttons; this one can be rerun.

**Two corpora, and they answer different questions.**
- **Colour**, the forms: `design/*.html` minus `overview.html` (the hub is about the product, its
  controls are not the product's): **40 pages**, the 20 screens with their state pages. Each at
  **360 and 1440**; `clientWidth === 360` asserted on all 40, 0 with `scrollWidth > clientWidth`,
  0 page errors. Only the product canvas is read (`.app`); the stand panel is outside it.
- **Grey**, the list of what must be clickable: `wireframes/*.html` minus `overview.html`, **37 pages**,
  the same instrument at the same two widths (canvas `.wf-app`). The VARIANTS column of
  `inventory.md` (Stage 07, all wireframes) is the list of forms; the grey pages, measured, are the
  list of controls page by page. Both were read.

**What counts as a control** is unchanged: `a[href]`, `button`, `input`, `select`, `textarea`,
`label`, `[role=button]`, `[onclick]`, or an element introducing `cursor: pointer` its parent does
not have. Captured first, folded afterwards. Folded by first class (families), by the accessible
text (jobs), by page (grey against colour) and by class (worn against declared). The style key of a
job: font size, weight and first family, the four paddings, radius, border width and colour,
ground, ink, underline. The box is left out: it is the content's.

### The numbers, three measurements

| | Stage 08 Step 1 | Stage 08 Step 6 | Stage 12 Step 5 |
|---|--:|--:|--:|
| Pages measured (colour) | 22 | 22 | **40** |
| Visible controls, both widths | 478 | 478 | **865** (445 at 360, 420 at 1440) |
| Control families (first class, or the unclassed tag) | not recorded `[?]` | 23 | 24 |
| Rows with more than one value on one property | 26 | 27 | 30 |
| Rows that are a defect rather than a declared axis | 1 | 0 | **0** |
| Typefaces on a control | Inter, Plex Mono, **Arial** | Inter, Plex Mono | Inter, Plex Mono |
| Transform and box-shadow values on a control at rest | 1 each | 1 each | 1 each |
| Classes declared in the system | n/a | n/a | 250 |
| Declared and worn on no page | n/a | 11 rows, all "waits for the rollout" | **3**, see list 3 |
| Worn and declared nowhere | n/a | 0 (31 before its fixes) | **1** (`.bc-sep`) |

**Every multi-value row is a declared axis.** The unclassed anchors (245) carry six sizes because
each takes its form from the component it stands in, by a declared descendant rule: the header tabs
(59, 13.5px, padded), the full site footer (40, 12.5px), the legal contents (30) and related links
(20), the breadcrumb (28, 12px), the compact footer (24, 11px mono), the 0.0 trust titles (8, 590);
in running text, the legal prose (30, 14 to 14.5px, the fluid legal step), the provenance list (4) and
the scope line (2) keep the browser's underline. The rest: current against rest (`btab`,
`acct-nav-link`), checked (`check`), on (`chip`), the large size on 0.0 (`btn`, `btn--ghost`, 6
each), and the input's declared forms (`--dense` on the 3.2 mapping, `--title` at the fluid 22 to
24px headline step, `--mono`).

### 1. One job, several forms

24 texts are worn by more than one class or style (the fold prints one row per text). Read one by
one, each is one of the first four verdicts below; read across them, they show one job in two forms,
which crosses texts (corrected 2026-12-07: this line said 25, counting that job as a text):

| Verdict | Texts | Why |
|---|---|---|
| A declared state | Synthesis, Sources, Briefs, Account; Profile, Plan and limits, Data and privacy | the current tab or nav item against the rest |
| The fluid step | the links inside the legal prose (cookies note, the three addresses) | 14px at 360, 14.5 at 1440: `--type-legal` |
| The role on its screen, as the grey draws it | Try again (filled on 2.3, 3.3, 3.5, 4.0 error, 8.1; outlined on 8.2), Import a file (filled on 3.4, outlined on 3.0, 3.5), Back to theme (outlined on 5.0, filled on 5.1), Continue | each one is `wf-btn` or `wf-btn--ghost` on the same grey page, one to one: the screen's one primary action (R1) decides, not the label |
| Different jobs that share words | Log in (submit, a link in the switch line, the 0.0 hero, the footer), Start free, Home (the 8.0 exit, the crumb, the related links), the legal page names (footer, related, trust title, prose), the 6.0 title link against the 6.1 title field | a button that submits and a link that goes are two jobs |
| **Two forms for one job** | **a link inside a sentence** | `.link` (primary ink, no underline until hover) on the 1.x switch line and 7.2, 14 controls on 7 pages; the browser's underline in the legal prose, the provenance list and the scope line, 36 on 6 pages. The same job, a link a reader finds inside a sentence, drawn two ways. It is the subject of backlog R12-7 (the `.link` is told from its sentence by colour alone, 2.81:1). **The owner decides** |

### 2. Control without a form

**Empty**, measured both ways.
- **Page by page.** Every control text of each grey page against the colour page of the same name,
  both widths: **0 grey controls missing from colour.** The differences are named: the grey prefixes
  the account nav with node numbers ("7.1 Plan and limits"), a wireframe annotation; 9.x carry the
  full site footer where the grey has the compact line (IA `footer.md`, backlog B-22); three state
  pages exist in colour only (`auth-error`, `auth-sso-error`, `auth-reset-expired`, backlog B-05).
- **By form.** Every control form of the VARIANTS column is drawn on a colour page: filled, outlined,
  bare, icon-only and large buttons; text, email, password and title inputs, the select, the
  textarea, the checkbox; the three label forms (plain, with a trailing link, visually hidden); the
  chip off and on; the linked citation; the list row link; the theme drill; the compact Filter.

**Found the other way, one control in colour that the grey does not have.** 3.5 (sync failed) offers
an Intercom card with "Connect" under "Available to connect", on the page where Intercom is the
connected source that is failing. The grey 3.5 dropped that card (`wireframes/sources-sync-error.html`,
the available group holds CSV and Zendesk only); the colour 3.5 is a Stage 07 page, built before the
contract, and kept the card of 3.0. A screen defect, so not a fix in the system: **the owner decides**
(proposed: a new agent builds 3.5 under the contract). The grey 3.0 itself offers "Connect" for an
Intercom it shows syncing; whether a connected source stays in that group is an IA question.

### 3. Classes nobody wears

250 classes declared in `design/system/` (components, patterns, one-off, base), comments stripped;
248 worn inside the product canvas of the 40 pages. **No component is unworn**: each of the 54
components and 2 patterns stands on at least one page (the counts are the register's Screens column
in `inventory.md`, rewritten from this measurement).

| Class | File | Pages | Verdict |
|---|---|--:|---|
| `.sprite` | `base.css` | 40 | **Withdrawn on verification**: worn on every page, by the icon sprite, which stands outside the canvas the instrument reads |
| `.link--muted` | `link.css` | 0 | Dead as a class. Its form (secondary ink, the ink on hover) is worn, by the footers, the legal contents and the breadcrumb through their own rules, never by this class; the 1.1 "Forgot?" link that might have taken it took `.field-label-link` (R12-6). **Removed by the owner**, 2026-12-07 (below) |
| `.redacted` | `snippet.css` | 0 | Dead. Backlog B-06 set the condition at Stage 08: "if 5.1 keeps the notice, the mark is deleted then"; 5.1 keeps the notice. **Removed by the owner**, 2026-12-07 (below) |

**Worn and declared nowhere, one class.** `.bc-sep`, the breadcrumb separator, on all 12 crumbs. It is
named in the comment of `breadcrumb.css` and on its kit page, and no rule reads it: the narrow form
hides separators by position. The rollout gate (`gate.sh`) collects declared classes from the system
files without stripping comments, so the name in a comment passed as a declaration. The owner
chose the rule (below), and the gate now strips comments before it collects the declared classes.

### Found by the same measurement

- **The register said more than the product, three times.** The phase strip stands on 2.1, 2.2, 3.2,
  6.1, 6.2 and 6.3 with its generating state; the register said 3.3, which neither the grey nor the
  colour draws (rollout Q-17, settled) and missed 6.3. The toolbar stands on 2.0, 4.0 with its states,
  6.1 and 6.2; the register's 3.0, 5.0 and 6.0 are drawn in neither corpus. The form stands on 7
  pages; `form.css` said no colour screen carried it.
- **Every "stands on" line was rewritten from this measurement**: the Screens column of the register
  (54 rows), the header of each component file, and the "Where it stands" section of each component
  and pattern page. The ones that still called a screen grey are listed in the rollout log, Step 5.

### The owner's decisions, and the measurement after them (2026-12-07)

"As you recommend", on every open item of the three lists and the backlog rows set for this step.
Each landed in the system first; the pages that had to change were rebuilt by NEW agents under the
contract, and one attribute was carried onto the rest mechanically.

| Item | Decision | Where it landed |
|---|---|---|
| List 1, a link inside a sentence (R12-7) | `.link` is underlined at rest, no hover change: the form the in-prose anchors already wore | `link.css`, `link.html`; an underline appears on the 7 `.link` (1.x, 7.2) |
| List 2, the 3.5 card | 3.5 rebuilt under the contract, as its grey draws it: no Intercom card under "Available to connect" | `sources-sync-error.html`, a new agent |
| List 3, `.link--muted` | removed | `link.css`, `link.html`, `kit.html`, `motion.html` |
| List 3, `.redacted` | removed (B-06) | `snippet.css`, `snippet.html`, `kit.html`, the kit register and overview |
| List 3, `.bc-sep` | its rule: `.breadcrumb .bc-sep, .breadcrumb [aria-current]` instead of every span in the crumb | `breadcrumb.css`; `gate.sh` and the contract's self-check strip comments |

**Measured again, the same two instruments, after the decisions and the rebuilds.**

| | Step 5, before | After the decisions |
|---|--:|--:|
| Visible controls, colour, both widths | 865 | **863**: the 3.5 card's "Connect", at 360 and 1440 |
| Texts in more than one form (list 1) | 24 | 24, the same rows: none is a defect |
| A link inside a sentence | 2 forms: `.link` 14 without an underline, 36 in-prose anchors with one | **1 form**: all 50 primary ink and underlined (`.link` 14, legal prose 30, provenance list 4, scope line 2) |
| Grey controls missing from colour (list 2) | 0 | 0; 3.5 and 7.2 now differ from their grey only by the 7.x nav numbers, a wireframe annotation |
| Classes declared in the system | 250 | **249**: minus `.link--muted` and `.redacted`, plus `.bc-sep` |
| Declared and worn on no page (list 3) | 3 | **1**, `.sprite`, withdrawn (outside the canvas) |
| Worn and declared nowhere | 1 | **0** |
| Page errors; overflow at 360 | 0; 0 | 0; 0 |

The rebuilds changed other counts, each recounted in its file header, kit page and register row:
`.btn--ghost` 43 to 42, `.iconslot` 14 to 13, `.src-card` 9 to 8 (the 3.5 card); `.acct-id` 2 to 1
(the Stage 07 7.2 carried an identity block its grey does not draw).


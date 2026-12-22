# Component inventory - Sift

*Stage 07 Step 2. The component list of the WHOLE product, read out of `wireframes/*.html` and
`ia/docs/sitemap.md`, not invented and not narrowed to the screens we are about to paint. Stage 08
reads three things from here: the **level** column (order of the CSS split, order of `@import`,
stand groups, assembly rounds), the **variants** column (the axis matrix on each component page),
and the **control without a family** list (the brief for the rollout).*

*Since Stage 09 Step 2 the inventory describes both levels of the system: the components, and at
the end the patterns built from them, "Stage 09 Step 2: the pattern register".*

*Internal document, English. No em dash anywhere in this file.*

---

## How this was read

**Corpus.** 37 product screens (`wireframes/*.html` minus `overview.html`, which is the hub and is
prototype chrome, not product) plus the global shell, which is not in the markup at all: the app
header, the bottom tabs and the app footer are injected by `wireframes/_nav.js` into the 27 screens
that carry a `data-wf` mount point. Reading the HTML alone would have missed all three, and they are
the most-used organisms in the product.

**Method, and what each half can prove.**

1. **Mechanical class census over the markup.** Every `class="..."` in all 37 files, with the
   `<style>` blocks stripped so a CSS selector is never counted as a usage. 248 distinct classes,
   124 of them on two or more screens. This half is exhaustive and exact, and it is what the
   "component = two or more occurrences" threshold is measured against.
2. **Control census in a browser at two viewports** (360px and 1440px), `synthesis.html` as the
   carrier, because it is the only screen holding all four viewport-conditional controls. A control
   is `a` / `button` / `input` / `select` / `textarea` / `label` / `[role=button]` / `[onclick]`, or
   an element introducing `cursor: pointer` that its parent does not have. Computed style, not
   declared rule.

**Where the second half was narrowed, and why that is safe.** The reason the course walks every
screen in both widths is that some controls exist in one width only. In this product that set is
closed and readable from the stylesheet: `wireframes/_wf.css` puts exactly four classes behind a
container query, `.wf-navtabs` / `.wf-tab` and `.wf-filter-full` (canvas 600px and up) against
`.wf-bottomtabs` / `.wf-btab` and `.wf-filter-compact` (below 600px). All four live on the etalon,
so both widths were walked there rather than 37 times. Everything else in the product renders
identically at both widths, which the container-query block proves by omission. This is a narrowing
of the walk, stated out loud, not a narrowing of the list: the class census behind it covers 100%
of the product.

**The `cursor: pointer` clause found nothing extra.** Every declaration of `cursor: pointer` in the
grey layer sits on an element that is already a `button`, an `a` or an `input`. There are no div
controls in this product.

---

## Level 1 - Atoms

> **Superseded: this is the Stage 07 census of the GREY layer, not the live spec.** It is kept as
> the record of what the wireframes drew when the kit was first read. The forms, values and levels
> in force live in "Stage 08 Step 2: consolidation" and "Stage 08 Step 5: the component register"
> below, in `design/system/components/`, and on each page of `design/kit/`. Where a row here
> disagrees with them (a radius, a size, a state that became a variant), they win. Added at
> Stage 08 Step 9, after a clean-context reader took this table for the spec.

*Contains no other kit component.*

| Component | Level | Variants (axes x values, occurrences / screens) | Screens | States | Photo |
|---|:--:|---|---|---|:--:|
| **Button** | 1 | **Emphasis:** fill 25 occ / 22 scr (`wf-btn`) · outline 30 occ / 21 scr (`wf-btn--ghost`) · bare 3 occ / 3 scr (`wf-clear`, `wf-loadmore`). **Content:** label only 55 occ · icon only 13 occ (`wf-remove` 7, `wf-theme-drill` 6). **Size:** medium 58 occ (44px, 12px) · large 11 occ (13px, marketing CTA rows on 0.0 only). Width is not an axis: full-width `wf-auth-btn` and the mobile head action are the same button. | 30 screens | rest, hover, focus, disabled `[?]` (no disabled button exists in the grey layer) | No |
| **Text input** | 1 | **Type:** text 2 · email 4 · password 4 · title-inline 2 (`wf-titleinput`, borderless with a dashed underline). All 44px min-height. | 1.0, 1.1, 1.2, 3.2, 6.1, 6.2, 7.3 (corrected at Stage 08 Step 9: was 7.0, 7.1) | rest, focus, error (`wf-notice` beside the field on 3.2) | No |
| **Textarea** | 1 | one form, `resize: vertical` | 6.1, 6.2 | rest, focus | No |
| **Select** | 1 | one form. Present once, in the CSV column mapping | 3.2 | rest, focus | No |
| **Checkbox** | 1 | one form, 24px, native with `accent-color` | 2.0, 7.2 | unchecked, checked | No |
| **Field label** | 1 | **Content:** label only 10 occ · label plus a trailing link 2 occ (`wf-label-row` with "Forgot?") · visually hidden 2 occ (`wf-vh`) | 1.0, 1.1, 1.2, 3.2, 6.1, 6.2 | rest | No |
| **Filter chip** | 1 | **State:** off 8 occ / 5 scr · on 4 occ / 3 scr (`is-on`, reads its value instead of "all"). **Content:** label plus count 9 occ (`wf-chip-count`) · label only 3 occ. Pill radius 22px, 44px tall | 2.0, 3.0, 4.0, 5.0, 6.0 | off, on | No |
| **Confidence indicator** | 1 | **Content:** count only 6 occ · count plus low-signal badge 3 occ. Canonical, owner 2.0. Not colour-only: the count and the badge word carry the meaning | 9 screens (2.0, 4.0, 4.1, 6.1, 6.2, 6.4, 0.0) | strong, low signal | No |
| **Low-signal badge** | 1 | one form, uppercase micro tag | 4.1, 6.2, 6.4 | present or absent | No |
| **Citation marker** | 1 | **Behaviour:** static index 6 occ (`wf-cite`, inside the public document) · linked chip 6 occ (`wf-citechip`, resolves into the evidence list on 4.0) | 4.0, 4.1, 5.0, 5.1, 6.4 | rest, hover (linked only) | No |
| **Status tag** | 1 | **Merged from three classes with identical anatomy** (`src-status`, `brief-status`, `wf-draft`): a micro uppercase outlined tag carrying one word of state. **Value:** source status 4 occ · brief status 2 occ · draft marker 2 occ (recounted on the grey at Stage 09 Step 6). **Emphasis:** normal · alert 1 occ (`is-alert`, dashed border, so a failed source cannot read as a healthy one) | 3.0, 3.5, 6.0, 6.1, 6.2 | normal, alert | No |
| **Rank number** | 1 | one form, tabular numerals | 2.0, 6.1, 6.2, 6.4 | rest | No |
| **Avatar** | 1 | **Size:** 26px in the app bar 27 occ · 40px on the account identity block 1 occ. The small one reads at 26px and is hit at 44px through a transparent `::after` overlay | 27 screens plus 7.0 | rest | **No, by decision** |
| **Icon slot** | 1 | **Size / shape:** 40px rounded square in a state block 8 occ (`wf-state-ic`) · 34px source row 2 occ (`src-ic`) · 28px source card 3 occ (`src-card-ic`) · 20px bottom tab 27 occ (`.ico`) · 17px numbered circle in a phase strip 6 occ (`wf-step-n`) · 26px numbered circle on the home steps 4 occ (`mk-step-n`) | 34 screens | rest, current (numbered circle only) | No |
| **Scope line** | 1 | one form: prose in secondary ink with its numbers bold and tabular. Owner 2.0, referenced by 3.0 and 6.1 | 13 screens | populated, zero, filtered, stale (3.5) | No |
| **Skeleton bar** | 1 | **Width:** a 55% · b 32% · c 78% | 2.2, 4.2 | animating | No |
| **Inline text link** | 1 | The family for the 88 unclassed `<a>` elements. **Context:** app footer 18 · legal body 15 · legal TOC 15 · breadcrumb 11 · legal related 10 · marketing footer 5 · marketing trust 4 · auth switch 3 · legal crumb 3 · provenance list 2 · account section link 1 · scope line 1 | 18 screens | rest, hover | No |
| **Drag handle** | 1 | one form, `cursor: grab` | 6.1, 6.2 | rest, grab | No |
| **List row link** | 1 | one form (`wf-card`): a full-width row that is itself the link, with a bottom rule and a surface hover. Declared in `_wf.css`, used on 7.0 today, and the rollout will need it | 7.0 | rest, hover | No |

---

## Level 2 - Molecules

> **Superseded: this is the Stage 07 census of the GREY layer, not the live spec.** It is kept as
> the record of what the wireframes drew when the kit was first read. The forms, values and levels
> in force live in "Stage 08 Step 2: consolidation" and "Stage 08 Step 5: the component register"
> below, in `design/system/components/`, and on each page of `design/kit/`. Where a row here
> disagrees with them (a radius, a size, a state that became a variant), they win. Added at
> Stage 08 Step 9.

*Contains atoms, contains no molecules.*

| Component | Level | Variants (axes x values, occurrences / screens) | Screens | States | Photo |
|---|:--:|---|---|---|:--:|
| **Theme card (ranked row)** | 2 | one form. Zones in reading order: checkbox, rank, label, representative quote, provenance, confidence, drill. At 360 it becomes a grid and the confidence pill takes its own row; reading order is unchanged. **Declared exception, see Findings 1:** it stands on one screen, and it enters the kit anyway | 2.0 | rest, hover, selected, low-signal, clamped quote (360) | No |
| **Evidence snippet** | 2 | **Content:** quote plus meta 12 occ · quote plus meta plus citation index. Canonical, owner 4.0 | 4.0, 4.1 | rest, hover, redacted (5.1) | No |
| **Source row** | 2 | **Emphasis:** healthy 3 occ · failed 1 occ (alert status, dashed, plus a row-level alert line and its own retry). **Content:** with stats 4 occ · with row actions 2 occ (recounted on the grey at Stage 09 Step 6; 3.6 draws no source row) | 3.0, 3.5 | connected, syncing, failed | No |
| **Source card (available)** | 2 | **State:** connectable 6 occ · not yet available 3 occ (`src-card-note` says so rather than hiding it) | 3.0, 3.4, 3.5 | available, unavailable | No |
| **Saved brief row** | 2 | **Value:** shared 2 occ · draft 1 occ. Zones: title, meta, status, actions. A managed object, deliberately not a variant of the composer row | 6.0 | shared, draft | No |
| **Composer brief row** | 2 | one form. Zones: drag handle, label, meta, remove. Different zones from the theme card and from the saved row, so a third component and not a variant | 6.1, 6.2 | rest, hover, dragging `[?]` | No |
| **Account row** | 2 | **Content:** text only 1 occ · with a checkbox 1 occ (`acct-check`) | 7.2 (corrected at Stage 08 Step 9: 7.1 carries only `acct-row-d` outside a row) | rest, checked | No |
| **Form field** | 2 | label plus input, optional trailing link, optional error | 1.0, 1.1, 1.2, 3.2, 6.1, 7.3 (7.3 added at Stage 08 Step 9) | rest, focus, error | No |
| **Notice band** | 2 | **Placement:** inside a padded main 4 occ · in the screen frame with its own gutter 3 occ (`wf-app > .wf-notice`) | 3.5, 4.1, 6.2, 3.2, 5.1, 2.3 (corrected at Stage 08 Step 9: 7.3 draws none) | information, warning | No |
| **Screen head** | 2 | **Content:** H1 plus sub 15 occ · plus the one primary action 5 occ (`wf-head-action`, hidden while the selection bar is up) · plus the scope line 13 occ | 15 screens | rest, action hidden | No |
| **Toolbar (filter and sort)** | 2 | **Viewport:** full row with chips, clear and sort (canvas 600px and up) · compact single Filter button carrying the active count (below 600px). Canonical, owner 2.0, lighter variant on 3.0 | 2.0, 3.0, 4.0, 5.0, 6.0, 6.1 | at rest, filtered (clear appears) | No |
| **Selection bar** | 2 | **Trigger:** appears on `:has(.wf-check:checked)` 1 occ (2.0) · always present on the composer 2 occ (6.1, 6.2; `wf-selbar--static`, the artifact IS the selection). Counts corrected at Stage 08 Step 6: they were written swapped | 2.0, 6.1, 6.2 | hidden, present | No |
| **Action bar** | 2 | **Alignment:** right-aligned 3 occ · with a note pushed left 1 occ (`wf-actionbar-note`) | 3.2, 3.3, 3.6, 6.1, 7.2, 7.3 (7.2 and 7.3 added at Stage 08 Step 9) | rest | No |
| **Phase strip** | 2 | **Step state:** upcoming · current (`is-current`) · done. Three phases, named before the user commits, because the As-Is barrier is that ingestion is a black box | 2.1, 2.2, 3.2, 3.3, 6.1, 6.2 | per-step: upcoming, current, done | No |
| **Breadcrumb** | 2 | one form | 9 screens | rest | No |
| **Skeleton card** | 2 | **Shape:** generic rows 1 occ · shaped like the real theme card 1 occ, so the wait promises what arrives | 2.2, 4.2 | animating | No |
| **Legal TOC** | 2 | one form, wrapping link list in a bordered box | 9.0, 9.1, 9.2 | rest | No |
| **Auth card** | 2 | **Content:** form card 3 occ · value card 3 occ (`wf-auth-value`) · sent confirmation 1 occ (`wf-auth-sent`) | 1.0, 1.1, 1.2 | rest, submitted | No |
| **Marketing tier card** | 2 | **Value:** four tiers, one per plan (`mk-tier` 4 in `wireframes/index.html` and on 0.0; corrected from "three" at Stage 08 Step 6) | 0.0 | rest | No |
| **Marketing step card** | 2 | numbered circle, title, description, and a confidence indicator as the proof | 0.0 | rest | No |

---

## Level 3 - Organisms

> **Superseded: this is the Stage 07 census of the GREY layer, not the live spec.** It is kept as
> the record of what the wireframes drew when the kit was first read. The forms, values and levels
> in force live in "Stage 08 Step 2: consolidation" and "Stage 08 Step 5: the component register"
> below, in `design/system/components/`, and on each page of `design/kit/`. Where a row here
> disagrees with them (a radius, a size, a state that became a variant), they win. Added at
> Stage 08 Step 9.

*Contains molecules, or is a screen shell. Ordered so that organisms containing no other organism
come first, then the ones that do. That order is the `@import` order Stage 08 inherits.*

| Component | Level | Variants (axes x values, occurrences / screens) | Screens | States | Photo |
|---|:--:|---|---|---|:--:|
| **App header** | 3 | **Viewport:** with text tabs (600px and up) · brand and avatar only (below 600px). Canonical global 0.1. Injected from `_nav.js`, never typed into a page | 27 screens | per tab: rest, hover, active | No |
| **Bottom tabs** | 3 | one form, four destinations (Synthesis, Sources, Briefs, Account). Below 600px only. Canonical global 0.1 | 27 screens | per tab: rest, active | No |
| **App footer** | 3 | one form, one line. Canonical global 0.2 | 27 screens | rest | No |
| **Public bar** | 3 | **Content:** brand plus read-only tag 1 occ · brand plus product links 9 occ (marketing and legal) | 10 screens | rest | No |
| **Empty / error state block** | 3 | **Placement:** takes the canvas, centred 6 occ (`wf-state`) · sits inline as an empty first group in a populated list, left aligned 2 occ (`wf-state--inline`, screens 3.4 and 6.5). **Content:** always icon, title, one explanation, and at least one exit | 8 screens | empty, error, first run | No |
| **Form** | 3 | **Purpose:** auth 3 occ · connect 2 occ · settings 2 occ · composer 2 occ | 9 screens | rest, submitting `[?]`, error | No |
| **Dialog** | 3 | **Content:** link row plus actions 1 occ (6.3) · the destructive action held apart 1 occ (`wf-action-apart`, 6.3). 3.6 draws its Disconnect confirm inline (`.src-confirm`), not as a dialog (corrected at Stage 09 Step 6) | 6.3 | rest, generating (6.3 loading) | No |
| **Legal document** | 3 | one form: crumb, H1, meta, TOC, prose, related | 9.0, 9.1, 9.2 | rest | No |
| **Account shell** | 3 | one form: side nav plus panel; the nav collapses above the panel below 600px | 7.0, 7.1, 7.2, 7.3 | per nav item: rest, current | No |
| **Public document (shared brief)** | 3 | one form: eyebrow, H1, lede, meta, key takeaways, rationale, themes, citations, sources, method | 6.4 | rest | No |
| **Marketing page shell** | 3 | one form: hero, steps, trust, pricing, footer link block | 0.0 | rest | **See Findings 4** |

---

## One-off (`Разове`) - not taken into the kit

> **Superseded: the Stage 07 list.** The one-off list was re-counted across the whole product at
> Stage 08 Step 2 ("The one-off list, re-counted across the whole product" below); the provenance
> list left it at Step 6 and is the component `provlist`. Added at Stage 08 Step 9.

Single occurrence, no form-control exception, no canonical status.

| Block | Where | Why it stays out |
|---|---|---|
| Usage meter (`acct-meter`) | 7.1 Plan and limits (corrected at Stage 08 Step 9: was 7.3) | One screen, and the screen argues that a fraction beats a bar. If a second meter ever appears it comes back as a component. **Declared in `one-off.css` at Stage 12 Step 1** (B-15), the drawn full form only |
| CSV column mapping grid (`src-map`) | 3.2 | One screen, and its four-column-to-two-column reflow is specific to mapping |
| File drop zone (`src-drop`) | 3.2 | One screen |
| CSV review summary (`src-review`) | 3.2 | One screen |
| OAuth scope list (`src-scopes`) | 3.3 | One screen. **Declared in `one-off.css` only at Stage 12 Step 3** (`.src-scopes`, `.src-scope-ic`, the mark `i-check`), when the 3.3 agent stopped on it: listed here, declared nowhere until then (backlog R12-2) |
| ~~Disconnect confirm body (`src-confirm`)~~ | 3.6 | One screen, drawn inline on the page, not inside a dialog (corrected at Stage 09 Step 6). B-08 closed at Stage 12 Step 1: it stays inline, declared in `one-off.css`. **Left this list at Stage 12 Step 3:** the 3.3 authorize panel is the same block on a second screen, so it is the component `panel` (`components/panel.css`, `kit/panel.html`), renamed `.panel` (backlog R12-1) |
| Link row (`wf-linkrow`) | 6.3 | One screen. Input plus copy button, and it is the only place a value is copied |
| Reason line (`wf-reason`) | 4.0 | One screen. Explains why items cluster |
| Raw quote (`wf-raw-quote`) | 5.0 | One screen. The expanded verbatim at document scale |
| ~~Provenance list (`wf-prov-list`)~~ | 5.0, 5.1, 3.6 | **Left this list at Stage 08 Step 6:** it is the component `provlist` (`design/system/components/provlist.css`, `design/kit/provlist.html`), on three grey screens. Struck at Step 9 |
| ~~Marketing trust list (`mk-trust`)~~ | 0.0 | **Dropped 2026-12-22:** the landing of the redesign has no such block |
| ~~Marketing footer block~~ | 0.0 | **Left this list at Stage 12 Step 1:** on a second and third screen (9.x, 1.x) it is the component `site-footer` (`components/site-footer.css`, `kit/site-footer.html`), renamed from the one-off classes (B-22) |
| List-closing note (`wf-listnote`) | 4.1 | One screen. Closes a list that has no "load more" |

---

## Cross-check 1: one job, several forms

*The same job carried by different classes or different emphases. This is not a variant, it is an
inconsistency, and it costs the product's coherence more than any colour decision. Every row here is
closed in the kit at Step 3, not carried into it.*

| Job | Forms found | Verdict |
|---|---|---|
| Secondary action, outlined | `wf-btn--ghost` (30 occ) and `src-manage` (4 occ). `src-manage` re-declares 44px min-height, a 1px `--w-line-2` border, 5px radius and 12px type, and differs from the ghost button in one property: horizontal padding 14px against 16px | **Fold `src-manage` into the ghost button.** It is a duplicate declaration, not a variant. The 2px of padding is not a decision anybody made |
| Primary action, full width | `wf-btn` plus `wf-auth-btn`, where the modifier resets padding from `0 16px` to `12px 14px` | **Fold to the medium button.** Width is a layout decision and is not on the size axis; the padding reset is drift and changes nothing visible except the height |
| Primary and secondary action on the marketing page | `.mk-cta .wf-btn` at 13px / `11px 20px` and `.mk-pricing-cta .wf-btn` at 13px / `10px 18px`, both contextual overrides written on the page rather than declared as variants | **Declare one large size** (13px) and point both rows at it. Two overrides one pixel apart is the exact shape the census exists to catch: on the screen each looks deliberate, in the table they are one variant written twice |
| Load more | `wf-loadmore` declares its own 44px, font family, background and cursor rather than composing with the bare button | **Fold into the bare button**, size large. The bottom border belongs to the list, not to the control |

**Result: the Button family carries three emphases and two sizes, six declared forms.** Before the
census it carried two declared forms and four undeclared overrides on top of them.

## Cross-check 2: control without a family

*A control that exists in the grey product and belongs to no family. Each one either gets a family
or moves to One-off with a reason. Stage 08 reads this list before the rollout.*

| Control | Occurrences | Resolution |
|---|---|---|
| Unclassed `<a>` in prose, footers, TOCs and breadcrumbs | 88 occ / 18 scr | **Given a family: Inline text link** (level 1). It was the largest single group of controls in the product and had no declaration anywhere, which is why the colour layer has no rule for it either |
| `wf-theme-main` | 6 occ / 1 scr | Family: the block link zone of the Theme card. Not a standalone control |
| `wf-card` | 3 occ / 1 scr | Family: generic list row link. Declared in `_wf.css`, used on 7.0 only. **Kept as an atom-level link row**, because the rollout will need it |
| `brief-title` | 2 occ / 1 scr | Family: the title zone of the Saved brief row, with its hit area widened by `::after` |
| `acct-nav-home` and `acct-nav-link` | 13 occ / 4 scr | Family: the Account shell nav |
| `wf-auth-forgot` | 1 occ / 1 scr | Family: Field label, content variant "label plus trailing link" |
| `label.acct-row` | 1 occ / 1 scr | Family: Account row, content variant "with a checkbox". The whole row is the label, which is correct and worth keeping |

**Nothing is left unresolved.** Every control in the grey product now belongs to a declared family.

---

## Findings

**1. The theme card stands on one screen, and it enters the kit anyway.** The rule is two or more
occurrences. `wf-theme` is on 2.0 alone. It is taken because the threshold exists to keep one-offs
out of the system, and this is not a one-off: it is the etalon's signature row, the owner of the
canonical confidence indicator layout, and the component the whole visual language was derived from
at Stage 06. Called out rather than smuggled in.

**2. IA says the theme card renders on 6.1 and 6.4; the wireframes render different components
there.** `wireframes/docs/screens.md` lists "Theme card. Owner 2.0. Rendered on 6.1 selection, 6.4",
and `ia/docs/pages/synthesis.md` says the same. In the built product 6.1 carries the Composer brief
row (drag handle and remove, no quote) and 6.4 carries a document section. `_wf.css` argues the case
in a comment: the zones differ, so they are different components, not variants. The wireframes are
right and the IA line is stale. **This is an upstream text fix in `ia/docs/pages/synthesis.md` and
`wireframes/docs/screens.md`, not a component decision**, and it is left for your call because it
edits a frozen folder's documentation.

**3. The mobile bottom tab is 29px tall, and the cause is a one-word CSS bug.** Measured in the
browser at 360px: `.wf-btab` renders at 29.4px against a contract that claims a 44px floor with
three named exceptions, and the bottom tab is not one of them. The cause is exact:
`.wf-btab .ico` is a `<span>` with `width: 20px; height: 20px` and no `display` change, so as an
inline box it ignores both and renders at zero height. The primary mobile navigation of the whole
product has been 15px short of the floor since it was built, on 27 screens, and no single-viewport
read could have found it. **`wireframes/` is frozen, so the grey artifact keeps the defect on
record; the kit must not inherit it.** The colour layer already puts a real `<svg>` with
`display: block` inside `.btab .ico`, so it is likely already correct in colour, and that is
verified at Step 5 rather than assumed.

**4. The product needs no photography, and the one place that wanted it has no slot.** There is not
a single `<img>`, `<figure>`, `<picture>` or `background-image` in the entire grey product, and the
Photo column above is "No" on every row. `design/concept/docs/concept.md` says app surfaces carry no
decorative photography by decision (the evidence is text; a face would be a lie because feedback
authors are PII-scrubbed) and that photography appears in exactly one place, the marketing Home hero
on 0.0. **But the wireframe of 0.0 has no image block.** So Step 4 has nothing to generate unless
node 0.0 gains a hero image block, and adding one in a colour copy would be a structural change,
which the contract forbids. Two honest options, and the decision is yours:
(a) go upstream, add the hero image block to the IA node 0.0 and to `wireframes/index.html`, then
generate one image; (b) accept that this product carries no photography at all, record it, and let
Step 4 produce only `design/visuals/README.md` stating the decision and the one prompt that would be
used if a hero is ever added. The Avatar row is a related and smaller case: it is a monochrome
placeholder disc today, and it stays that way by the same rule.

**5. Level 3 has no fourth-level candidate.** The deepest nesting in the product is Dialog holding a
Form, and Form is itself level 3. Per the ceiling rule both stay at level 3, and the nesting drives
order inside the level rather than a fourth number. Nothing in the product needed splitting into two
rows for being in two levels at once.

---

## Totals

- **50 components** entered the kit at Stage 07: 19 atoms, 20 molecules, 11 organisms. **Live count
  since Stage 09 Step 5: 51** (17 atoms, 22 molecules, 12 organisms), after the levels were
  reassigned at Stage 08 and the raw item joined; `design/kit/_nav.js` and `components.html` carry
  the same number. Corrected at Stage 09 Step 6. **Stage 12 Step 1: 53** (18 atoms, 22
  molecules, 13 organisms): the section note (atom, S6-1) and the site footer (organism, B-22)
  joined. **Live count since Stage 12 Step 3: 54** (18 atoms, 22 molecules, 14 organisms): the
  panel (organism, rollout log A-11) joined; measured at Stage 12 close, 2026-12-15, from
  `ls design/system/components/*.css`, the register below and `KIT_NAV.components`. **Live count
  since 2026-12-22: 59** (19 atoms, 24 molecules, 16 organisms): the consent strip (8.3, H13-19), the toast (8.4, H13-22) and the three
  components of the redesign, kept by the owner (bundle, claim, thread map), joined.
- **13 blocks** stay in One-off.
- **6 form-control primitives** are in by the stated exception rather than by the threshold: text
  input, textarea, select, checkbox, field label, form. Radio and toggle do not exist in this
  product and are not invented.
- **Four contextual overrides of the button** were found and folded, leaving six declared forms.
- **88 unclassed links** were given a family that the product never had.

---

## Step 3 close-out: what the kit did with this table

*Added when `kit.css` was built, so the table and the file cannot drift apart. The stand that
makes both visible is `design/kit/kit.html`.*

**The values moved, they were not re-derived.** `design/_theme.css` became `design/kit/kit.css`
by `git mv`, `:root` byte for byte, every origin comment in place. `_theme.css` no longer exists
on disk, which is the check that the move was a move and not a copy: two files would have meant
two sources of the same values.

**Class names lost the `wf-` prefix and kept everything else.** The colour layer had already
made that choice at Stage 06 (`.btn`, `.chip`, `.theme`), so the 35 screens that arrived here
joined the API that was already running rather than starting a second one.

**Cross-check 1 is closed, all four rows.**

| Job | Verdict at Step 2 | What the kit did |
|---|---|---|
| Secondary action, outlined | fold `src-manage` into the ghost button | `src-manage` is gone. The source row uses `.btn--ghost` |
| Primary action, full width | fold `wf-auth-btn` into the medium button | Width left the size axis and became the layout utility `.u-full` |
| Marketing primary and secondary | declare one large size | `.btn--lg`, and both marketing rows point at it |
| Load more | fold into the bare button | `.btn--bare`. The rule under it moved to the list, as `.list-foot` |
| (not in the table) "Clear filters" | was a fourth control shape | Folded into the Inline text link as `.link--action`: it is a text action, not a button |

**The Button family is now six declared forms and nothing else:** fill, outline and bare, each at
medium and at large, plus the icon-only content variant. No contextual override of a button
exists anywhere in `kit.css`.

**Nine values entered `:root` in a block marked PENDING, and none of them silently.** Six were
already in the file as literals written inside a class at Stage 06: one hairline appeared as
`#333c44` in one rule and `#3a444c` in four others, and `--gunmetal` was referenced by the
checkbox without ever having been declared. Two are new (`--red-wash`, `--red-edge`), built the
same way as the amber pair, because `--red` was declared at Stage 06 and used by no rule at all
while the product has failures that block. One is `--r-lg`, the frame radius, so the dialog is
the same material as the frame. The list is on the stand for the decision; nothing here changed
an existing value.

**Geometry is still written inside classes** (font sizes, paddings, the type scale). That is how
the file arrived and it is not fixed here: naming those values is the primitive and semantic
split, which is Stage 08. Said out loud so it reads as a decision and not an oversight.

**Finding 3 does not travel into the kit.** The mobile bottom tab measures 54px in the kit
against 29px in the grey layer, because the colour tab holds a real `svg` with `display: block`.
Verified in the browser at 360px rather than assumed.

**One defect found while building, and fixed.** The account shell's row layout was first written
as a container query, copying the grey contract. Nothing in the colour layer declares
`container-type`, so the rule would never have fired and four screens would have shipped as a
column at every width. The whole colour layer states its widths as media queries, and this one
now does too.

**Two kit defects the pixel comparison caught on the seed screens (Step 5, first move).** Both
were invisible in the file and obvious the moment the same screen was measured twice.

- **The Field label atom was called `.label` and collided with the colour-proof bar's own
  `.label`,** adding 6px to every one of the five seed screens. A flat kit shares one stylesheet
  with the chrome around it, so an atom name has to be specific enough to survive that. Renamed
  to `.field-label` and `.field-label-row`, which is the name that pairs with `.field` and
  `.field-err` anyway.
- **`.list-foot` was a block, and the bare button inside it is an inline-flex box,** so it sat on
  a line box whose descender space added a pixel under the list. `.list-foot` is now a flex
  container.

**Two components entered the kit at Step 5, each because a screen needed it and neither
invented ahead of time.** Both were added to `kit.css`, to the stand and to this table before
they were used on a screen, which is the rule that keeps the kit ahead of the screens rather
than behind them.

| Component | Level | Class | Screens | Why it was missing |
|---|:--:|---|---|---|
| **List group heading** | 1 | `.group-t` | 3.0, 3.4, 3.5, 4.0 | The Step 2 class census counted it inside its screens and never gave it a row. It names a group inside a flush list, and it stands on four |
| **Screen shell** | 3 | `.app`, and `.appframe` for a stand | 27 | Stage 06 built its two screens as framed exhibits on a stand, so the only shell in the colour layer had a border, a radius and a shadow. A screen that IS the page needs the same organism without them |

**What screen two of the sample, 3.2 Import a CSV, added to the kit.** The form screen, and the
only place in the product where a person types, chooses and confirms, so it is where the input,
the select, the checkbox, the phase strip, the notice and the action bar stand together at once.

| Added | What and why |
|---|---|
| `.group-t--section` | The same heading over a block rather than over a list, so it aligns with the block and not with the rows. Two forms of one atom, not two atoms. It is what the grey layer called `wf-evi-title`, on 3.2 and 4.0 |
| `.select` | A wrapper carrying the chevron. A select with its native chrome removed and nothing put back is a text field that happens to open a menu, and nobody can tell which one it is. Drawn from the placeholder's ink, so it costs no colour literal and no request, and it is on a wrapper because a select cannot carry a pseudo-element |
| `.step-n .ic` | A finished phase carries a mark instead of its number. The number is a position in a sequence, and once the step is behind you the position stops being the useful fact |
| `.src-drop`, `.src-map*`, `.src-review` | The three One-off blocks of 3.2, declared in `kit.css` because the kit is the only stylesheet a screen may use, and classified as one-off here so Stage 08 does not promote them. Classification and storage are different questions |
| 360 rules for both of the above | The mapping grid becomes two lines per row (column and field on one, the customer's own sample on its own) and the action bar puts its note on its own line with the two buttons sharing the next. Both are layout on a container's own children, not undeclared variants: no size, colour or weight is touched |

**Saturation watch.** Screen one added two components, screen two added one variant, one
affordance and three declared one-offs. Still adding, so the sample is not saturated yet.

**What screen three, 4.0 Theme detail with three states, added to the kit.** The screen the
product exists for: a claim, and under it every item the claim was made from.

| Added | What and why |
|---|---|
| ~~`.head-meta`~~ (dropped 2026-12-22, the scope line says it) | The meta row of a detail head: confidence, recency, rank. Everything the ranked row already said, restated where the decision is actually made |
| `.summary` | The synthesis itself, at reading size in primary ink, because this paragraph IS the product's claim. The only accent in it sits on the citation chips, which is the one thing a sceptical reader clicks (A2) |
| `.group-t--inline` | The third and last declared form of the group heading: list, block, toolbar. Inside a toolbar the toolbar owns the rhythm and the heading adds none |
| `.reason`, `.listnote` | Two more one-off blocks, declared and classified. The first explains why the items are one theme and names what was left out, which is the half that makes it checkable; the second closes a list that has no "load more" |

**What screens four to seven added.** 6.1 Build brief with its thin-theme state, 6.0 Briefs with
its empty state, 6.3 Share-link with its generating state, 7.0 Account with 7.2 Data and privacy,
and 0.0 Home.

| Added | What and why |
|---|---|
| `.titlerow` | The name of an artifact typed where it will be read, with the marker beside it saying it has not been shared |
| `.block` | A block inside a main that otherwise holds rows: a rule above it rather than a card around it, because a card would claim it is a different kind of thing |
| `.selbar--static` | The declared trigger variant of the selection bar. On the composer it is always present: nothing is being selected, the artifact IS the selection |
| `.acct-card-t`, `.acct-card-d`, `.acct-seclink` | The account hub's row-link contents and the one line pointing out of the settings into the document that explains them |
| `.public-main--wide` | The public document at marketing measure. A shared brief is prose at 720px; a landing page carries rows of cards |
| `.linkrow`, `.mk-trust*`, `.mk-footer*` | Three more one-off blocks, declared and classified. The third was renamed `.site-footer` and became a component at Stage 12 Step 1 (B-22) |
| `.drag .ic` | **A defect, found in the browser and not in the file.** An `svg` with no width is 300x150 by specification, so the drag handle took 300px of a 316px row and pushed the whole composer off a 360 screen. Every other icon slot in the kit sized its own `.ic`; this one was the gap. Afterwards every icon in the product was measured: none renders over 40px |

**Saturation.** Screen four added three, screens five to seven added one each plus one-offs, and
screen seven (Home) added one measure. The curve is flattening but it never reached zero, which
is what the rule asks to watch: the sample is done because it has covered the inventory, not
because the kit stopped growing.

---

## Step 6 close-out: the critique, and the totals

Three instruments, independent, deduped afterwards. The browser and the scripted audit own what
only renders; Codex (read-only) owns what only reading catches. The full log with a "found by"
column is on `design/overview.html`.

**Nine findings fixed, one withdrawn on verification.** The withdrawn one: Codex reported six
product classes declared and used by no screen (`auth-value`, the five `legal-*`). They are the
auth and legal screens, which are in this inventory and not in the sample. The kit is built for
the WHOLE product by the rule of this stage, so a class ahead of its screen is the intended
state, and a kit that only covered the painted screens is exactly what this inventory exists to
prevent. Kept, with the reason recorded here so the finding does not come back.

**The three defects worth remembering, because none was visible in the file:**

1. An `svg` with no width is 300x150 by specification. The drag handle took 300px of a 316px row
   and pushed the composer off a 360 screen. Every other icon slot in the kit sized its own icon.
2. A flat kit shares one stylesheet with the chrome around it, so `.label` as an atom name
   collided with the proof bar's `.label` and added 6px to five screens.
3. An inline-flex button in a block parent sits on a line box, and the line box's descender space
   added a pixel under the list.

## Final totals

- **50 components** entered the kit from the census, and **13 more classes** were added while the
  sample was assembled: 6 components and variants (`group-t` with three forms, `app`, `head-meta`,
  `summary`, `titlerow`, `block`, `selbar--static`, `select`, `input--mono`, `input--dense`,
  `field-label`, `acct-card-*`, `public-main--wide`), and **7 declared one-off blocks**.
- **23 pages in colour** across 10 nodes: the 2 seeded at Stage 06 and the 7 screens of the sample
  with their states. **Every one carries zero inline styles and zero style blocks**, measured in
  the browser.
- **Contrast:** no text on any screen falls below AA, measured against its composited background.
- **Targets:** no control under the 44px floor outside the three named exceptions (the 24px
  checkbox, an inline link in running text, the citation chip).
- **Coverage:** all three levels, both heaviest layouts, a form, a list, a document, an empty
  state, an error state and a loading state. The rest of the product stays grey and the map on
  `design/overview.html` says so.

---

# Stage 08 Step 2: consolidation

*No code was written in this step. It decides what EXISTS as a unit of the system, so that the
split into files at Step 5 carries the system and not the drift. Counts are taken from
`wireframes/*.html`, which is the only place the whole product lives: `design/` holds a sample.*

## The one rule of division

**Anatomy, meaning the set of ZONES and their order.** Not "it looks different", which is the
definition of a variant. Two buttons in an action row instead of one is a variant; a zone that is
gone is a different component.

## Level 1, atoms: families and axes

| Family | Forms measured | Decision | Axes, with counts across the whole product |
|---|---|---|---|
| **Button** | fill 67, outline 33, bare 4, icon-only 13, large 11 | **One component.** Same zones (optional icon, label, optional trailing glyph) in every form | **emphasis:** fill 67 / outline 33 / bare 4. **content:** label only 55 / icon plus label 12 / icon only 13. **size:** medium 116 / large 11 (marketing rows only). Width is not an axis |
| **Input** | text 8, email 4, password 4, title-inline 2, textarea 6, select 1 | **One component, three elements.** `input`, `textarea` and `select` share one zone set: a field. The select adds a chevron, which is an affordance and not a zone | **element:** text / textarea / select. **density:** base 16 / dense 5 (mapping grid). **content:** default / mono (a value read character by character) / title-inline (the field IS the heading) |
| **Checkbox** | 11 | **One component, no variants.** 24px by the named exception | **state only:** unchecked / checked |
| **Field label** | label only 12, label plus trailing link 1, visually hidden 4 | **One component** | **content:** plain 12 / with a trailing link 1 / visually hidden 4. The trailing-link form stands exactly once in the product: kept, because it is the "Forgot?" of the login screen and removing it moves a decision into a different component. Its link is `.field-label-link` since Stage 12 Step 4 (R12-6): the label's 12px and ink, a 44px target, as the grey `wf-auth-forgot` |
| **Filter chip** | off 8, on 4 | **One component** | **state:** off / on. **content:** with count 9 / label only 3 |
| **Confidence indicator** | 24 | **One component**, canonical | **content:** count only / count plus low-signal badge |
| **Status tag** | source 4, brief 2, draft 2 | **One component**, merged at Stage 07 from three classes with identical anatomy | **emphasis:** normal 8 / alert 1 |
| **Citation marker** | static 25, linked 6 | **One component** | **behaviour:** static index (inside a document) / linked chip (resolves into a list) |
| **Rank, avatar, drag handle, icon slot, skeleton bar, inline link, list row link, group heading** | | **One component each** | Group heading carries three declared forms by NEIGHBOUR, not by look: list 15 / block 14 / toolbar. That is the only three-form atom and the axis is named |

**One axis value stands exactly once in the whole product** and is called out as the rule asks:
the field label with a trailing link (login, "Forgot?"). Kept as a variant rather than moved to
one-off, because it is a form of the label and a one-off would put the same anatomy in two places.

## Level 2, molecules

| Family | Forms | Decision |
|---|---|---|
| **Theme card / evidence snippet / source row / saved brief row / composer brief row / account row / list row link** | seven row-shaped things | **Seven components, not one with variants.** The zone sets differ and the order differs: the theme card is checkbox, rank, label, quote, provenance, confidence, drill; the snippet is quote then meta; the source row is icon, name, stats, status, action; the saved brief row is title, meta, status, action; the composer row is handle, rank, label, meta, confidence, remove. A zone that is gone is a different component, and here whole zones are gone |
| **Form field** | 5 | One component: label, control, optional error |
| **Notice band** | 7 | One component. **emphasis:** information 5 / warning 1 / error 1 |
| **Screen head** | 15 | One component. **content:** with the one action 5 / without 10; with the scope line 13 |
| **Toolbar** | 6 | One component. **viewport:** full row above 820 / compact below |
| **Selection bar** | 3 | One component. **trigger:** on selection 1 / always present 2 (corrected at Step 6) |
| **Action bar, phase strip, breadcrumb, skeleton card, legal TOC, auth card, tier card, step card** | | One component each |

## Level 3, organisms

Unchanged from the Stage 07 inventory: eleven, each one form, plus the screen shell which Stage
07 Step 5 added in two forms (`.app` for a screen, `.appframe` for a stand). **That pair is an
axis, not two components:** same zones, different neighbour.

## The one-off list, re-counted across the whole product

*The rule of the stage: what was single at Stage 07 may have repeated in the assembled product.*

| Block | Occurrences | Screens | Decision |
|---|--:|--:|---|
| Provenance list (`wf-prov-list`) | 3 | **3** | **Promoted to a component.** Stage 07 recorded it as "two screens, but the same screen in two states, so one place". The re-count shows it also stands on 3.6 Source manage, which is a different screen in a different cluster. Two distinct screens is the threshold |
| Reason line (`wf-reason`) | 2 | 2 | Stays one-off: 4.0 and 4.1 are one screen in two states |
| List-closing note (`wf-listnote`) | 2 | 1 | Stays one-off |
| Marketing trust list (`mk-trust`) | 4 | 1 | Stays one-off: four instances of one block on one screen |
| Usage meter, CSV mapping, drop zone, review summary, OAuth scopes, disconnect confirm, link row, raw quote, marketing footer | 1 each | 1 each | Stay one-off |

**Result: 12 one-off blocks, down from 13, and one new component.**

## The three drift rows, closed

| Row from the census | Closed as |
|---|---|
| `.btn--ghost` and `.chip` rendering in Arial on a `<button>` | **(b) drift.** Consolidated: the control base inherits the face. Recorded in `tokens-audit.md` under "Consolidated drift" |
| Every other multi-value property measured (chip on / off, check checked, nav link current, ghost medium / large, three input densities) | **(a) variant**, and the axis that produces each is named in the tables above |
| Three `border-radius: 4px` literals | **(b) drift**, in the weaker sense: the value is right and the route to it is not. Consolidated to `var(--radius-sm)` |

## Control without a form: every row closed

| Row | Decision |
|---|---|
| Button, disabled | **Form accepted now.** Already declared (`[disabled]`, opacity). Step 5 shows it as a snapshot |
| Input, focus | **Accepted.** The one cyan ring, shown as a snapshot at Step 5 in both themes |
| Evidence snippet, redacted | **Accepted** at Stage 07: `.redacted` existed; appearance taken from its nearest relative, the mono meta line of the same snippet. Superseded at Stage 12 Step 5: `.redacted` removed (B-06; 5.1 shows a redaction with a notice and a reason line) |
| Auth card, three forms | **Accepted.** All three declared; the component page shows them. The screen 1.x is painted at Stage 12 |
| Legal document | **Accepted.** Declared; the component page shows the prose scale, the TOC and the related block |
| Theme card, hover | **Accepted.** Snapshot at Step 5 |
| Source row, syncing | **Accepted**, and it is the same anatomy as failed with a different tag word |
| Icon slot, the 26px marketing circle | **Accepted**, drawn on 0.0 |
| Nothing is deferred to backlog | The list closes empty, which is the point: an open row means Step 5 invents the form, then Stage 12 invents it differently |

## What gets deleted

| Item | Evidence | Decision |
|---|---|---|
| `--pf-bg`, `--pf-bg-3`, `--pf-border-light`, `--pf-text`, `--pf-text-3`, `--pf-accent`, `--pf-accent-glow` | Seven chrome values in the product token file, read only by `design/_panel.css` and the two stands | **Moved, not deleted.** They go to `_panel.css`, which is the file that uses them |
| `.src-map` | Used in the markup of 3.2 with no declaration of its own anywhere | **Declared**, not removed: it is the grid container and its children already have rules. A modifier used with no base is the defect, and the fix is the base |
| `.page`, `.nav-links` | Left over from the portfolio chrome removed at the Stage 07 critique | **Deleted** from the product layer at Step 3 |
| `.link--muted`, `.u-full`, `.notice--error`, `.redacted`, `.field-err`, `.form`, `.field`, `.field-label-row`, `.auth-*`, `.legal-*` | Declared and used by no painted screen | **Kept, all of them** (Stage 07; superseded for two at Stage 12 Step 5: `.link--muted` and `.redacted` removed, census list 3, see the register below). They are the screens outside the sample, and the kit is built from the inventory of the whole product by the rule of this pipeline. Step 6 checks them again against `wireframes/`, which is where those screens exist |

## The rename map

*Decided here, executed at Step 6. Without it, four steps later nobody can reconstruct what
`.src-manage` was folded into.*

| Old class or selector | New class plus variant | Where in `design/` | Where in `wireframes/` (Stage 12) |
|---|---|---|---|
| `.wf-btn` | `.btn` | all | 31 screens |
| `.wf-btn--ghost`, `.src-manage` | `.btn--ghost` | all | 23 + 2 screens |
| `.wf-auth-btn` | `.btn` plus the layout utility `.u-full` | not painted | 1.0, 1.1, 1.2 |
| `.mk-cta .wf-btn`, `.mk-pricing-cta .wf-btn` | `.btn--lg` | index.html | 0.0 |
| `.wf-loadmore` | `.btn--bare` inside `.list-foot` | synthesis, theme | 2.0, 4.0 |
| `.wf-clear` | `.link--action` | synthesis, theme | 2.0 |
| `.wf-remove` | `.btn--icon` | build-brief | 6.1, 6.2 |
| `.wf-evi-group` | `.group-t` | sources, theme, briefs | 8 screens |
| `.wf-evi-title` | `.group-t--section` or `.group-t--inline` by neighbour | theme, connect-csv | 10 screens |
| `.src-status`, `.brief-status`, `.wf-draft` | `.tag`, and `.tag--alert` for the failed source | sources, briefs, build-brief | 7 screens |
| `.src-ic`, `.src-card-ic` | `.iconslot--row`, `.iconslot--card` | sources | 3.0, 3.4, 3.5 |
| `.wf-rowalert` | `.rowalert` | sources-sync-error | 3.5 |
| `.wf-theme-headmeta` | `.head-meta` | theme | 4 screens |
| `.wf-summary` | `.summary` | theme | 4.0, 4.1 |
| `.wf-titleinput` | `.input .input--title` | build-brief | 6.1, 6.2 |
| `.wf-label` | `.field-label` | connect-csv, build-brief | 6 screens |
| `.wf-label-row` | `.field-label-row` | not painted | 1.0 |
| `.acct-check` | `.check` | account-data | 7.2 |
| `.wf-card` | `.cardrow` | account | 7.0 |
| `.wf-prov-list` | `.provlist` (new component, built at Step 6) | not painted | 5.0, 5.1, 3.6 |
| `.acct-card-t`, `.acct-card-d` | `.cardrow-t`, `.cardrow-d`, the two zones of the list row link (added at Step 6) | account (executed at Step 6) | 7.0 |
| `.wf-main--flush` | dropped: the colour layer uses one padded `.appmain` | n/a | n/a |

## Rows after consolidation

| | Stage 07 | Stage 08 Step 2 |
|---|--:|--:|
| Components | 50 | **51** (the provenance list promoted). **Corrected at Step 6: 50.** Step 5 folded textarea, select and the low-signal badge into Input and Confidence (minus 3) and the register carries Group heading and Screen shell (plus 2): 49 in the register plus the provenance list |
| One-off blocks | 13 | **12** |
| Rows counted per occurrence | 248 classes | **51 component rows plus 12 one-offs** |

The number that matters is the last one: the same product is now described by 63 rows instead of
248, and every row carries its axes rather than its occurrences.

---

# Stage 08 Step 5: the component register

*One row per component, filled as each one is closed. A component exists in this system when it
has all five: its css, its page, its entry in the kit registry, this row, and its `@import` in the
group of its own level.*

*Since Stage 10 Step 4 the last column says how the component behaves at width: fluid, container
(with its local threshold), point (the shell only), or does not adapt, with the reason. Stage 12
checks a new screen against this column; an empty cell means "behaves unknown at width".*

*Since Stage 11 Step 3 the column after it says how the component moves: response, connection,
status or none, with what moves and on which token. Stage 12 checks a new screen's motion against it.*

*Since Stage 12 Step 5 the Screens column is MEASURED, not read off the wireframes: the census
(`scripts/rollout/census.js`, `design/kit/docs/census.md`, the third measurement) over the 40 colour
pages, every class of the component's file counted inside the product canvas. A cell gives the
pages, each screen once with its state pages after it in brackets, then the elements per class
summed over the pages. Where a file also holds a shared part (the brand of the app header, the
public column of the public document), the pages are counted by the component's own root class,
named in the cell. The counts it replaced, and how each one went stale, are in the History tab of
the component's page and in `docs/decisions.md`.*

*Since 2026-12-22: 8.3 is 0.0 with the strip over it: the page behind is not counted a second time, only what the strip adds. 8.4 is 2.2 and 6.3 with the toast over them, counted the same way.*

| Level | Component | CSS | Page | States | Screens | Width (Stage 10) | Motion (Stage 11) |
|:--:|---|---|---|---|---|---|---|
| 1 | **Button** | `components/button.css` | `kit/button.html` | hover, active, focus-visible, disabled | 40 pages (counted by `.btn`, `.btn--ghost`, `.btn--bare`, `.btn--icon`): 0.0, 1.0, 1.1 (+ mismatch, SSO), 1.2 (+ expired), 2.0, 2.1, 2.3, 3.0, 3.2 (+ unmapped, ready), 3.3, 3.4, 3.5, 3.6, 4.0 (+ loading, error), 4.1, 5.0, 5.1, 6.0, 6.1, 6.2, 6.3 (+ generating), 6.5, 7.1, 7.2, 7.3, 8.0, 8.1, 8.2, 8.3 (+ settings), 8.4 (+ link copied). Occurrences: `.btn` 39, `.btn--ghost` 50, `.btn--bare` 2, `.btn--lg` 6, `.btn--icon` 9, `.list-foot` 2 | does not adapt: width is the placer's decision (`.u-full`, action bar, screen head) | response: hover and press fade ground, line, ink, `--dur-fast`; the done form swaps at once |
| 1 | **Input** | `components/input.css` | `kit/input.html` | hover, focus-visible, error, disabled. No active: a field has no pressed state | 13 pages: 1.0, 1.1 (+ mismatch, SSO), 1.2 (+ expired), 3.2 (+ unmapped, ready), 6.1, 6.2, 6.3, 7.3. Occurrences: `.input` 37, `.select` 15, `.input--mono` 1, `.input--dense` 15, `.input--title` 2 | does not adapt: it fills its field; the form gives the measure | response: hover fades the border, `--dur-fast`; focus is the global ring, at once |
| 1 | **Checkbox** | `components/checkbox.css` | `kit/checkbox.html` | hover, checked, focus-visible, disabled | 6 pages: 2.0, 3.2 (+ unmapped, ready), 7.2, 8.3 settings. Occurrences: `.check` 23 | does not adapt: a fixed 24px target | response: hover and check fade, the tick by `opacity`, `--dur-fast` |
| 1 | **Field label** | `components/field-label.css` | `kit/field-label.html` | the label none, not interactive; its trailing link `.field-label-link` hover, focus-visible (Stage 12 Step 4, R12-6) | 9 pages: 1.0, 1.1 (+ mismatch, SSO), 1.2 (+ expired), 6.1, 6.2, 7.3. Occurrences: `.field-label` 21, `.field-label-row` 3, `.field-label-link` 3 | does not adapt: one short line over its field, the field gives the width; the trailing link holds a 44px target, so the row stands 44 tall | response: the trailing link's ink fades on hover, `--dur-fast` (as `.link--action`, R11); the label none |
| 1 | **Filter chip** | `components/chip.css` | `kit/chip.html` | hover, on, focus-visible, disabled | 3 pages: 2.0, 4.0, 4.1. Occurrences: `.chip` 10, `.chip-count` 8 | does not adapt: the toolbar wraps the chips | response: hover and on fade, the count with them, `--dur-fast` |
| 1 | **Confidence indicator** | `components/confidence.css` | `kit/confidence.html` | none, not interactive | 11 pages: 0.0, 2.0, 4.0 (+ loading, error), 4.1, 5.0, 5.1, 6.1, 6.2, 6.4. Occurrences: `.conf` 26, `.conf-n` 26, `.badge-low` 4 | does not adapt: its place is set by the theme card | none: not interactive |
| 1 | **Bundle** | `components/bundle.css` | `kit/bundle.html` | low signal (dashed); the drawing of a state: loose, gather, cut | 0.0, 2.0, 4.0 and its states, 5.0, 5.1, 6.0 to 6.4, 7.1, 8.3, 8.4 | none: the height is the count, the width is its place | none |
| 1 | **Citation marker** | `components/citation.css` | `kit/citation.html` | hover and focus on the linked form; the static index has none | 5 pages: 4.0, 4.1, 5.0, 5.1, 6.4. Occurrences: `.cite` 25, `.citechip` 6, `.cited` 6 | does not adapt: an inline mark | response: the linked chip fades on hover, `--dur-fast` |
| 1 | **Status tag** | `components/tag.css` | `kit/tag.html` | none, not interactive | 5 pages: 3.0, 3.5, 6.0, 6.1, 6.2. Occurrences: `.tag` 8, `.tag--alert` 1 | does not adapt: one word in a fixed pill, inside the row that adapts | none: not interactive |
| 1 | **Rank number** | `components/rank.css` | `kit/rank.html` | none, not interactive | 4 pages: 2.0, 6.1, 6.2, 6.4. Occurrences: `.rank` 16 | does not adapt: one or two digits in a fixed slot of the row | none: not interactive |
| 1 | **Avatar** | `components/avatar.css` | `kit/avatar.html` | focus-visible. Hover deliberately empty | 29 pages (counted by `.avatar`, `.acct-id-avatar`): 2.0, 2.1, 2.2, 2.3, 3.0, 3.2 (+ unmapped, ready), 3.3, 3.4, 3.5, 3.6, 4.0 (+ loading, error), 4.1, 5.0, 5.1, 6.0, 6.1, 6.2, 6.3 (+ generating), 6.5, 7.0, 7.1, 7.2, 7.3, 8.0. Occurrences: `.avatar` 29, `.acct-id-avatar` 1 | does not adapt: a fixed 28px disc in the header's corner | none: the focus ring is global, at once |
| 1 | **Icon slot** | `components/iconslot.css` | `kit/iconslot.html` | none, not interactive | 6 pages: 3.0, 3.2 (+ unmapped, ready), 3.4, 3.5 (counted by `.iconslot`). Occurrences: `.iconslot` 19, `.iconslot--row` 9, `.iconslot--card` 10 | does not adapt: a fixed glyph box, its parent sets the place | none: not interactive |
| 1 | **Scope line** | `components/scope.css` | `kit/scope.html` | none. Four CONTENT states, written in words | 13 pages: 2.0, 2.1, 2.2, 2.3, 3.0, 3.4, 3.5, 4.0 (+ loading, error), 4.1, 6.0, 6.5. Occurrences: `.scope` 13 | **container**: stops at `--container-text` (52ch); was `--measure-prose`. Stage 10 Step 4 | none: not interactive |
| 1 | **Skeleton bar** | `components/skeleton.css` | `kit/skeleton.html` | the shimmer, and it stops under prefers-reduced-motion | 3 pages: 2.2, 4.0 (+ loading), 6.3 (+ generating). Occurrences: `.skel` 38 | **fluid**, already: percent lengths (64, 52, 30) | status: the loop, `--loop-period` 1.4s on `--ease-loop` (linear, Step 4), by `transform` on a sheen layer (Step 5); under reduce the bar is one still tone |
| 1 | **Inline text link** | `components/link.css` | `kit/link.html` | plain: underlined at rest, no hover change (Stage 12 Step 5, R12-7); text action: hover; both focus-visible. Visited and disabled named as absent, with reasons | 10 pages: 1.0, 1.1 (+ mismatch, SSO), 1.2 (+ expired), 2.0, 7.2, 8.3 (+ settings). Occurrences: `.link` 9, `.link--action` 4. The class is the smaller half: 245 more anchors (at 360 and 1440 together) take the link's form from the component they stand in, each by a declared descendant rule: the header tabs, the full and compact site footer, the legal contents and related links, the breadcrumb, the 0.0 trust titles; in prose (legal text, provenance list, scope line) the browser's underline, which `.link` now matches (census.md, the third measurement, list 1). `.link--muted`, worn on no page (list 3), removed at Step 5 by the owner | does not adapt: it flows with the text it stands in | response: the text action fades the ink, `--dur-fast`; the plain link changes nothing on hover |
| 1 | **Drag handle** | `components/drag.css` | `kit/drag.html` | the cursor only. Keyboard reordering named as a real gap | 2 pages: 6.1, 6.2. Occurrences: `.drag` 7 | does not adapt: a fixed glyph at the row's start | none: a cursor only; dragging is A11-11 |
| 1 | **List row link** | `components/cardrow.css` | `kit/cardrow.html` | hover, focus-visible | none since 2026-12-23 (was 7.0). Occurrences then: `.cardrow` 3, `.cardrow-t` 3, `.cardrow-d` 3 | does not adapt: it fills the rail or the column it stands in | response: hover fades the ground, `--dur-fast` |
| 1 | **Group heading** | `components/group-heading.css` | `kit/group-heading.html` | none, not interactive | 16 pages: 3.0, 3.2 (+ unmapped, ready), 3.4, 3.5, 3.6, 4.0 (+ loading), 4.1, 5.0, 5.1, 6.0, 6.1, 6.2, 6.5. Occurrences: `.group-t` 28, `.group-t--section` 8, `.group-t--inline` 5 | **through its placer**: the grouped list keeps its phone padding (14 16 6) under a 20rem place, `@container (width < 20rem)` (round 4) | none: not interactive |
| 1 | **Section note** | `components/section-note.css` | `kit/section-note.html` | none, not interactive | 3 pages: 3.3, 3.6, 7.1. Occurrences: `.section-note` 4 | does not adapt: one paragraph that wraps in its column and stops at `--container-text` (52ch) | none: not interactive |
| 2 | **Theme card (ranked row)** | `components/theme-card.css` | `kit/theme-card.html` | hover, selected (`.check:checked`), focus-visible on the links inside. Low signal is a content variant, the clamped quote is the 360 form | 1 pages: 2.0. Occurrences: `.theme` 6, `.theme-main` 6, `.theme-label` 6, `.theme-quote` 6, `.theme-prov` 6, `.theme-drill` 6 | container: `@container (width < 29rem)`, the confidence under the body and the quote clamped to 2 lines below it | response: hover fades the ground and the drill ink, select fades the strip in with the checkbox (`box-shadow`, owner's decision), `--dur-fast` |
| 2 | **Provenance list** | `components/provlist.css` | `kit/provlist.html` | none, not interactive; its links keep their own | none since 2026-12-23, `.src-stats--band` took its place (was 3.6, 5.0, 5.1, 7.1). Occurrences then: `.provlist` 4 | does not adapt: short lines, one fact each, below the quote | none: not interactive |
| 2 | **Evidence snippet** | `components/snippet.css` | `kit/snippet.html` | hover, focus-visible. No redacted mark: `.redacted` removed at Stage 12 Step 5 (B-06; 5.1 says a redaction with a notice) | 2 pages: 4.0, 4.1. Occurrences: `.snippet` 12, `.snippet-quote` 12, `.snippet-meta` 12 | container: the quote stops at `--container-text` (52ch) | response: hover fades the ground, `--dur-fast`; arriving from a citation (C4) is the anchor scroll |
| 2 | **Raw item** | `components/rawitem.css` | `kit/rawitem.html` | none, not interactive; its links and citation index keep their own | 2 pages: 5.0, 5.1. Occurrences: `.rawitem-meta` 2, `.rawitem-quote` 1 | container: the quote stops at `--container-text` (52ch) | none: not interactive |
| 2 | **Source row** | `components/source-row.css` | `kit/source-row.html` | hover on the row; focus-visible on its buttons. Failed carries `.rowalert` | 2 pages: 3.0, 3.5. Occurrences: `.src-row` 4, `.src-main` 4, `.src-name` 4, `.src-sub` 4, `.src-stats` 4, `.src-stat` 12, `.src-stat-l` 12, `.src-stat-v` 12, `.src-rowactions` 4, `.rowalert` 1 | container: `@container (width < 36rem)`, stats and actions each a full row below it | response: hover fades the ground, `--dur-fast`; the sync status (S5) is Step 4 |
| 2 | **Source card (available)** | `components/source-card.css` | `kit/source-card.html` | none, not interactive; its button keeps its own | 8 pages: 2.1, 3.0, 3.3, 3.4, 3.5, 3.6, 6.5 (measured 2026-12-23). Occurrences: `.src-avail` 2, `.src-card` 10, `.src-card-note` 3 | fluid: `.src-avail` counts its columns with auto-fit from `--grid-col-min` | none: not interactive |
| 2 | **Slot** | `components/slot.css` | `kit/slot.html` | none, not interactive | 6 pages: 2.1, 3.2, 3.3, 3.4, 6.5 (measured 2026-12-22). Occurrences: `.slot` 9 | fluid: fills its column | none: not interactive |
| 2 | **Saved brief row** | `components/brief-row.css` | `kit/brief-row.html` | row hover, title hover, focus-visible on the title | 1 pages: 6.0. Occurrences: `.brief-row` 2, `.brief-main` 2, `.brief-title` 2, `.brief-meta` 2, `.brief-actions` 2 | container: `@container (width < 28rem)`, the actions their own row below it | response: hover fades the row ground, `--dur-fast`; the title underline at once |
| 2 | **Composer brief row** | `components/composer-row.css` | `kit/composer-row.html` | none of its own; the remove button keeps its focus. Dragging `[?]` | 2 pages: 6.1, 6.2. Occurrences: `.briefrow` 7, `.briefrow-main` 7, `.briefrow-label` 7, `.briefrow-meta` 7 | container, 33rem on the filtered list: the confidence under the label (Stage 12 Step 7, D14) | none: no state of its own; dragging is A11-11 |
| 2 | **Account row** | `components/account-row.css` | `kit/account-row.html` | checked, which is the checkbox's own | 3 pages: 7.1, 7.2, 8.3 settings. Occurrences: `.acct-row` 7, `.acct-row-main` 7, `.acct-row-t` 7, `.acct-row-d` 7 | does not adapt: a title and a sentence that wraps in the column it stands in | none: the checked state is the checkbox's, which moves itself |
| 2 | **Form field** | `components/field.css` | `kit/field.html` | the error line. Hover and focus are the input's | 8 pages: 1.0, 1.1 (+ mismatch, SSO), 1.2 (+ expired), 3.2 unmapped (the error line alone), 7.3. Occurrences: `.field` 17, `.field-err` 2 | does not adapt: the form gives the width | none: the error line arrives with its document |
| 2 | **Notice band** | `components/notice.css` | `kit/notice.html` | none, not interactive. Three tones | 10 pages: 1.1, 1.2, 3.2, 3.3, 3.5, 4.1, 6.2, 8.2 (measured 2026-12-22). Occurrences: `.notice` 10, `.notice--warn` 4, `.notice--error` 4, each with `role="alert"` (R12-4, Step 5) | container: the band stops at `--container-text` (52ch of its own face) | none in Step 3: not interactive; its arrival (C7) is Step 4, A11-6 |
| 2 | **Screen head** | `components/screen-head.css` | `kit/screen-head.html` | none. The action hides while the selection bar is up: a shell rule, round 3 | 27 pages: 2.0, 2.1, 2.2, 2.3, 3.0, 3.2 (+ unmapped, ready), 3.3, 3.4, 3.5, 3.6, 4.0 (+ loading, error), 4.1, 5.0, 5.1, 6.0, 6.1, 6.2, 6.3, 6.5, 7.0, 7.1, 7.2, 7.3. Occurrences: `.screenhead` 15, `.screenhead-row` 13, `.head-text` 13, `.head-action` 5, `.main-head` 10, `.h1` 24, `.sub` 22 | container: `@container (width < 26rem)`, the action full width below it | none: the head action leaves and returns at once with C1, so two primary actions never stand together |
| 2 | **Toolbar (filter and sort)** | `components/toolbar.css` | `kit/toolbar.html` | none of its own, the chips keep theirs. Full or compact by its place (Width) | 6 pages: 2.0, 4.0 (+ loading), 4.1, 6.1, 6.2. Occurrences: `.toolbar` 6, `.sortnote` 7, `.toolbar-full` 1, `.toolbar-compact` 1, `.toolbar-row` 4 | container: `@container (width < 39rem)`, the compact Filter button below it, on 2.0 only (`.toolbar-full` and `.toolbar-compact`); the other screens wear `.toolbar-row`, which wraps | none: the chips move themselves; an open filter panel (C2) is A11-1 |
| 2 | **Selection bar** | `components/selbar.css` | `kit/selbar.html` | none of its own. Hidden or present is the shell's trigger, round 3 | 3 pages: 2.0, 6.1, 6.2. Occurrences: `.selbar` 3, `.selbar--static` 2, `.selbar-note` 3 | container on the FRAME: `@container (width < 42rem)` read on `.app`, the buttons share their line below it; gutter `--gutter-page` | connection, C1: rises `--move-md` and fades in over `--dur-base` on `--ease-enter`, leaves on `--ease-exit`; the static bar does not move |
| 2 | **Action bar** | `components/actionbar.css` | `kit/actionbar.html` | none, not interactive | 9 pages: 3.2, 5.0, 5.1, 7.1, 7.2, 7.3 (measured 2026-12-22). Occurrences: `.actionbar` 9, `.actionbar-note` 2 | container: `@container (width < 29rem)`, the note its own line and the buttons share the next below it | none: not interactive |
| 2 | **Phase strip** | `components/phase-strip.css` | `kit/phase-strip.html` | per step: upcoming, current, done. Not interactive | 9 pages: 2.1, 2.2, 3.2 (+ unmapped, ready), 6.1, 6.2, 6.3 (+ generating). Occurrences: `.steps` 9, `.step` 27, `.step-n` 27, `.step-sep` 18 | fluid: it wraps | none: not interactive; the step change (S2) arrives with its document, fork A (Step 6); a live advance in one document is A11-13 |
| 2 | **Breadcrumb** | `components/breadcrumb.css` | `kit/breadcrumb.html` | hover, focus-visible | 16 pages: 3.2, 3.3, 3.6, 4.0, 4.1, 5.0, 5.1, 9.0, 9.1, 9.2 (measured 2026-12-22). Occurrences: `.breadcrumb` 16, `.bc-sep` 18 (with its own rule since Step 5) | fluid + container query: gutter `--gutter-page`; under the 360 frame (`@container (width < 22.5rem)` on `.app`) the chain becomes a back chevron plus the parent (S5-5, the owner's option A) | response: hover fades the link ink, `--dur-fast`; new, it changed at once |
| 2 | **Skeleton card** | `components/skeleton-card.css` | `kit/skeleton-card.html` | none, not interactive. The shimmer is the bar atom's | 3 pages: 2.2, 4.0 (+ loading), 6.3 (+ generating). Occurrences: `.skelrow` 6, `.skelcard` 7 | does not adapt: the column it stands in gives the width | none: the shimmer is the bar atom's |
| 2 | **Legal TOC** | `components/legal-toc.css` | `kit/legal-toc.html` | hover, focus-visible | 3 pages: 9.0, 9.1, 9.2. Occurrences: `.legal-toc` 3, `.legal-toc-t` 3 | fluid + container query: it wraps; from a 46rem place, the legal document's threshold, it is the sticky rail and its links stand in a column (round 3) | response: hover fades the link ink, `--dur-fast`; new, it changed at once |
| 2 | **Auth card** | `components/auth-card.css` | `kit/auth-card.html` | none, not interactive. Three content forms. The title zone is `.auth-title` on the page `h1` since Stage 12 Step 1 (B-20), renamed from the earlier h2 class | 6 pages: 1.0, 1.1 (+ mismatch, SSO), 1.2 (+ expired). Occurrences: `.auth-wrap` 6, `.auth-card` 10, `.auth-title` 10, `.auth-step` 6, `.auth-value` 6, `.auth-or` 4, `.auth-switch` 6, `.auth-sent` 2 | container: the sheet stops at 25rem | none: not interactive |
| 2 | **Marketing tier card** | `components/tier-card.css` | `kit/tier-card.html` | none, not interactive | 1 pages: 0.0. Occurrences: `.tier` 4, `.tier-name` 4, `.tier-price` 4, `.tier-unit` 2, `.tier-feat` 4 | fluid, through its placer: the marketing grid, auto-fit from `min(13.75rem, 100%)` (round 3) | none: not interactive |
| 2 | **Marketing step card** | `components/step-card.css` | `kit/step-card.html` | none, not interactive | 1 pages: 0.0. Occurrences: `.mk-step` 3, `.mk-step-n` 3, `.mk-step-t` 3, `.mk-step-d` 3 | fluid, through its placer: the marketing grid, auto-fit from `min(13.75rem, 100%)` (round 3) | none: not interactive |
| 2 | **Toast** | `components/toast.css` | `kit/toast.html` | none of its own; the close button keeps its own | 2 pages: 8.4 (+ link copied). Occurrences: `.toast` 2, `.toast-dock` 2, `.toast-line` 2 | container: stops at `--container-text`; its dock stands above the bottom tabs by `--size-tabs`, under the shell point only | connection: rises and fades in, the values of C1 |
| 2 | **Claim** | `components/claim.css` | `kit/claim.html` | hover, focus inside, traced | 4.0, 4.1 | container: `@container threads (width >= 56rem)`, the strip leaves | response: the ground, `--dur-fast` |
| 3 | **App header** | `components/app-header.css` | `kit/app-header.html` | per tab: rest, hover, current (`.active`), focus-visible. Tabs drawn from 37.5rem | 29 pages (counted by `.appbar`): 2.0, 2.1, 2.2, 2.3, 3.0, 3.2 (+ unmapped, ready), 3.3, 3.4, 3.5, 3.6, 4.0 (+ loading, error), 4.1, 5.0, 5.1, 6.0, 6.1, 6.2, 6.3 (+ generating), 6.5, 7.0, 7.1, 7.2, 7.3, 8.0. Occurrences: `.appbar` 29, `.brand` 46, `.navtabs` 29, `.spacer` 41 | point: the shell swap, `@media (min-width: 37.5rem)`, Step 3; sticky from it | response: tab hover fades the ink, `--dur-fast`, from 37.5rem; the current tab arrives with its document |
| 3 | **Bottom tabs** | `components/bottom-tabs.css` | `kit/bottom-tabs.html` | per tab: rest, current (`.active`), focus-visible. Drawn below 37.5rem only | 29 pages: 2.0, 2.1, 2.2, 2.3, 3.0, 3.2 (+ unmapped, ready), 3.3, 3.4, 3.5, 3.6, 4.0 (+ loading, error), 4.1, 5.0, 5.1, 6.0, 6.1, 6.2, 6.3 (+ generating), 6.5, 7.0, 7.1, 7.2, 7.3, 8.0. Occurrences: `.bottomtabs` 29, `.btab` 116 | point: the same swap, drawn below 37.5rem, Step 3 | none: no hover; the current tab arrives with its document |
| 3 | **App footer** | `components/app-footer.css` | `kit/app-footer.html` | none, not interactive | 31 pages: 2.0, 2.1, 2.2, 2.3, 3.0, 3.2 (+ unmapped, ready), 3.3, 3.4, 3.5, 3.6, 4.0 (+ loading, error), 4.1, 5.0, 5.1, 6.0, 6.1, 6.2, 6.3 (+ generating), 6.5, 7.0, 7.1, 7.2, 7.3, 8.0, 8.1, 8.2. Occurrences: `.appfoot` 31 | does not adapt: one line that wraps; its gutter is the frame inset plus 22px, the page's own | none: not interactive |
| 3 | **Site footer** | `components/site-footer.css` | `kit/site-footer.html` | per link: hover, focus-visible. Two content forms, full and compact (`.site-footer--compact`) | 10 pages: 0.0, 1.0, 1.1 (+ mismatch, SSO), 1.2 (+ expired), 9.0, 9.1, 9.2. Occurrences: `.site-footer` 10, `.site-footer-brand` 4, `.site-footer-tag` 4, `.site-footer-cols` 4, `.site-footer-col` 8, `.site-footer-h` 8, `.site-footer-legal` 4, `.site-footer--compact` 6. On 9.x the footer link to the page carries `aria-current` (R12-15); the compact word stands at the start of its 44px box (R12-10) | container: `@container (width < 34rem)` on the frame, the full form's gaps tighten; the compact line wraps. Every link a 44px target, extended | none: the link ink changes at once, as the one-off did |
| 3 | **Public bar** | `components/public-bar.css` | `kit/public-bar.html` | none, not interactive | 13 pages: 0.0, 1.0, 1.1 (+ mismatch, SSO), 1.2 (+ expired), 6.4, 8.1, 8.2, 9.0, 9.1, 9.2. Occurrences: `.public-bar` 13, `.public-tag` 13 | does not adapt: no destinations to swap; a 22px gutter at every width, the brand's | none: not interactive |
| 3 | **Empty / error state block** | `components/state.css` | `kit/state.html` | none, not interactive; its exits keep the button's. Glyph by kind: `i-alert` a failure, `i-clock` a planned wait; optional note zone, a `.notice` before the exits, 8.2 only (Stage 12 Step 4, Q-27, Q-28) | 8 pages: 2.1, 2.3, 3.4, 4.0 (+ error), 6.5, 8.0, 8.1, 8.2. Occurrences: `.state` 8, `.state-t` 8, `.state-d` 8, `.state-actions` 7, `.state--inline` 2 | container: `max-width: 27.5rem` (440px until Stage 10); the inline description keeps 60ch | none: not interactive; its exits keep the button's |
| 3 | **Form** | `components/form.css` | `kit/form.html` | none of its own; the error is the field's line. Submitting `[?]` | 7 pages: 1.0, 1.1 (+ mismatch, SSO), 1.2 (+ expired), 7.3. Occurrences: `.form` 9 | container: `max-width: var(--container-text)` (52ch); it had no measure | none: submitting needs a busy button, A11-9 |
| 3 | **Panel** | `components/panel.css` | `kit/panel.html` | none, not interactive; the controls in it keep theirs | 2 pages: 5.0, 5.1 (measured 2026-12-22). Occurrences: `.panel` 2, `.panel-t` 2 | does not adapt: it stops at the measure, `--container-text` on its `--type-xs` face (410px at 1280, the notice's edge; Stage 12 Step 4, the owner); what is inside adapts by its own rules | none: not interactive; the 3.6 collapsed form (C8) waits for A11-7 |
| 3 | **Dialog** | `components/dialog.css` | `kit/dialog.html` | none, not interactive. Generating is the 6.3 loading form | 4 pages: 3.6, 6.3, 8.4 (measured 2026-12-22). Occurrences: `.dialog` 4, `.dialog-actions` 3 | container: `max-width: 28.75rem` (460px until Stage 10) | none in Step 3: the generating form (S4) and its opening (C5) are Step 4 |
| 3 | **Consent strip** | `components/consent.css` | `kit/consent.html` | none of its own; its buttons, link and checkbox keep theirs. Two forms: banner, settings | 2 pages: 8.3 (+ settings). Occurrences: `.consent` 2, `.consent-actions` 2, `.consent-rows` 1 | container: `@container (width >= 48rem)` on the frame, text left and the choice right in 28.5rem | none: it is there when the page opens |
| 3 | **Thread map** | `components/thread-map.css` | `kit/thread-map.html` | tracing | 0.0, 2.0, 3.0, 3.5, 3.6, 4.0 and its states, 5.0, 5.1 | container: `@container threads (width >= 56rem)` on itself, columns side by side and the lines | response: the other lines dim, `--dur-fast` |
| 3 | **Legal document** | `components/legal-doc.css` | `kit/legal-doc.html` | related links: hover, focus-visible. Title `.legal-title`, the 6.4 title step (B-21); the crumb zone was removed at Stage 12 Step 1 and 9.x wears the breadcrumb (B-10) | 3 pages: 9.0, 9.1, 9.2. Occurrences: `.legal-title` 3, `.legal-meta` 3, `.legal-prose` 6, `.legal-related` 3, `.legal-body` 3 | container: the prose reads `--container-text`; `.legal-body` becomes a sticky contents rail beside the prose by `@container (width >= 46rem)` on the public column (B-27); in the 45rem column it stays in flow | response: the related links underline at once; the crumb fade left with the crumb (the breadcrumb fades its own) |
| 3 | **Account shell** | `components/account-shell.css` | `kit/account-shell.html` | per nav item: hover, current, focus-visible | 4 pages: 7.0, 7.1, 7.2, 7.3. Occurrences: `.acct-layout` 4, `.acct-nav` 4, `.acct-nav-home` 4, `.acct-nav-link` 12, `.acct-panel` 4, `.acct-id` 1, `.acct-id-name` 1, `.acct-id-meta` 1, `.acct-section-t` 6 (an `h2` since Step 5, R12-3), `.acct-seclink` 1 | container query: the nav is a 13rem rail beside the panel by `@container (width >= 35rem)` on the page column (821px viewport until Stage 10) | response: nav hover fades ink and ground, `--dur-fast`; the current item arrives with its document |
| 3 | **Public document (shared brief)** | `components/public-doc.css` | `kit/public-doc.html` | none, not interactive | 1 pages (counted by `.pub-h1`): 6.4. Occurrences: `.public-main` 13, `.public-eyebrow` 2, `.pub-h1` 1, `.pub-lede` 1, `.pub-meta` 1, `.pub-key` 1, `.pub-rationale` 1, `.pub-h2` 3, `.pub-theme` 3, `.pub-quote` 6, `.pub-cites` 1, `.pub-sources` 1, `.pub-method` 1, `.pubfoot` 1 | container + fluid: column 45rem, padding fluid (sides `--gutter-page`), declares `container-type`; `@container (width < 21rem)`: the confidence follows the label; the lede, rationale, theme summaries and method note stop at `--container-text` (Step 6) | none: not interactive |
| 3 | **Marketing page shell** | `components/marketing-shell.css` | `kit/marketing-shell.html` | none, not interactive | 1 pages (counted by `.mk-hero`): 0.0. Occurrences: `.mk-hero` 1, `.mk-h1` 1, `.mk-lead` 1, `.mk-cta` 3, `.mk-note` 2, `.mk-section` 7, `.mk-h2` 7, `.mk-section-sub` 5, `.public-main--wide` 4 | container + fluid: the wide column is `--container-page`; the card grid auto-fits from `min(13.75rem, 100%)`; the lead, section subs and notes stop at `--container-text` (Step 6) | none: not interactive |
| 3 | **Screen shell** | `components/screen-shell.css` | `kit/screen-shell.html` | none of its own. Owns the selection trigger, the notice gutter, the centring of a lone state or dialog | 46 pages (counted by `.app`): 0.0, 1.0, 1.1 (+ mismatch, SSO), 1.2 (+ expired), 2.0, 2.1, 2.2, 2.3, 3.0, 3.2 (+ unmapped, ready), 3.3, 3.4, 3.5, 3.6, 4.0 (+ loading, error), 4.1, 5.0, 5.1, 6.0, 6.1, 6.2, 6.3 (+ generating), 6.4, 6.5, 7.0, 7.1, 7.2, 7.3, 8.0, 8.1, 8.2, 8.3 (+ settings), 8.4 (+ link copied), 9.0, 9.1, 9.2. Occurrences: `.appmain` 29, `.app` 46, `.public-main` 15 | point + container: the page frame (`--container-page`), declares both places (`.appmain`, `.app`); a notice in the frame takes `--gutter-page` | none of its own: its C1 trigger carries the bar's shown pose, enter curve and starting pose |

# Stage 09 Step 2: the pattern register

*One row per pattern. A pattern exists in this system when it has: its css in
`design/system/patterns/`, its `@import` in the patterns group of `index.css` after the organisms,
its page in `design/kit/`, its entry in `PATTERNS` of `design/kit/_nav.js`, this row, and three
grey screens named. The count is the grey corpus; the colour pages are the proof (Stage 09 Step 1).
When to take a pattern and when the components: `design/kit/patterns.html`.*

| Pattern | CSS | Page | Built from | Grey screens (the count) | Colour pages (the proof) | Width (Stage 10) | Motion (Stage 11) |
|---|---|---|---|---|---|---|---|
| **Grouped list** | `patterns/grouped-list.css` | `kit/grouped-list.html` | Group heading (atom) over each body: a `.list` of Source rows, Saved brief rows, Evidence snippets or Skeleton cards (molecules); a `.src-avail` grid of Source cards (molecule); an inline Empty state (organism); a `.listnote` (one-off) | 3.0, 4.0, 6.0. With their states 8 pages: 3.0, 3.4, 3.5, 4.0, 4.1, 4.0 loading, 6.0, 6.5 | 3 of 3 screens, 8 pages: `sources`, `sources-empty`, `sources-sync-error`, `theme`, `theme-low-signal`, `theme-loading`, `briefs`, `briefs-empty` | container: declares `container-type` for the rows it places; the heading `@container (width < 20rem)` | none: no state of its own; its parts move by their own rows |
| **Filtered list** | `patterns/filtered-list.css` | `kit/filtered-list.html` | Toolbar (molecule, with Filter chip, action link, inline Group heading, Button) over the list it filters: Theme card rows (molecule), a Grouped list (pattern) of Evidence snippets, or an `ol.list` of Composer brief rows (molecule) | 2.0, 4.0, 6.1. With their states 6 pages: 2.0, 4.0, 4.1, 4.0 loading, 6.1, 6.2 | 3 of 3 screens, 6 pages: `synthesis`, `theme`, `theme-low-signal`, `theme-loading`, `build-brief`, `build-brief-thin-warning` | container: declares `container-type` for the toolbar and the list; nothing of its own adapts | none: no state of its own; its parts move by their own rows; a chip re-filters in place, an instant recompute with no job |

**Candidates**, on two grey screens and waiting for a third, are listed on `kit/patterns.html`,
section "Candidates": a group heading over an inline empty state (3.0, 6.0), the list and its
"Load more" foot (2.0, 4.0), a section title over the provenance list (3.6, 5.0), a form that ends
in the action bar (3.2, 3.3).

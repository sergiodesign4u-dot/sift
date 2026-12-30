# IA Node 2.0 - Synthesis view (app home) - Sift

*Page. Group: pages. The tap-0 main-job surface, and the owner of the canonical confidence indicator, theme card, and filter control. Source of truth for ia/synthesis.html. Follows ia/docs/pages/_template.md. Detail Layer, Step 5.*
*No em dash. Analysis is English; product UI labels are English (US / EU market).*

## Page

- **Page:** Synthesis view · **Type:** page · **Node:** 2.0 · **Index:** noindex (private app)
- **Purpose:** the ranked, trustable picture of what customers need most, so the PM opens Sift and sees the decision surface first.
- **Serves:** Main, J2, J3, E1.
- **URL / slug:** `/app` (default landing after login) · **Breadcrumbs:** none (app home).

## Content blocks (priority, mobile-first)

*Composition from `ia/docs/blocks.md`, Type 2 (ranked decision list). Every block below carries a
trace there. Block order is mobile-first; density is reasoned from desktop, because that is where the
PM does the work.*

1. **App header** (Navigation 0.1, logged-in variant; Synthesis active).
2. **Page head:** H1 plus one line that names the next move, not the page. At rest the single primary
   action **Build brief** stands beside the name, at every width, so nothing moves when a tick hides it.
3. **Scope, drawn:** the result count and its denominator, 12 themes from 2,904 of 3,750 items. This is the
   honesty anchor for everything below it: a ranking with no denominator cannot be checked. Every item of the
   workspace stands on one strip: the items of the themes shown in their colours, the rest of the window, and what is
   older. A key says the three counts in words. Beside it, or above it on a phone, one line says when the synthesis ran and from
   how many sources. The recency facet narrows the ranking, not only the list: its default is the last 30 days. The scope
   restates itself when a filter narrows the list (the owner, 2026-12-15; drawn 2026-12-23).
4. **Filter and sort bar** (canonical filter / sort control): facets carry counts, an active facet is
   visibly on, and a clear-all appears only while something is filtered. Sort names its default.
5. **Ranked theme list:** the canonical theme card, one per theme, in signal-rank order. The card
   carries an explicit rank number, the theme label, one representative verbatim quote, the sources
   that fed it plus recency, the confidence indicator, a select control, and a drill affordance.
6. **Load more, with the remaining count** (`Load 6 more themes`). The denominator stays visible as the
   list grows.
7. **Brief panel:** what is selected, and one action, Build brief (to 6.1): a priority is kept only in the
   order of the brief. On desktop it is a panel to the right of the list, always there: the names and
   counts of the selected themes, their total, and, while nothing is selected, one line that says to
   select a theme. On a phone it is a bar above the bottom tabs, and it appears only when at least one
   theme is selected. While a theme is selected, the head action in block 2 is hidden, so the screen
   never shows two primary actions. (Decided and built 2026-12-22, the redesign.)
8. **App footer** (0.2, minimal).

**What changed against the first Detail-layer pass (and why):** blocks 3, 6 and the counts in 4 are
new; blocks 5 and 7 changed shape. The first pass listed header, filter, list, actions, footer, which
is the median composition of any list page and is what made the wireframe thin. The two blocks that
change the character of the screen are the scope line (block 3) and the representative quote on the
card (block 5): together they turn a list of labels into evidence at a glance with a stated
denominator. Traced in `ia/docs/blocks.md` rows 4, 5, 6, 8, 10, 17, 19.

## States (each a node in the map)

Every state keeps blocks 1 and 2 (app header, screen head) and, once a source is connected, keeps block 3, the scope line, in
the form that state can honestly fill. The screen is always identifiable, and the denominator is
always stated. 2.1 has none, because nothing has come in. What the states drop is the filter toolbar: its facets
carry counts (block 4), and a control that cannot state its counts is a control that lies.

- **Populated** (default): the ranked theme list.
- **Filter open:** a facet chip of the full row, and in a narrow place the one Filter button, opens the same dialog over 2.0, so it is a state of this page and not
  a page of its own, as the dialogs of 3.6 and 7.2. It holds the three facets of block 4, each a named group with every value and
  its count: source (all / Intercom / CSV, items of the workspace), recency (last 7 / 30 / 90 days, items in the range) and
  confidence (all / strong only, themes). One value is on in each group; with no range on, after Clear filters, the whole workspace counts. The list stands behind the dialog and cannot be seen
  change, so nothing changes until the person says so: the closing action names what they will get, `Show 12 themes`, and its
  number follows the choice. Clear filters stands apart from it. Escape and a press outside close the dialog and leave the list as
  it was. Focus stays inside and returns to the control that opened it. Sort is not in it: the row names the order beside the button. (2026-12-23, backlog A11-1 and H13-34.)
- **2.1 First-run empty (no sources):** the picture of 2.0 with nothing in it yet, and the first action in it, on the
  first screen at every width (rebuilt 2026-12-22, `docs/decisions.md`). One line under the title. Then the three columns of 2.0:
  a card "Start with one source" with one primary action, Import a CSV (to 3.2), and a second, Connect Intercom (to 3.3);
  three outlined places that say what the themes will hold, the last one a low signal; an outlined place for the brief.
  The columns say what the three-step strip said (the As-Is barrier that ingestion is a black box), so the strip is gone, and
  so is the scope line: a count of zero of everything is not a denominator. The places carry words in the future tense, never
  example data and never skeleton bars. This is the activation fork (Flow 1).
- **2.2 Loading / synthesizing:** the scope line states what is already known (the item count and the
  source count) and what is not (the themes). The step strip carries the phase, ingest already
  ticked. Skeleton rows are shaped like the real theme card, label, quote, provenance, so the
  skeleton is a promise the screen keeps (Flow 0, Flow 1). A ball of yarn unwinds by the share of the
  work done, a picture of the strip and never the only sign of it. When the work ends 2.0 opens by itself.
- **2.3 Error:** synthesis failed; retry (to 2.2) or go to Sources (3.0). Never a dead-end. The scope
  line states what is still true and links to it: the last complete synthesis did not disappear
  because this run failed, and design principle 3 makes that a thing to say rather than to imply.

## Components

- **Navigation** (0.1, logged-in). **Footer** (0.2, app minimal).
- **OWNS (canonical, defined here, referenced elsewhere):** Confidence indicator, Theme card, Filter / sort control. See the canonical definitions below.

## Filters / facets

The canonical filter control: filter by source (CSV / Intercom), recency (last 7 / 30 / 90 days), and confidence (all / strong only). Sort by signal rank (default), volume (n), or recency. This is a page-level control, not a facet system; it is reused, lightly, on 3.0 Sources.

## Primary CTA

Open a theme (drill to 4.0), or Build brief (to 6.1) after selecting themes.

## Adaptive

- **Mobile (360px):** the filter bar collapses to a single Filter button opening a dialog (States, Filter open), and the
  button carries the active-facet count so the narrowing stays visible. The scope line stays, because
  it is the honesty anchor and it is one short line. Theme cards stack full width; the rank number and
  the confidence indicator stay on the card; the representative quote clamps to two lines. The
  brief panel is a bar that rises above the bottom tabs. Bottom tabs carry the primary destinations.
- **Desktop:** the brief panel stands to the right of the list. The filter row is inline with its counts and the clear-all; the scope line sits between
  the head and the row. Cards stay a single dense column (not a grid: the eye compares ranks down one
  axis), with the quote on its own line and provenance and confidence aligned right. The head keeps
  the Build brief action at rest.

## SEO and accessibility

- **noindex** (private app), `robots: noindex, follow`. No schema.
- Accessibility: the theme list is a semantic list; each card is a link to 4.0 with an accessible name; the confidence indicator is not color-only (it carries the count text and a badge word); filter controls are labeled; targets at least 44px.

## Canonical component definitions (owner: 2.0)

### Confidence indicator (D2 mandatory, the differentiator condition)

- **What it shows:** the evidence count (`n=X` in the documents, "42 items" on the screen), plus a `low signal` badge when the evidence is thin. Day-one scope only; source diversity and time range are v2 (D2).
- **Not color-only:** the count and the badge word carry the meaning, so it survives grayscale and colorblindness.
- **States:** strong (10 items or more, no badge) and low signal (below 10 items, badge shown). The threshold is the owner's decision D-6 (`docs/decisions.md`), an MVP assumption; tuning it is v2.
- **Referenced by:** 4.0 Theme detail, 4.1 low-signal variant, 6.1 Build brief, 6.4 Shared brief.

### Theme card

- **Fields, in reading order:** select control, **rank number** (explicit, so the ranking claim is
  quotable and re-checkable), theme label in the customer's language, **one representative verbatim
  quote** from the cluster, provenance line (which sources fed it, plus the latest feedback date),
  the confidence indicator (`n=X` plus the low-signal badge), and a drill affordance.
- **Why the quote is on the card:** the trust chain starts before the click. Competitors put the body
  of a single post there; a theme is not a post, so ours carries a quote that stands for the cluster.
  This is the block that separates a list of labels from evidence at a glance
  (`ia/docs/blocks.md`, Type 2, row 10).
- **Provenance is which sources, not who:** thin-but-broad and loud-but-narrow must look different at
  a glance. A theme with only one source says so rather than leaving the field blank.
- **Behavior:** the whole card links to 4.0 Theme detail; the select control adds it to a brief.
- **Referenced by:** 6.1 (selection list), 6.4 (shared brief).

### Filter / sort control

- **Filters:** source, recency, confidence. Each facet **carries its count** (the toolbar chips read `2 / 2,904 / 12`, sources, items in range, themes; the source
  facet keeps the corpus count in the open filter, `All sources 3,750`, `Intercom 2,910`), because a filter that hides how much it excludes is dishonest, and the source
  counts double as a coverage signal no competitor shows.
- **Active state is visible:** a facet that is on reads its value rather than "all", and a clear-all
  appears beside the row only while something is filtered. Without this, a narrowed list reads as the
  whole truth (`ia/docs/blocks.md`, Type 2, row 5).
- **Sort:** signal rank (default, and the default is named on the control), volume, recency. The sort
  label says what it ranks by; a vague word like "trending" would hide its formula.
- **Behavior:** filters narrow the list in place and the scope line restates itself; an empty filtered
  result shows a recover-by-loosening message, not a dead-end.
- **Referenced by:** 3.0 Sources (a lighter variant, status and type filters).

## Mockup notes (ia/synthesis.html)

Black and white, wireframe level, desktop and mobile (360px). Shows the populated list with theme cards and confidence indicators, the filter bar, and the three states (empty, loading, error). Color, brand, and real data arrive later.

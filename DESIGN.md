---
name: Sift
description: Customer feedback drawn as threads, from the source through a theme to the decision. Light by default, aubergine in the dark.
colors:
  page: "#F3F1F7"
  surface: "#FFFFFF"
  ink: "#24101E"
  ink-soft: "#645062"
  hairline: "#D5CEDD"
  control: "#857286"
  action: "#24101E"
  decision: "#FFC4D6"
  evidence: "#B83614"
  evidence-ground: "#FFE9F0"
  thread-1: "#F2603C"
  thread-2: "#E5A50A"
  thread-3: "#1FA371"
  thread-4: "#3C86E8"
  thread-5: "#DC5599"
  thread-6: "#8F7A6A"
  warning: "#8D6200"
  danger: "#B3261E"
typography:
  display:
    fontFamily: "Funnel Display, -apple-system, BlinkMacSystemFont, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 1.8rem + 1.4vw, 3.375rem)"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.022em"
  headline:
    fontFamily: "Funnel Display, -apple-system, BlinkMacSystemFont, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 1.6rem + 0.6vw, 2.25rem)"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Funnel Display, -apple-system, BlinkMacSystemFont, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Funnel Sans, -apple-system, BlinkMacSystemFont, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "-0.011em"
  label:
    fontFamily: "Funnel Sans, -apple-system, BlinkMacSystemFont, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.011em"
rounded:
  sm: "8px"
  md: "14px"
  lg: "22px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
    height: "44px"
  citation-marker:
    backgroundColor: "{colors.evidence-ground}"
    textColor: "{colors.evidence}"
    rounded: "{rounded.sm}"
---

# Design System: Sift

*Product design language. Rewritten on 2026-12-22 for the redesign (Threads 2, `docs/decisions.md`, "The
redesign"). The values live in `design/system/tokens.css` and the tables below are generated from it. The
language of v1.1 (dark, one cyan accent, Inter and IBM Plex Mono) stands in git under that tag.*

*In progress: the foundation is new; the form of the components is still that of v1.1 and is redrawn at
the next step of `design/concept/redesign-plan.html`. Internal document, English. No em dash anywhere.*

## Overview

**Creative North Star: "Every voice is a thread you can follow"**

One feedback item is one line. Lines leave their source, gather into a theme and run on into the brief,
so a reader sees how much stands behind a conclusion before reading a number, and can follow any line
back to the words it came from. That is the product's claim, traceability, drawn instead of asserted.

The ground is quiet: a pale lilac page, white cards, aubergine ink. The colour belongs to the themes.
Pink belongs to the decision: what was chosen, and the brief. A thin theme is a thin bundle, dashed,
with the words "low signal" beside it, so weak evidence looks weak without an alarm.

**Key Characteristics:**

- Weight is honest: 42 items look ten times heavier than 4.
- Six theme colours, each kept from the list to the brief. Never the only carrier of meaning.
- Large, plain type. The customer's words are read, not deciphered.
- Evidence before the click: quote, count and source on the row itself.
- States name the next move; nothing is a dead end.

Rejected: the recoloured wireframe (new values on the old composition), warm cozy AI (cream, terracotta,
blush gradients), generic corporate SaaS (default blue, hero illustrations of small people).

## Colors

### Roles

- **Ground:** `--bg-page` under everything, `--bg-surface` for cards. In light a raised sheet is white
  too, so its hairline and its one shadow part it from the card.
- **Ink:** `--text-primary` and `--text-secondary`. Nothing dimmer carries text.
- **Action:** `--bg-action`, aubergine on light and pink on dark. One filled action in a view.
- **Decision:** `--bg-decision`, the same pink in both themes: the brief and what is in it. Never a
  button's ground on light, never a hover.
- **Evidence:** `--text-evidence` on `--bg-evidence`, the citation and nothing else.
- **Threads 1 to 6:** `--line-thread-*` for lines, `--text-thread-*` for the number of the theme.
- **Signals:** `--text-warning` for low signal, `--text-danger` for a failure that blocks.

### Named Rules

**The Theme Keeps Its Colour Rule.** A theme gets one of six when it appears and carries it to the brief,
whatever its rank. The seventh starts the six again.

**The Never Alone Rule.** The name and the number stand beside every coloured line. Honey is both a
theme colour and the low-signal colour, so low signal is always said in words and drawn dashed.

**The Same Step Rule.** One line is one item up to 60 in the largest bundle; above that every bundle on
the screen takes the same larger step, and the screen says so.

### Two themes

The product ships light. Every role is redefined under `[data-theme="dark"]` in
`design/system/tokens.css`, and no primitive is. The pair is not a mirror: contrast is measured against
the opposite ground. The ratios stand in "Semantic roles" below, each the lowest on the grounds the role
stands on.

## Typography

**Display:** Funnel Display. **Everything else:** Funnel Sans. Both self-hosted, one variable file each.

**Character:** two cuts of one family, so the page has one voice at two volumes. Headings and the number
of a theme are set in Display, tight. There is no monospace face: numbers that are compared down a
column use tabular figures.

### Hierarchy

- **`--type-3xl`** `clamp(2.375rem, 1.9rem + 2.1vw, 4.5rem)`: 38 to 72px. The marketing first line, 0.0.
- **`--type-2xl`** `clamp(2.125rem, 1.8rem + 1.4vw, 3.375rem)`: 34 to 54px. Display: the shared brief, the name of a theme.
- **`--type-xl`** `clamp(1.75rem, 1.6rem + 0.6vw, 2.25rem)`: 28 to 36px. Headline: a screen H1.
- **`--type-lg`** `1.375rem`: 22px. Title: a section, a dialog, the name of a theme in a list.
- **`--type-md`** `1.125rem`: 18px. Reading size: a quote, a claim.
- **`--type-base`** `1.0625rem`: 17px. Body.
- **`--type-sm`** `1rem`: 16px. Every control label.
- **`--type-xs`** `0.9375rem`: 15px. Secondary line, metadata.
- **`--type-2xs`** `0.90625rem`: 14.5px. Provenance, the badge.
- **`--type-3xs`** `0.875rem`: 14px. The smallest text.

### Named Rules

**The Number Is The Meaning Rule.** The lines are a picture of the number, so the number is always text
beside them, in the ink of the theme.

**The Plain Finding Rule.** A theme statement is an editorial finding in normal case. Never uppercase,
never a chip.

## Layout

The product is one column. Two container models exist, and the choice between them is the density
decision:

- **The app frame** (`max-width: 1080px` page, app frame filling it): a bordered, 12px-radius
  container with a 52px bar, a flexible main region padded 20px by 22px, and a footer. Minimum
  height 560px so a sparse state still reads as a screen rather than as a fragment.
- **The reading column** (`max-width: 720px`, centered, padded 34px by 24px): the public brief. No
  app chrome at all, so hierarchy has to come from type and rule alone.

**Density is reasoned from the desktop, order is mobile-first.** A ranked row is a five-column grid
(check, rank, main, confidence, drill) at desktop and a four-column grid with a named-area reflow at
360px, where the confidence pill drops to its own row under the body and the representative quote
clamps to two lines. What drops on mobile is decided by asking what the desktop row can afford to
lose.

**One breakpoint, and it is the shell's.** Until Stage 10 the coloured layer changed everything at
an 820px viewport. Since Stage 10 the one viewport point is `--bp-shell-wide` (37.5rem) and it swaps
the navigation only; every other change of width is a component answering its own place. The whole
model is the section "Adaptive" below.

**Spacing is a scale, in rem.** `--space-1` to `--space-12` (4 to 32px at the default size), the
steps the product measured on real screens since Stage 07. Since Stage 10 the scale and every
spacing literal are rem at the same values, so the air grows with the reader's font size.

**Target floor: 44px.** Every interactive control has a 44px minimum hit height, with three named
exceptions, each written down rather than tolerated: the row checkbox is 24px (the AA floor, because
a 44px checkbox would double the height of every row in a ranked list), the avatar reads at 28px and
is hit at 44px through a transparent `::after` overlay, and the inline citation marker at 17px is a
typographic mark inside prose, not a target.

## Adaptive

*Stage 10. Source: `design/kit/docs/responsive.md`, shown on `design/kit/responsive.html`.*

**One layout that breathes, not three versions.** There is no mobile, tablet or desktop edition:
one layout with one named change, which looks deliberate at 360, 412, 900 and 1440 although nobody
drew those widths. 360 is the base and did not move by a pixel at this stage; every difference on a
wide screen is a row of the width audit.

**Three ways, read top down.** Fluid first (`clamp()` with a rem addend, `%`, `minmax()` with
auto-fit, `flex-wrap`); then the container (a limit and a measure, `--container-page` 85rem and
`--container-text` 52ch); a breakpoint last, only where the fluid physically cannot do the job.
The number of grid columns is not a token: `auto-fit` from `--grid-col-min` counts them.

**One point, named by the change: `--bp-shell-wide`, 37.5rem.** Its origin is the audit row "shell"
(every signed-in screen): the header row of brand, three sections and avatar measures 24.1rem, so at
360 it does not fit, and 37.5rem is the smallest width of the census above that (the grey
contract's 600). From it the header carries the three sections and is sticky; below it the bottom
tabs do. Exactly one carrier at any width, the hidden one out of the accessibility tree too. A
media query cannot read `var()`, so the two queries carry the literal and the token is the register.
The audit found no second change of behaviour, so there is no second point: two is a ceiling.

**A component measures its place, not the window.** Seventeen `@container` queries on fifteen
register rows; whoever places a component declares `container-type` (the shell for the page column
and the frame, the public column, the two patterns). A screen file holds no `@media`, no
`@container`, no `style=`, ever.

**The shell, form A.** Three sections and an account in a corner (IA, Stage 03a): the sections move
into the header from 37.5rem; no rail, because there is no second level that must stay visible.
The page frame centres one 85rem column while the grounds of the header, page and footer run full
width.

**Type and space follow the reader.** Every size and space is rem; the three heading steps and two
reading sizes are fluid from their 360 value; a font size never switches at a point.

**No new behaviour at width.** No split view: no list and detail pair reached the threshold, and
4.0 stays one dense column as the IA asks. Geometry has no theme pair; what exists only wide (the
header sections, the account rail, the legal rail) reads colour roles and was checked in the dark
theme.

## Motion

*Stage 11. Source: `design/kit/docs/motion.md`, shown on `design/kit/motion.html`.*

**Three jobs.** A movement exists when it shows where something came from
(CONNECTION), that a process is still working (STATUS), or that an action was taken (RESPONSE).
A moment with none of the three has no animation. Motion lands on states that exist; it never
invents one.

**Two durations.** `--dur-fast` 120ms for a response, `--dur-base` 240ms for a change
inside a component, plus one loop period, `--loop-period` 1.4s, off the ladder. The slow step for the appearance of a large element is not introduced: every
such appearance waits for a state that does not exist yet (backlog A11-1, A11-4, A11-5). Four
curves, no spring: `--ease-standard`, `--ease-enter`, `--ease-exit` for a change of state, and
`--ease-loop` (linear) for a loop only. One distance: `--move-md`
0.75rem; `--move-sm` is not declared until C4 or C7 has its state (A11-3, A11-6).

**Less motion is a token override.** Under `prefers-reduced-motion: reduce` the durations become
1ms and the distances 0px in `tokens.css`; every rule that reads them obeys by itself. An element
still arrives: only the movement goes. The safety net on every element was removed at Stage 11
Step 2 and does not return (the owner's decision, Step 5); what the override does not reach is a list in `motion.md`, section 7, and every row of it
is closed: a loop is replaced by its still state (the skeleton bar stays, in one even tone), the
anchor scroll is set to `auto`. Proved at Step 5 by the browser's emulation of the setting on all 92
pages at 360 and 1280: nothing runs longer than 1ms, and nothing that arrives fails to arrive.

**Frame cost.** Only `transform` and `opacity` travel: they cost the compositor alone and keep
moving while the script is busy. `width`, `height`, `top`, `left`, `margin` and `padding` are never
animated (they lay the page out again on every frame), `transition: all` is never written (it
animates what nobody ordered), and `will-change` never stands. A response changes a colour, a
ground or a line for 120 ms on the one element under the pointer: paint, no layout, kept by the
owner's decision (as is the theme card's 2px inset strip). The skeleton's
sheen moves by `transform` on a layer of its own; the bar under it is still.

## Elevation & Depth

**Shadows do not carry depth.** A card is white on the lilac page and wears a hairline; in the dark it is
one step lighter than the page. Exactly one shadow exists in the product.

### Shadow Vocabulary

- **Sheet** (`--shadow-sheet`: `0 2px 4px`, black at 40 percent in the dark theme, aubergine at 14 percent in
  the light): the dialog, the one component in the system that reads it. Tight and low. It
  is a containment device, not an elevation cue: the dialog also carries the hairline, and no
  separation rests on the shadow. The stand's frame around a screen (`.appframe` in
  `design/kit/_page.css`) borrows the same role; that frame is prototype chrome, not product.

### Named Rules

**The Tonal Depth Rule.** To raise something, move it one step up the neutral ladder and give it a
Line border. Do not add a shadow. A second shadow in this product is a defect, not a variant.

**The Inset Marker Rule.** State that belongs to a row is drawn as an inset rule on the leading edge
(`box-shadow: inset 2px 0 0` in the action colour for the selected theme), not as a background wash. The row keeps
its density and the marker survives at 360px.

## Shapes

Corners are soft and few: 8px for a mark or a control inside text, 14px for anything a hand acts on and
for a row, 22px for a sheet (the frame, the dialog, the brief). Circles are reserved for the avatar, the
numbered step and the icon disc of a state. A thread is 1.7px with a round cap.

Borders are a single hairline at 1px in `--line-hairline`, and they are the primary structural device in the
system. Where a border would have to carry meaning rather than structure, it steps up in tone
instead of in weight or hue: the switched-on chip and the completed phase step take a lighter
neutral outline, not a colored one.

Icons are Solar at Linear weight, inlined as SVG, on a 1.6 stroke with round caps and joins, drawn in
`currentColor` so they inherit the text tone they sit beside. There is one icon set in the whole
product; mixing sets is a visual desync.

## Components

*The form below is that of v1.1 and is redrawn at the next step. Its colour names read as roles: Cyan is
now the action colour (and `--text-evidence` on a citation), Canvas the page, Surface and Elevated the card
and the raised sheet, Line the hairline, Porcelain and Ash the two inks, Amber and Red the two signals.
Sizes and radii come from the new tokens.*

### Threads (draft, not kept yet)

- **Bundle** (atom): one theme's items as lines, across a row or down the edge of a card.
- **Claim** (molecule): a sentence of the synthesis with the citation it rests on.
- **Thread map** (organism): lines between columns, from 60rem of its own width; narrower, the columns stack.

### Buttons

- **Shape:** small radius (6px), 44px minimum height, 16px horizontal padding, 7px gap to an icon.
- **Primary:** Cyan fill with Canvas text. One per view. Hover is `filter: brightness(1.08)`, so the
  hover state needs no second token. Icons inside it are 15px.
- **Ghost:** transparent with a Line border and Porcelain text, same geometry as primary. Hover
  lightens the border only. This is the shape every secondary action takes; there is no third button
  emphasis.
- **Focus:** the global `:focus-visible` ring, a 2px Cyan outline at 2px offset with a 4px radius.
  Focus is the keyboard's version of active, so it takes the same color as active, and
  `:focus-visible` keeps it off a mouse click.

### Chips

- **Style:** Surface fill, Line border, Ash text, 6px radius, 44px tall, 12px horizontal padding,
  with the facet count set in mono beside the label.
- **State:** the on-chip steps up to Elevated with a lighter neutral border and Porcelain text,
  including its count. It does not take the accent, by rule.
- **Clear:** a borderless underlined text control at the end of the row, present only while
  something is filtered.

### Cards / Containers

- **Corner Style:** 12px on the app frame, 6px on inner panels.
- **Background:** Canvas for the frame, Surface for panels and the key-takeaways block.
- **Shadow Strategy:** none on inner containers. See Elevation and Depth.
- **Border:** 1px Line on everything.
- **Internal Padding:** 18px by 20px on a panel, 20px by 22px on the app main region.

### Inputs / Fields

- **Checkbox:** 24px square, Elevated fill, 4px radius, neutral outline. Checked state fills Cyan and
  draws a Canvas-colored tick with a rotated border, so the mark needs no icon asset.
- **Focus:** the global ring.
- **Text field, textarea, select:** one component, Input (`design/system/components/input.css`,
  `design/kit/input.html`), with the field label (Field label), the form field (Form field) and the
  form rhythm (Form) around it. Textarea and select were folded into Input at Stage 08 Step 5.
  They are in colour on 1.0, 1.1, 1.2, 3.2, 6.1, 6.2, 6.3 and 7.3.
- **Radio and toggle:** declared absent. The product has no such control (`design/kit/docs/inventory.md`,
  "Totals"), and none is invented.

### Navigation

- **Desktop:** a 52px Surface bar carrying the wordmark, three text tabs, and the avatar. A tab is
  Ash at rest, Porcelain on hover, and Porcelain on Elevated when active. Tabs are 44px tall inside
  a 52px bar.
- **Narrow (under 37.5rem, 600px):** the tab row is replaced by a sticky bottom tab bar on Surface with a Line
  top border. The active tab is the one place cyan appears in navigation, on both the icon and the
  label.
- **Public surfaces** carry a bar with the mark and a read-only tag, and no navigation at all.

### The Ranked Theme Row (signature component)

The component the whole product is built around, and the reason the language exists.

A single row carries, in reading order: a select checkbox, a mono rank number, the theme label in
Porcelain at 500 weight, a representative customer quote in Ash behind a leading hairline, a mono
provenance line naming which sources fed it and how recent it is, the confidence indicator (`n=X` in
mono Porcelain, plus the amber low-signal tag when the evidence is thin), and a drill affordance that
shifts 2px on hover.

Three things about it are load-bearing. The quote is on the row because the trust chain starts before
the click. The rank is written as a number because a ranking claim is only quotable if the position
is written down. And the confidence indicator is never color-only: the count and the badge word carry
the meaning, so it survives grayscale and color blindness.

### The Scope Line (signature component)

One line of Ash text under the screen head, with its numbers in mono Porcelain, stating the result
count and its denominator. It restates itself when a filter narrows the list, and it stays in every
state, including when the count is zero, because a ranking with no denominator cannot be checked. In
the error state it states what is still true and links to it.

## Do's and Don'ts

### Do:

- **Do** spend the filled action once in a view.
- **Do** put the name and the number beside every bundle.
- **Do** keep the scope line in every state, and state the denominator even when it is zero.
- **Do** put a representative customer quote on the row.
- **Do** give every state a named next move and a visible exit.
- **Do** hold the 44px target floor, and write down any exception with its reason next to it.
- **Do** measure a new pair of ink and ground in both themes before shipping it.

### Don't:

- **Don't** use a thread colour for anything but its theme: not a button, not a chart, not decoration.
- **Don't** use pink for anything but the decision (and the one action in the dark theme).
- **Don't** give two bundles on one screen different steps.
- **Don't** dress a thin theme to look strong.
- **Don't** add a second shadow, a gradient, a stock photograph or an avatar of an invented person.
- **Don't** mix icon sets. Solar Linear, inline SVG, `currentColor`, one stroke weight.
- **Don't** write a value into a class. Every value is a token.

## Tokens: two levels

Tokens live on two levels in `design/system/tokens.css`. The **primitive** level holds raw values
with no meaning: colour, type, geometry and motion. The **semantic** level holds the colour roles,
each one a `var()` onto a primitive, each one redefined under `[data-theme="dark"]`; the product
ships light, so `:root` carries the light theme. Geometry has no semantic level by rule, because there
is nothing for a theme to override in a radius: a component reads radius, space and size straight
from the primitive. A component reads colour ONLY through a semantic role. Origins are carried as
the comment beside each token in `tokens.css` has them, shortened to key words, never invented.

### Primitive

**Plum:** the neutral ramp: aubergine, from the dark ground up to the light one.

| Token | Value | Note |
|---|---|---|
| `--plum-950` | `#24101E` | the ink on light, the page on dark |
| `--plum-900` | `#331A2B` | the dark card |
| `--plum-850` | `#3E2235` | the dark raised surface |
| `--plum-800` | `#472A3D` | the dark selected row |
| `--plum-750` | `#4A2740` | the hover of the filled action on light |
| `--plum-700` | `#5A3B4F` | the dark hairline |
| `--plum-600` | `#645062` | secondary ink on light |
| `--plum-500` | `#857286` | a control edge on light |
| `--plum-450` | `#9C7C8E` | a control edge on dark |
| `--plum-400` | `#A493A8` | a heavier rule on light |
| `--plum-300` | `#D3B4C4` | secondary ink on dark |
| `--plum-200` | `#D5CEDD` | the light hairline |
| `--plum-100` | `#F3F1F7` | the light page |
| `--plum-075` | `#FBF7FD` | the light hover |
| `--plum-050` | `#FFF3F6` | primary ink on dark |
| `--white` | `#FFFFFF` | the light card |

**Rose:** the decision and the selection.

| Token | Value | Note |
|---|---|---|
| `--pink-300` | `#FFC4D6` | the brief: what was chosen. The filled action on dark |
| `--pink-100` | `#FFE9F0` | the light selected row and the ground of a citation |
| `--pink-200` | `#F2B8CB` | the edge of a citation on light |
| `--pink-500` | `#8A5A72` | the edge of a citation on dark |
| `--pink-700` | `#A3265F` | the accent as ink on light |

**Threads:** six hues, each in three steps: 300 for a dark ground, 500 for a line on light, 700 for a number on light.

| Token | Value | Note |
|---|---|---|
| `--coral-300` | `#FF7D5C` | see the group |
| `--coral-500` | `#F2603C` | see the group |
| `--coral-700` | `#B83614` | darker than the concept (#C63D1A read 4.4 on the citation ground) |
| `--honey-300` | `#FFC94D` | see the group |
| `--honey-500` | `#E5A50A` | see the group |
| `--honey-700` | `#8D6200` | see the group |
| `--jade-300` | `#7ADFB4` | see the group |
| `--jade-500` | `#1FA371` | see the group |
| `--jade-700` | `#0E7650` | see the group |
| `--sky-300` | `#8CC8FF` | see the group |
| `--sky-500` | `#3C86E8` | see the group |
| `--sky-700` | `#1F63BE` | also the keyboard ring on light |
| `--magenta-300` | `#FF9CCB` | see the group |
| `--magenta-500` | `#DC5599` | see the group |
| `--magenta-700` | `#B52F75` | see the group |
| `--clay-300` | `#D9C7B8` | see the group |
| `--clay-500` | `#8F7A6A` | see the group |
| `--clay-700` | `#75604F` | see the group |

**Signals:** low signal and failure. Low signal shares the honey hue with thread 2 and never relies on it: the word says it.

| Token | Value | Note |
|---|---|---|
| `--honey-100` | `#FFF3D6` | the ground of a warning on light |
| `--honey-200` | `#E5C67A` | its soft edge on light |
| `--honey-900` | `#4A3420` | the ground of a warning on dark |
| `--honey-800` | `#7A5A28` | its soft edge on dark |
| `--red-700` | `#B3261E` | a failure on light |
| `--red-300` | `#FF9A8A` | a failure on dark |
| `--red-100` | `#FDE7E2` | its ground on light |
| `--red-900` | `#4F1F24` | its ground on dark |

**Type.** Two faces, and the scale the product actually renders, measured on the screens. The scale
is `--type-*` and not `--text-*`, because `--text-` means ink and nothing else.

| Token | Value | Origin |
|---|---|---|
| `--font-display` | `"Funnel Display"`, system fallback | headings, the number of a theme |
| `--font-ui` | `"Funnel Sans"`, system fallback | everything else |
| `--font-mono` | `var(--font-ui)` | a name kept for the v1.1 components, gone with its last reader |
| `--type-3xl` | `clamp(2.375rem, 1.9rem + 2.1vw, 4.5rem)` | 38 to 72px. The marketing first line, 0.0 |
| `--type-2xl` | `clamp(2.125rem, 1.8rem + 1.4vw, 3.375rem)` | 34 to 54px. Display: the shared brief, the name of a theme |
| `--type-xl` | `clamp(1.75rem, 1.6rem + 0.6vw, 2.25rem)` | 28 to 36px. Headline: a screen H1 |
| `--type-lg` | `1.375rem` | 22px. Title: a section, a dialog, the name of a theme in a list |
| `--type-md` | `1.125rem` | 18px. Reading size: a quote, a claim |
| `--type-base` | `1.0625rem` | 17px. Body |
| `--type-sm` | `1rem` | 16px. Every control label |
| `--type-xs` | `0.9375rem` | 15px. Secondary line, metadata |
| `--type-2xs` | `0.90625rem` | 14.5px. Provenance, the badge |
| `--type-3xs` | `0.875rem` | 14px. The smallest text |
| `--weight-regular` | 400 | not stated |
| `--weight-medium` | 500 | not stated |
| `--weight-strong` | 650 | the one strong weight |
| `--leading-tight` | 1.2 | not stated |
| `--leading-body` | 1.6 | not stated |
| `--leading-loose` | 1.75 | document prose only |
| `--tracking-display` | -0.022em | not stated |
| `--tracking-head` | -0.02em | not stated |
| `--tracking-title` | -0.015em | not stated |
| `--tracking-body` | -0.011em | not stated |
| `--tracking-caps` | 0.07em | the micro uppercase label |

**Geometry.** No semantic level.

| Token | Value | Origin |
|---|---|---|
| `--radius-sm` | 8px | a mark or a control inside text |
| `--radius-md` | 14px | anything a hand acts on, a row |
| `--radius-lg` | 22px | a sheet: the frame, the dialog, the brief |
| `--radius-pill` | 50% | the avatar and the numbered circle |
| `--ring-width` | 2px | the keyboard ring's stroke, in `--line-focus` (Stage 09 Step 6: a literal until then) |
| `--ring-offset` | 2px | the gap between a control and its ring |
| `--ring-offset-wide` | 4px | the title input only, so the ring clears its dashed underline |
| `--space-1` | 4px | not stated |
| `--space-2` | 6px | not stated |
| `--space-3` | 8px | not stated |
| `--space-4` | 10px | not stated |
| `--space-5` | 12px | not stated |
| `--space-6` | 14px | not stated |
| `--space-7` | 16px | not stated |
| `--space-8` | 18px | not stated |
| `--space-9` | 22px | not stated |
| `--space-10` | 26px | not stated |
| `--space-12` | 32px | not stated |
| `--size-target` | 44px | the target floor. Three named exceptions, all in conventions.md |
| `--size-check` | 24px | the checkbox, at the AA floor by a named exception |
| `--size-bar` | 52px | the app bar and the public bar |
| `--measure-prose` | 92ch | the longest line the product allows anywhere |

**Motion and shadows.** Motion tokens since Stage 11 Step 2 (section "Motion" above); no theme pair.

| Token | Value | Origin |
|---|---|---|
| `--dur-fast` | `120ms` | RESPONSE; the census's one job on 150 and 120, the lower kept (motion.md, section 4) |
| `--dur-base` | `240ms` | a change inside a component; twice the fast step, under ~300 ms |
| `--ease-standard` | `cubic-bezier(0.22,1,0.36,1)` | the former `--ease`, technical decision. Ease out, restrained |
| `--ease-enter` | `cubic-bezier(0.16,1,0.3,1)` | an arrival; table C row C4, perplexity.ai measured |
| `--ease-exit` | `cubic-bezier(0.7,0,0.84,0)` | a departure; the mirror of the enter curve |
| `--ease-loop` | `linear` | a loop only: an even repeat, the tone of loading; the fourth curve, the owner's decision at Stage 11 Step 4 |
| `--loop-period` | `1.4s` | the period of a loop (the skeleton's sheen), not a step of the duration ladder; not redefined under reduce, where the loop is replaced by its still state. The owner's decision at Stage 11 Step 5 |
| `--move-sm` | not declared | an arrival that says "this one" (table C row C4, 0.25rem); born with A11-3 or A11-6. Taken out at Stage 11 Step 6: no reader |
| `--move-md` | `0.75rem` | the selection bar rising from its edge (C1) |
| `--shadow-dark` | `0 2px 4px var(--black-a40)` | the one depth, on a dark ground |
| `--shadow-light` | `0 2px 4px var(--plum-a14)` | the same depth on a light ground |

**Threads.** Geometry of a line, no theme pair.

| Token | Value | Note |
|---|---|---|
| `--thread-width` | `1.7px` | one line |
| `--thread-pitch` | `2.6` | px from one line to the next, read by the script |
| `--thread-max` | `60` | lines in the largest bundle before one line becomes more than one item |

### Semantic roles

A role paints one surface and the prefix says which. The ratio is the lowest on the grounds the role stands on.

| Role | Surface | Light | Dark | Paints | Lowest contrast light / dark |
|---|---|---|---|---|---|
| `--bg-page` | fill | `--plum-100` | `--plum-950` | the ground of every screen | none of its own |
| `--bg-surface` | fill | `--white` | `--plum-900` | card, panel, bar | none of its own |
| `--bg-raised` | fill | `--white` | `--plum-850` | a surface above another: dialog, toast | none of its own |
| `--bg-action` | fill | `--plum-950` | `--pink-300` | the one filled action | none of its own |
| `--bg-decision` | fill | `--pink-300` | `--pink-300` | the brief: what was chosen. The same in both themes, and its ink is --text-on-decision | none of its own |
| `--bg-selected` | fill | `--pink-100` | `--plum-800` | a row that is chosen or traced | none of its own |
| `--bg-evidence` | fill | `--pink-100` | `--plum-800` | under a citation | none of its own |
| `--bg-warning` | fill | `--honey-100` | `--honey-900` | low signal, a recoverable failure | none of its own |
| `--bg-danger` | fill | `--red-100` | `--red-900` | a failure that blocks | none of its own |
| `--text-primary` | ink | `--plum-950` | `--plum-050` | every heading, label and name | 16.04 / 13.07 |
| `--text-secondary` | ink | `--plum-600` | `--plum-300` | metadata, placeholder, a recessed label | 6.54 / 7.47 |
| `--text-on-action` | ink | `--white` | `--plum-950` | on --bg-action | 17.98 / 12.09 |
| `--text-on-decision` | ink | `--plum-950` | `--plum-950` | on --bg-decision | 12.09 / 12.09 |
| `--text-evidence` | ink | `--coral-700` | `--coral-300` | the citation marker | 5.08 / 5.00 |
| `--text-warning` | ink | `--honey-700` | `--honey-300` | the low-signal word | 4.91 / 7.61 |
| `--text-danger` | ink | `--red-700` | `--red-300` | the field error | 5.51 / 6.59 |
| `--text-accent` | ink | `--pink-700` | `--pink-300` | the brand mark and "you are here" | 6.25 / 9.51 |
| `--text-thread-1` | ink | `--coral-700` | `--coral-300` | a number or a word in the colour of theme 1 | 5.24 / 5.62 |
| `--text-thread-2` | ink | `--honey-700` | `--honey-300` | a number or a word in the colour of theme 2 | 4.83 / 9.23 |
| `--text-thread-3` | ink | `--jade-700` | `--jade-300` | a number or a word in the colour of theme 3 | 5.03 / 8.78 |
| `--text-thread-4` | ink | `--sky-700` | `--sky-300` | a number or a word in the colour of theme 4 | 5.22 / 7.96 |
| `--text-thread-5` | ink | `--magenta-700` | `--magenta-300` | a number or a word in the colour of theme 5 | 5.16 / 7.32 |
| `--text-thread-6` | ink | `--clay-700` | `--clay-300` | a number or a word in the colour of theme 6 | 5.29 / 8.63 |
| `--line-hairline` | line | `--plum-200` | `--plum-700` | DECORATIVE. Dividers and card edges | 1.37 / 1.46 |
| `--line-control` | line | `--plum-500` | `--plum-450` | IDENTIFYING. An input, a chip, an outlined button | 3.95 / 3.83 |
| `--line-focus` | line | `--sky-700` | `--honey-300` | IDENTIFYING. The keyboard ring | 5.22 / 9.23 |
| `--line-strong` | line | `--plum-400` | `--plum-450` | DECORATIVE. Where a block starts | 2.56 / 3.83 |
| `--line-evidence` | line | `--pink-200` | `--pink-500` | DECORATIVE. The edge of a citation | 1.50 / 2.55 |
| `--line-warning` | line | `--honey-200` | `--honey-800` | DECORATIVE. The edge of the low-signal badge | 1.48 / 2.24 |
| `--line-warning-strong` | line | `--honey-700` | `--honey-300` | IDENTIFYING. The rule of a warning band | 4.83 / 9.23 |
| `--line-danger` | line | `--red-700` | `--red-300` | IDENTIFYING. The rule of an error band | 5.83 / 6.90 |
| `--line-thread-1` | line | `--coral-500` | `--coral-300` | the lines of theme 1. A drawing: the name and the number beside it carry the meaning | 2.88 / 5.62 |
| `--line-thread-2` | line | `--honey-500` | `--honey-300` | the lines of theme 2. A drawing: the name and the number beside it carry the meaning | 1.93 / 9.23 |
| `--line-thread-3` | line | `--jade-500` | `--jade-300` | the lines of theme 3. A drawing: the name and the number beside it carry the meaning | 2.87 / 8.78 |
| `--line-thread-4` | line | `--sky-500` | `--sky-300` | the lines of theme 4. A drawing: the name and the number beside it carry the meaning | 3.25 / 7.96 |
| `--line-thread-5` | line | `--magenta-500` | `--magenta-300` | the lines of theme 5. A drawing: the name and the number beside it carry the meaning | 3.23 / 7.32 |
| `--line-thread-6` | line | `--clay-500` | `--clay-300` | the lines of theme 6. A drawing: the name and the number beside it carry the meaning | 3.63 / 8.63 |
| `--bg-hover` | fill | `--plum-075` | `--plum-850` | a row under the pointer | none of its own |
| `--bg-action-hover` | fill | `--plum-750` | `--white` | the filled action under the pointer | none of its own |
| `--line-hover` | line | `--plum-600` | `--plum-300` | an outlined control under the pointer | 6.54 / 7.47 |
| `--step-current-line` | line | `--plum-950` | `--plum-050` | LINE. The ring of the current phase | 16.04 / 13.07 |
| `--tier-mark` | fill | `--plum-400` | `--plum-450` | FILL. The bullet of a plan feature | none of its own |
| `--opacity-disabled` | none | 0.50 | 0.50 | a control that cannot act is dimmed, never repainted | exempt (WCAG 1.4.3) |
| `--shadow-sheet` | depth | `--shadow-light` | `--shadow-dark` | the dialog, the toast | no separation rests on it |

### Declared literals

These values stay off the type ramp and the radius scale on purpose. Each is kept byte for byte from
the flat kit and declared on its component page. No value moves without a decision stated as
"variable, value, why". This list exists so that a detector which reads this document does not flag
them as drift.

| File | Literal | Line |
|---|---|---|
| `design/system/components/marketing-shell.css` | 16px (`.mk-lead`) | 18 |
| `design/system/components/marketing-shell.css` | 27px (`.mk-h1`, narrow) | 28 |
| `design/system/components/public-doc.css` | 15.5px (`.pub-lede`) | 21 |
| `design/system/components/public-doc.css` | 24px (`.pub-h1`, narrow) | 67 |
| `design/system/components/state.css` | 19px (`.state-t`) | 23 |
| `design/system/components/step-card.css` | 15px (`.mk-step-t`) | 15 |
| `design/system/components/theme-card.css` | 18px (`.theme-drill`) | 43 |
| `design/system/components/tier-card.css` | 1px radius (`.tier-feat li::before`) | 19 |

### Not product tokens

`--pf-*` (the purple roadmap rail, shared with `research/research.html`) is prototype chrome for the
portfolio site around the product. It lives in `design/_panel.css`, is not part of the product
language, does not enter the component kit, and is excluded from this document on purpose.

## Contributing to the system

The system grows in one direction only: anything new appears in `design/system/` first and on a
screen second, never the other way round. A screen is where the language is used, not where it
grows, so a screen carries no style of its own. There are five ways in, and each has its address:

- **A value** goes into `design/system/tokens.css` at its level: a raw value as a primitive with
  its origin, a colour as a semantic role with its dark pair and its contrast measured in both
  themes. A state is a token, never a style, and it arrives in both themes in the same edit. The
  decision is said out loud as "variable, value, why", and from the token it reaches every screen.
- **A component** is five things before its first use: its css in `design/system/components/`, its
  page in `design/kit/` (anatomy, variants, when to use it, rule and anti-rule, states in both
  themes), its registry entry and its inventory row, both with its level, and its `@import` in the
  group of its level in `index.css`, never at the end.
- **A composition** becomes a pattern only when three grey screens already stand that way. It goes
  into `design/system/patterns/`, holds the space between its parts and nothing else, and is
  imported after the components. On two screens it stays markup and waits as a candidate.
- **A block on one screen** is not a component: it goes into `design/system/one-off.css` with no
  page, and a second occurrence makes it a component with the five things.
- **A usage rule** (how many of a component, next to what, where never) is written once in
  `design/kit/docs/architecture.md`, with where it was taken from, and copied short onto the page
  of each component it names.

Anything a screen needs that none of the five covers is not drawn in by hand: it is a row in
`design/kit/docs/backlog.md`, with its level and its priority. The addresses in full:
`design/kit/docs/architecture.md`, "Contributing to the system".

## Stage 12 additions to the system (history)

2026-12-15, Stage 12 (Rollout) closed. What the rollout added to `design/system/`, from `docs/decisions.md`
("Stage 12 - Rollout") and `design/kit/docs/rollout.md` (section 5, the additions log):
`design/system/fonts.css` with the self-hosted faces in `design/system/fonts/` (Inter, IBM Plex Mono,
OFL licences), imported first by `index.css`, so no page makes a third-party font request (D10);
three components, the section note (atom), the site footer (organism, moved out of `one-off.css`)
and the panel (organism), which brought the register to 54; the trailing link of the field label,
the `i-clock` glyph, a note zone in the state block, the composer row's container query (the
eighteenth), and a registry that now holds 40 product pages, none of them grey.

## Sources

- `design/concept/docs/concept.md` (the Designer's taste and the five attributes A1 to A5, each
  attribute naming the data line it was derived from)
- `design/concept/docs/references.md` (base language and borrowed techniques)
- `DESIGN-artifacts.md` (Stage 06 draft: identity, palette with roles, typography, icon language, UI
  tone, verified contrast; the origin column above carries its signatures forward)
- `design/system/tokens.css` (the two-level token source: every value, role, pair and origin comment)
- `design/kit/docs/tokens-audit.md` (the audit and the named changes of appearance)
- `design/_theme.css`, `design/synthesis.html` and its three states, `design/shared-brief.html` (the
  code this document was formed from)
- `voice/docs/voice.md` (tone and forbidden vocabulary, which constrains state copy)
- `research/docs/personas.md`, `research/docs/benchmark.md` (the anxieties and trust mechanisms the
  attributes trace back to)

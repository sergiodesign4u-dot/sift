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
    backgroundColor: "{colors.evidence}"
    textColor: "{colors.surface}"
    height: "26px"
    rounded: "{rounded.sm}"
---

# Design System: Sift

*Product design language. Rewritten on 2026-12-22 for the redesign (Threads 2, `docs/decisions.md`, "The
redesign"). The values, the pairs and the measured contrast live in `design/system/tokens.css`; where a value named here
differs, `tokens.css` is right. The language of v1.1 (dark, one cyan accent, Inter and IBM Plex Mono) stands in git under that tag.*

*Internal document, English. No em dash anywhere.*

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
  button's ground on light, never a hover. One exception: the current plan on 7.1 (`.acct-plan`).
- **Evidence:** `--text-evidence`, the citation. Two exceptions: the calculator of 0.0 (the two values and
  their sliders, `.mk-dial`) and the icons of the sources (`.iconslot`).
- **Threads 1 to 6:** `--line-thread-*` for lines, `--text-thread-*` for the number of the theme.
- **Signals:** `--text-warning` for low signal, `--text-danger` for a failure that blocks.

### Named Rules

**The Theme Keeps Its Colour Rule.** A theme gets one of six when it appears and carries it to the brief,
whatever its rank. The seventh starts the six again.

**The Never Alone Rule.** The name and the number stand beside every coloured line. Honey is both a
theme colour and the low-signal colour, so low signal is always said in words and drawn dashed.
One exception: in the window 6.3 and in the list 6.0 the bundle is a stamp of the brief, a small picture of the whole. It
stands without a name and a number for each line and is hidden from a screen reader; the brief it stands for carries both.

**The Same Step Rule.** One line is one item up to 60 in the largest bundle; above that every bundle on
the screen takes the same larger step, and the screen says so.

### Two themes

The product ships light. Every role is redefined under `[data-theme="dark"]` in
`design/system/tokens.css`, and no primitive is. The pair is not a mirror: contrast is measured against
the opposite ground. The ratio of each ink and line stands in the comment beside its role in `tokens.css`, the lowest
on the grounds the role stands on.

What is under the floor on purpose: the lines of themes 1, 2 and 3 on light (2.88, 1.93 and 2.87) are a drawing, and the
name and the number beside them carry the meaning; a hairline, `--line-strong` and the edge of a citation are decoration;
a disabled control is dimmed to half and is exempt (WCAG 1.4.3). No separation rests on a shadow.

The exceptions named in "Roles" are the owner's decision of 2026-12-29: the look stays as it is. Anything else that wants the
pink ground or the citation ink is a new decision.

## Typography

**Display:** Funnel Display. **Everything else:** Funnel Sans. Both self-hosted, one variable file each.

**Character:** two cuts of one family, so the page has one voice at two volumes. Headings and the number
of a theme are set in Display, tight. There is no monospace face: numbers that are compared down a
column use tabular figures.

### Hierarchy

- **`--type-3xl`** `clamp(2.375rem, 1.9rem + 2.1vw, 4.5rem)`: 38 to 72px. The first line of 0.0 and of the shared brief.
- **`--type-2xl`** `clamp(2.125rem, 1.8rem + 1.4vw, 3.375rem)`: 34 to 54px. The H1 of a screen, the headings of 0.0, a legal title.
- **`--type-xl`** `clamp(1.75rem, 1.6rem + 0.6vw, 2.25rem)`: 28 to 36px. The title of a state, a dialog or the brief panel, the count of a theme.
- **`--type-lg`** `1.375rem`: 22px. A section, the name of a theme, a source or a brief in a list.
- **`--type-lead`** `clamp(1.125rem, 1.08rem + 0.2vw, 1.25rem)`: 18 to 20px. The lead of 0.0 and of the shared brief.
- **`--type-md`** `1.125rem`: 18px. Reading size: a quote, a claim.
- **`--type-base`** `1.0625rem`: 17px. Body. Legal prose has the same size under its own name, `--type-legal`.
- **`--type-sm`** `1rem`: 16px. Buttons and fields.
- **`--type-xs`** `0.9375rem`: 15px. Secondary line, metadata, a filter chip.
- **`--type-2xs`** `0.90625rem`: 14.5px. Provenance, the badge.
- **`--type-3xs`** `0.875rem`: 14px. The smallest text.

### Named Rules

**The Number Is The Meaning Rule.** The lines are a picture of the number, so the number is always text
beside them, in the ink of the theme.

**The Plain Finding Rule.** A theme statement is an editorial finding in normal case. Never uppercase,
never a chip.

## Layout

**One frame, one width.** A signed-in screen is a full-width bar, the page and a footer (`.app`,
`screen-shell.css`). The ground of each runs to the edges of the window; what stands on it is centred in one
column of `--container-page`, 85rem (1360px). The bar is `--size-bar`, 68px, on the ground of the page with no
line under it. The page is padded 20px at the top and bottom and `--space-9`, 22px, at the sides. The frame is
at least as tall as the window, so the footer stands at the bottom of a sparse screen.

**The public pages take one of three columns** (`public-doc.css`, `marketing-shell.css`): the plain one, 45rem;
the shared brief, 80rem, with the threads down its left edge; 0.0 in bands and 9.x, up to `--container-page`.

**Themes, sources and the brief stand side by side when there is room.** The thread map (`thread-map.css`)
draws lines between columns from 56rem of its own width: 2.0 runs from the sources through the themes to the
brief. Narrower, the columns stack, and the bundle down the edge of each card carries the thickness.

**A list is a stack of cards,** `--space-2`, 6px, apart. The theme card in reading order: the bundle, the
checkbox, the rank with the name, the quote and the provenance, the count. Under a 29rem place the quote stops
at three lines and the name takes the next smaller step.

**Density is reasoned from the desktop, order is mobile-first.** What drops on a phone is decided by asking what
the desktop row can afford to lose.

**Spacing is a scale, in rem:** `--space-1` to `--space-12`, 4 to 32px at the default size, so the air grows
with the reader's font size. What draws an edge stays in px: a line, a radius, the ring, a target.

**Target floor: 44px.** The look may be smaller than what the finger hits: the avatar is 40px and the citation
marker 26px, both hit at 44px through a transparent overlay, and the checkbox of a theme card is 24px with the
same overlay. Below the floor, by name: the 24px checkbox of the column map on 3.2 (in a settings or consent row
the whole row is its label), the citation chip under a claim on 4.0, 28px high, and a link inside running text.

## Adaptive

One layout that breathes, with one viewport point, 37.5rem, where the shell swaps its navigation. A theme and a quote
open as pages at every width. The rules, the thresholds and the width audit: `design/kit/docs/responsive.md`, shown on
`design/kit/responsive.html`.

## Motion

A movement exists for one of three jobs, connection, status or response, on a state that exists, and it obeys less
motion. The durations, the curves, the frame cost and the two exceptions of 0.0 (its entrance, the answers of its FAQ):
`design/kit/docs/motion.md`, shown on `design/kit/motion.html`.

## Elevation & Depth

**Shadows do not carry depth.** A card is white on the lilac page and wears a hairline; in the dark it is
one step lighter than the page. Two shadows exist, each a role with its pair.

### Shadow Vocabulary

- **Sheet** (`--shadow-sheet`: `0 2px 4px`, black at 40 percent in the dark theme, aubergine at 14 percent in
  the light): what lies over a page. The dialog, the toast, the consent strip and the brief tray on a phone.
  A dialog, a toast and the strip also carry the hairline, so no separation rests on the shadow. The stand's
  frame around a screen (`.appframe` in `design/kit/_page.css`) borrows it; that frame is not product.
- **Lift** (`--shadow-lift`, three layers): what stands well above the page. The browser of 0.0 and the card of
  1.x, and nothing in the app.

### Named Rules

**The Tonal Depth Rule.** To raise something, move it one step up the neutral ladder and give it a hairline. Do
not add a shadow. A third shadow is a defect, not a variant.

**The Marked Row Rule.** A row that is chosen or traced takes the ground `--bg-selected` and a stronger edge. It
keeps its size, so nothing moves.

## Shapes

Corners are soft and few: 8px for a mark or a control inside text, 14px for anything a hand acts on and
for a row, 22px for a sheet (the frame, the dialog, the brief). Circles are reserved for the avatar, the
numbered step. A thread is 1.7px with a round cap.

Borders are a single hairline at 1px in `--line-hairline`, and they are the primary structural device in the
system. Where a border would have to carry meaning rather than structure, it steps up in tone
instead of in weight or hue: a completed phase step takes `--line-control`, not a colour.

Icons are Solar at Linear weight, inlined as SVG, on a 1.6 stroke with round caps and joins, drawn in
`currentColor` so they inherit the text tone they sit beside. There is one icon set in the whole
product; mixing sets is a visual desync.

## Components

Values are read from `design/system/components/`; the form of v1.1 stands in git under its tag.

### Threads

- **Bundle** (atom): one theme's items as lines, one line for each item, across a row or down the edge of a card.
  A thin theme is dashed. The name and the number always stand beside it.
- **Claim** (molecule): a sentence of the synthesis with the citation it rests on.
- **Thread map** (organism): lines between columns, from 56rem of its own width; narrower, the columns stack and the
  bundle down the edge of each card carries the thickness.

### Buttons

- **Shape:** 14px radius, 44px minimum height, 16px label in the strong weight.
- **Primary:** filled in the action ink, one per view.
- **Ghost:** the same geometry with a control line and no fill. There is no third emphasis with an outline.
- **Focus:** the global `:focus-visible` ring.

### Chips

- **Style:** card surface, control line, 14px radius, 44px tall, the count beside the label.
- **State:** the chip that is on is filled in the action ink, count included, and says so in `aria-pressed`.
- **Clear:** an underlined text control at the end of the row, only while something is filtered.

### Cards and sheets

- **Corner:** 14px on a row, 22px on a sheet: the frame, the dialog, the brief.
- **Surface:** white on the tinted page; the dark theme keeps the same roles on aubergine.
- **The brief is pink** (`.on-decision`) wherever it stands: the panel of 2.0, the priority of 6.4, the plan that fits on
  0.0. It means "this is the decision". The current plan of 7.1 wears it too, by exception ("Roles").

### Inputs

- **Checkbox:** 24px, 8px radius, hit at 44px. Ticked, it takes the ink of its theme, or the action ink outside a theme.
- **Text field, textarea, select:** one component, Input, with Field label, Form field and Form around it.
- **Radio and toggle:** declared absent. The product has no such control (`design/kit/docs/inventory.md`, "Totals").

### Navigation

- **Desktop:** a 68px bar on the page ground with the mark and the wordmark (`design/system/brand/`), three text tabs and the avatar. The active tab is in the
  accent, in the strong weight, over a 3px line.
- **Narrow (under 37.5rem, 600px):** the tabs move to a bar at the bottom of the screen, 61px high.
- **Public surfaces:** 6.4 carries the wordmark and a read-only line; 0.0 carries Product, Pricing, Log in and Start free.

### The Ranked Theme Row (signature component)

In reading order: the bundle down the edge, a checkbox, the rank and the name of the theme at 22px, a customer quote, the
provenance line, and the count at display size over the word "items", with a dashed "low signal" badge when the evidence is
thin. The whole row opens the theme; the checkbox alone selects it.

Three things about it are load-bearing. The quote is on the row because the trust chain starts before the click. The rank
is written as a number because a ranking claim is only quotable if the position is written down. The strength of a theme is
said three times, by the lines, the number and the word, so it survives grayscale and colour blindness.

### The Scope Line (signature component)

One line under the screen head, its numbers in the primary ink, stating the result count and its denominator. It restates
itself when a filter narrows the list, and it stays in every state that has something to count, because a ranking with
no denominator cannot be checked. Before the first source is connected (2.1, 3.4) there is no scope line: a count of zero of
everything is not a denominator (`ia/docs/pages/synthesis.md`, 2.1). In the error state it states what is still true and links to it.

## Do's and Don'ts

### Do:

- **Do** spend the filled action once in a view.
- **Do** put the name and the number beside every bundle (one exception: "The Never Alone Rule").
- **Do** keep the scope line, with its denominator, in every state once a source is connected.
- **Do** put a representative customer quote on the row.
- **Do** give every state a named next move and a visible exit.
- **Do** hold the 44px target floor, and write down any exception with its reason next to it.
- **Do** measure a new pair of ink and ground in both themes before shipping it.

### Don't:

- **Don't** use a thread colour for anything but its theme: not a button, not a chart, not decoration.
- **Don't** use the pink ground for anything but the decision, the one action in the dark theme and the exception in "Roles".
- **Don't** give two bundles on one screen different steps.
- **Don't** dress a thin theme to look strong.
- **Don't** add a third shadow, a gradient, a stock photograph or an avatar of an invented person.
- **Don't** mix icon sets. Solar Linear, inline SVG, `currentColor`, one stroke weight.
- **Don't** write a value into a class. Every value is a token.

## Tokens: two levels

Tokens live on two levels in `design/system/tokens.css`. The **primitive** level holds raw values
with no meaning: colour, type, geometry and motion. The **semantic** level holds the colour roles,
each one a `var()` onto a primitive, each one redefined under `[data-theme="dark"]`; the product
ships light, so `:root` carries the light theme. Geometry has no semantic level by rule, because there
is nothing for a theme to override in a radius: a component reads radius, space and size straight
from the primitive. A component reads colour ONLY through a semantic role. The list of tokens is not repeated here: each
stands in `tokens.css` with its value, its origin and its contrast, and is shown on `design/kit/color.html`,
`typography.html` and `geometry.html`.

### Declared literals

Font sizes off the scale, on purpose. The list exists so that a check which reads this document does not take
them for drift. A new one is said out loud as "variable, value, why".

| Where | Literal | What it is |
|---|---|---|
| `app-header.css`, `.brand` | 1.625rem | the wordmark |
| `one-off.css`, `.mk-doc h3` | 1.625rem | the title of the example brief on 0.0 |
| `tier-card.css`, `.tier-price` | `clamp(1.625rem, 1.2rem + 1vw, 2.125rem)` | the price of a plan |
| `thread-map.css`, `.threadmap--flow .thread-num` | `clamp(3.5rem, 2.5rem + 6cqi, 5.75rem)` | the count in a map with one number |

### Not product tokens

`--pf-*` (the purple roadmap rail, shared with `research/research.html`) is prototype chrome for the
portfolio site around the product. It lives in `design/_panel.css`, is not part of the product
language, does not enter the component kit, and is excluded from this document on purpose.

## Contributing to the system

New appears in `design/system/` first and on a screen second. The rule, the five ways in and their addresses:
`design/kit/docs/architecture.md`, "Contributing to the system". What the rollout added: `design/kit/docs/rollout.md`,
section 5.

## Sources

- `design/concept/docs/concept.md` (the Designer's taste and the five attributes A1 to A5, each
  attribute naming the data line it was derived from)
- `design/concept/docs/references.md` (base language and borrowed techniques)
- `DESIGN-artifacts.md` (Stage 06 draft: identity, palette with roles, typography, icon language, UI
  tone, verified contrast)
- `design/system/tokens.css` (the two-level token source: every value, role, pair and origin comment)
- `design/kit/docs/tokens-audit.md` (the audit and the named changes of appearance)
- `design/system/components/` and `design/system/one-off.css` (the code the sections on layout and components
  describe)
- `voice/docs/voice.md` (tone and forbidden vocabulary, which constrains state copy)
- `research/docs/personas.md`, `research/docs/benchmark.md` (the anxieties and trust mechanisms the
  attributes trace back to)

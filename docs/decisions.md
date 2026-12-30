# Decisions

What was decided, why, and what was rejected. This file is **never auto-loaded**: it is referenced by
path, read on demand, and it exists so `CLAUDE.md` can stay a short list of rules instead of a stack
of history. One entry per decision, newest at the bottom of its section.

No em dash in output files.

---

## Founder decisions (research phase, June 2026)

Full rationale in `research/docs/strategy.md` Sections 5-6 and `research/docs/research.md` Section 9.

**D1 - MVP focus: Segment A (Overloaded PM) only.**
Segment C (Signal Supplier) is deferred as a PM retention dependency, not as a separate backlog
feature: the signal supplier's closure loop depends on Segment A's transparency design existing first.
Rejected: building for both segments at once, which would have split the transparency work.

**D2 - Confidence display: mandatory in MVP.**
Tied directly to the H1 reformulation: transparency is the condition H1 requires, so shipping the
synthesis without it would test nothing. Day-one scope is deliberately small: item count per theme
(n=X) plus a "low signal" badge. Source diversity, time range, and thresholds are v2.
Rejected: a single confidence score, because a score hides the count it was computed from.

**D3 - First integration set: CSV + Intercom.**
CSV is the zero-friction day-one activation path, Intercom is the named Segment A source. Zendesk
follows on the same abstraction, with no timeline committed. Rejected: starting with Zendesk or Gong,
which are heavier integrations that would delay the first real synthesis.

---

## Structure and process decisions

**Migration to the current pipeline structure (August 2026).**
The project was built on the earlier layout of the course and is being brought onto the current one.
What changed and why:

- **One navigation registry.** Every page used to carry its own inline roadmap sidebar. Activating a
  single stage meant editing 23 files by hand, and the root entry page still drifted (it claimed
  "3 of 12 complete" while five stages were done). Now `/_nav.js` holds the 12 stages and their
  `done` flags, `/_nav.css` holds the look, and each page carries an empty `<aside id="sidebar">`
  plus `NAV_BASE`. Adding a page is one line; flipping a status is one flag.
  Rejected: keeping the inline sidebars and adding a linter, which would have policed the symptom.
- **`research/` collects stages 01, 02 and 02+.** `user-research/` was a separate folder; its files
  are read and edited together with `research.md` (CJM Step 4 edits `personas.md`, Voice Step 2 edits
  `research.md`), so they live together now.
- **`design/` is the roof of the visual half.** `concept/` and `ui-visual/` at the root became
  `design/concept/` and `design/`. The value line runs `_theme.css` to `kit/kit.css` to
  `system/tokens.css` without a folder move later, so stages 07 to 12 add shelves to one package
  instead of relocating it.
- **`index.html` means the product home page, `overview.html` means the hub.** The wireframe hub was
  called `index.html` while the marketing home was `home.html`, so one word had two meanings in
  neighbouring folders and "open index" stopped being an answer.
- **Empty stage folders removed** (`animation/`, `design-system/`, `handoff/`, `responsive/`,
  `tokens-components/`, plus every `.gitkeep`). A folder is created by its own stage together with
  its first file. The route through the project is shown by the registry, not by the file system.
- **`AGENTS.md` added at the root.** Critique now runs on two instruments (Claude and Codex), and
  without this file Codex does not know that the grey wireframes are grey on purpose, so it returns
  noise instead of findings.

**Wireframes reopened, and the fix is upstream (August 2026).**
The grey prototype was structurally thin: the etalon 2.0 Synthesis was a header, three filter chips,
a heading, a list of six rows, and an action bar. The cause is not the wireframe stage. The page
composition in `ia/docs/pages/*.md` had no origin rule: the node template said "content blocks: 1, 2,
3" and never said where the list came from, and a model with no source returns the median of
everything it has seen (hero, filter, cards, pagination). So the missing artifact is the block bank
`ia/docs/blocks.md` (IA Detail layer, Step 4): composition per PAGE TYPE, sourced from competitors
(Playwright, public pages only) and from Refero (craft outside the category), with every block traced
to a job from `jtbd.md`, a barrier from `cjm-as-is.md`, or an SEO requirement, and every block carrying
an MVP or LATER label.
Rejected: thickening the wireframes directly. It is faster, but the composition would again come from
nowhere, and stages 07 and 08 would inherit the same median with a component inventory built on it.

**Platform stance resolved: mobile-first responsive, desktop-reasoned density (August 2026).**
The old `CLAUDE.md` contradicted itself: the overview said "desktop-first (dense data work tool)" and
the IA section said "mobile-first, mobile is the priority". Both claims had been live for months while
39 IA nodes and 39 wireframe pages were built 360-first. The contradiction was the signal that the file
had grown past the point where its own rules could be checked against each other.
Resolved: the responsive stance stays mobile-first and 360px stays a hard acceptance gate, because that
is what is built and rebuilding it would cost the largest stage twice. But block ORDER and DENSITY are
reasoned from the desktop, because the primary persona does this work at a desk in a planning session.
Rejected: flipping to desktop-first, which would have invalidated every existing node; and leaving the
contradiction in place, which is what let a thin composition pass review twice.

**Etalon 2.0 rebuilt on the block bank (August 2026).**
The first block-bank type produced seven blocks the node did not have. Rather than research the other
seven types first, the etalon was rebuilt immediately and accepted in the browser at 1440px and 360px.
Reason: a defect caught on the etalon is fixed once, and a defect carried into the other types is paid
for on every screen. Two real defects were caught this way and would have propagated: two primary
actions on one screen (the head action and the selection bar were both visible), and the confidence
pill with its low-signal badge squeezing the theme label to three lines at 360. The first is now solved
structurally, in CSS and without script: the selection bar appears only when a theme is selected and
the head action disappears while it is up, so the prototype demonstrates both states on a click and can
never show two primaries. The second drops the pill to its own grid row under the body at 360.
Rejected: keeping the permanently visible action bar of the first pass, which is what created the
double-primary in the first place.

**Revoking a share link moves from fast-follow to MVP (August 2026).**
The Detail-layer node marked it `[?] fast-follow`: "a share revoke [?] is a fast-follow". The block
bank overturned it while working Type 6, and the argument is not about features. The shared brief is a
public URL, viewable with no login, carrying customer feedback. A public link over customer data with
no off switch is a compliance hole, not a missing convenience, and it sits badly beside a product whose
PII stance is scrub-by-default from day one. The cost is one control in a dialog that already exists.
Rejected: leaving it in fast-follow, which would have shipped an MVP that can publish customer quotes
and cannot unpublish them.

**Concept (stage 06) parked, not discarded (August 2026).**
The brand plates, the three layout directions, and the first color pass on Synthesis were produced
before the wireframe rebuild was decided. Color copies mirror the grey structure, so they would have
to be rebuilt anyway once the grey screens change. The material moved to `design/` unchanged: values
in `_theme.css` migrate byte for byte and are never re-derived, because a re-derived value looks
identical and quietly breaks the link between the look and the data about people.
Rejected: finishing 06 first, which would have meant building every color screen twice.

**An empty state is a group inside its screen, not a screen of its own (August 2026).**
The block bank's Type 3 row 2 puts connected sources and available sources on one screen. The
consequence for states is larger than it looks: 3.4 and 6.5 stop being separate designs and become
the list screen with an empty first group. The old 3.4 was a corridor, an explanation and a button
that led to a chooser holding the same three options one navigation later. The empty state now IS
the chooser. The rule generalizes: a state keeps the blocks of its screen and fills them with what
that state can honestly say, including zero. What a state may drop is a block that would have to
lie, which is why the filter toolbar is absent from 2.1 and 2.2: its facets carry counts, and the
counts do not exist yet.
Rejected: keeping full-canvas empty screens, which read as calm and cost an activation step.

**A sync error is a row, not a takeover (August 2026).**
3.5 was a full-canvas failure page with the h1 "Intercom sync failed". One of two sources failing is
not the screen failing: the other source is healthy, its items are still counted, and the corpus is
still readable. Blanking the list overstated the failure and hid the half that still worked. 3.5 is
now the sources list with the failed row carrying its own status, its own explanation and the retry,
and the scope line carrying the consequence a PM actually needs, that the corpus has not moved since
the last successful sync. The one primary action sits on the row that failed.
Rejected: the takeover, and also a toast, which would have said less and disappeared.

**The thin-theme warning fires on the ranking, not on the inclusion (August 2026).**
6.2 used to interrupt because a low-signal theme was in the brief. That is not worth an interruption:
Sift's own stance is that thin evidence is labelled and kept, not hidden. What is worth an
interruption is a thin theme ranked ABOVE themes with several times its evidence, because the order
is the recommendation and that is the claim the PM will have to defend in the room. The state now
shows the thin theme at position 2 with its `n` and its badge travelling with the row, and the
notice names the consequence in the shared artifact rather than blocking the action.
Rejected: blocking generation, and silently reordering, both of which take the decision off the
person who has to defend it.

**Two canonical-data contradictions fixed, found by reading screens against each other.**
T5 "Wants Salesforce integration" was "Intercom only" on 2.0 and listed a CSV item on 4.1; six of six
are Intercom, and that single-channel concentration is what makes the theme thin, so the item was
wrong and the card was right. The brief was "Q3 planning ..." in the composer and "Q3 roadmap ..." in
the document it produces; one artifact cannot carry two names along one chain, so all four screens now
carry the recorded title. Neither was found by looking for defects: both surfaced from writing the
denominator down, which is the argument for the scope line in one line.

**The prototype chrome becomes one panel, and the top bar is removed (August 2026).**
Every screen carried a thin top bar (hub button, node name, a row of state chips) above a left rail
that listed the same states under the current node. Two editions of one control: a reviewer had to
learn which one to trust, and the two could disagree the moment one was edited. The chrome is now the
single stage panel the rules already describe, four blocks top to bottom: header with the hub button,
the stage badge and one line naming the current node and state; the tree of cluster to screen to
states; the current node opened while the others stay collapsed; and the links out of the prototype
at the bottom, to the IA node, the block bank, voice, and the roadmap. Below 900px the panel folds
into its own header rather than turning back into a strip.
This also closed a gap between the rules and the build: CLAUDE.md already said "no thin state strip
above the screen", and the prototype had one. Rejected: keeping the bar for the state chips, which
would have kept the duplication for a convenience the tree already provides.

**The 44px target rule was enforced, and its exceptions were named rather than averaged (August 2026).**
Measuring the rendered box found that not one interactive control met the 44px minimum that
`conventions.md` and every IA node claimed: buttons 37, tabs 33, chips 27, the remove control 15. The
rule had been written and never enforced, which is worse than not having it, because the document
asserted an accessibility property the build did not have. Controls, tabs, chips, fields, row actions
and lists of links now meet it. Three things sit below it on purpose and are named on the rule: a
native checkbox at the 24px AA floor, because a 44px checkbox would double the height of every row in
a ranked list; inline links and the citation chip inside running text, which the same reasoning
exempts; and the avatar, which reads at 26px and is hit at 44 through an overlay.
Rejected: quietly lowering the number in the document to match the build, which would have turned a
defect into a standard.

**Critique on two instruments, and the record says which found what (August 2026).**
Round 2 ran Claude in a browser and Codex read-only over the source, sets collected independently.
The split was not ceremony. Two high findings were only visible in the rendered box: a secondary-action
class used without its base, so every ghost button in the prototype was an underlined inline link, and
the target-size failure above. Four were only visible in the source: two composer screens with no `h1`
at all, because the title input looks like a heading; a public brief counting 89 items against the
whole corpus while naming a 30-day window; component CSS pasted into three auth and three legal
screens; and eight interface strings that existed on screens and in no inventory. One finding was
raised by both, from opposite directions, and that is recorded rather than deduped away.
Rejected: a single pass. On this evidence it would have missed half the round either way.

**The free plan is 250 feedback items a month, and the canonical workspace is not on it (August 2026).**
Four values existed in the repo: 250 in `research/docs/strategy.md`, 500 in the pricing block on 0.0,
5,000 on the account screen, against a demo corpus of 3,750. `strategy.md` is the only one that sets a
value with a reason attached, and it is a research-stage source, so it wins: 250 is enough for a first
synthesis to be real, while a mid-market team generates 500 to 2,000 items a month, which is where the
conversion moment comes from. The 500 was a stale v1 number and the 5,000 was invented at the wireframe
stage.

The number turned out to be the smaller half. The canonical Northwind workspace has two sources,
evidence drill-down and a public shared brief, and `strategy.md` puts all three behind the paywall, so
it was never a free workspace. The screen had to invent a limit because it had put the scenario on the
wrong plan, and every screen in the prototype demonstrates paid capability. 7.1 now shows Growth, with
the seat meter as the metered dimension and the free plan stated beside it as the reference a
conversion surface needs.
Rejected: raising the limit to 5,000 so the demo corpus would fit. That would have bent the business
model to make one screen consistent, which is the wrong direction for a source to travel.

**3.1 Connect chooser is folded into 3.0 (August 2026).**
The block bank had already named the two options and the stronger read: keep the chooser as a safe
extra tap, or fold it and let each available source card lead straight to its own connect flow, which
takes a screen out of the activation path. It left the choice with the owner, because deleting an IA
node is not a wireframe decision. Folded. The chooser rendered the same three options that 3.0 already
renders since Type 3 block 2 put connected and available sources on one screen, so keeping it meant two
editions of one control, the same defect just removed from the prototype chrome. 3.0 takes ownership of
the source-type enum, 2.1 routes to 3.0 instead, the breadcrumbs on 3.2 and 3.3 lose their middle
crumb, and "Back to chooser" becomes "Back to sources". The node count goes from 39 to 38.
Rejected: keeping it as the enum's home. An enum needs an owner, not a screen; the owner moved and the
screen did not need to survive for it.

**Layout Direction 3 keeps its ledger and defers its split pane (August 2026).**
Concept Step 5 chose Direction 3, "Split evidence": a ranked ledger on the left and a standing
evidence pane on the right, so the drill happens without leaving the view. The choice was made when
the theme card carried no quote, and the split was how A2, evidence on the surface, was going to be
honoured. The block bank then delivered A2 inside one column: a representative verbatim on every
card plus the scope line stating the denominator. The premise moved, so the decision was re-read
rather than executed on autopilot.
The ledger is kept and is what the etalon is. The right-hand pane is deferred to LATER, for two
reasons that are not about taste: it is a structural change to node 2.0, and structure belongs to
IA and the wireframes rather than to a colour copy, which owns the visual layer only; and it has to
fold back into one column at 360, which is where the etalon does most of its arguing.
Rejected: building the split in the colour copy anyway, which would have made `design/` and
`wireframes/` disagree about what screen 2.0 is and cost the grey contract its reversibility.

**The shared brief counts against the corpus, not against a 30-day window (August 2026).**
Fixing the earlier 3,750-against-2,904 contradiction on 6.4 by moving the lede to 2,904 made the
lede disagree with the sources block on the same page. The right denominator is the corpus: the
theme counts are corpus-wide (4.0 says theme 1 was first seen 5 weeks ago, outside any 30-day
window), so the brief now says 89 of 3,750 and its metadata names what it actually covers.
Left open and written where it was found: 2.0 says its themes are counted "from 2,904 of 3,750
items in the last 30 days" while 4.0 counts a theme over the whole corpus. Whether the date filter
narrows the ranking or only the list is an IA question, and it is recorded on the screen rather
than settled by a colour copy.

**Concept audit, and the one finding kept rather than fixed (August 2026).**
Step 8 ran `/impeccable audit` plus a browser pass that measured contrast, target size, focus,
landmarks and overflow on every colour page at 1440 and 360. Two P1s, both design-system drift
between the grey contract and the colour copy rather than fresh mistakes: not one control in the
colour layer met the 44px floor the grey wireframes had just been fixed to meet, and the colour
layer had no designed focus state at all, only the browser's default ring, which on a dark surface
is barely a ring. Both fixed, with the same three named exceptions the grey contract carries.

The finding kept is the font. The detector flags Inter as an overused face, and it is right about
the pattern: every wave of generated interface converges on it, which is exactly the model reflex
this stage exists to catch. It is kept anyway, and the argument is written down rather than
assumed. Inter is signed to A5 and to the named taste (Vercel, Linear), it is self-hostable on
GitHub Pages, and the pairing carries its contrast on the mono half, where the counts and citations
live and where the trust surface actually is. Recorded as a challenge answered, not a warning
waved away, and it is revisited when fonts become tokens at Stage 07.
Rejected: swapping the face to score better against a detector. A face chosen to avoid a warning is
as unowned as a face chosen by reflex.

**Stage 07 Step 1: the product DESIGN.md is formed from code, and four divergences are settled
out loud (August 2026).**
`/impeccable document` read `design/_theme.css`, the four colour pages of the etalon and the
contrast screen, plus the Stage 06 draft `DESIGN-artifacts.md`, and produced the root `DESIGN.md`
with a sidecar at `.impeccable/design.json`. Brand decisions were expanded with code values, never
rewritten. The North Star was joined from two commitments that already existed rather than invented:
the plate name "Command center" plus the product's own claim from `CLAUDE.md`, giving "The Command
Center That Shows Its Work". The impeccable reference asks the user for metaphor, colour character
and elevation philosophy at this point; those questions were not asked, because every answer was
already written in `concept.md` and `DESIGN-artifacts.md`, and the stage forbids rewriting brand.

Four divergences between the mockups and the documents were shown as a table before anything was
edited, because once `concept.md` is aligned to the mockup nobody can see the disagreement again.
All four resolved in favour of the code, and in every case the source line turned out to support the
code rather than the document:

- **A4 promised a volume bar on every ranked row; the mockups have none.** The source line asks for
  "visible sample size and evidence count per theme" and its own example is textual
  (`personas.md:256`). The bar was an invention of the Stage 06 visual-translation step. Dropped
  rather than built: rank and `n=X` already encode volume twice, and a third encoding of one
  quantity is decoration, which A1 forbids. `--bar-track` and `--bar-fill` removed from
  `_theme.css` before the migration, so no dead token travels into the kit.
- **A2 promised a side panel opening onto the source.** The Layout section had already recorded the
  deferral in August; the attribute line had not caught up. The data asks for the presence of a
  drill, not a panel (`personas.md:103`, `:257`), and the representative quote on the row now
  delivers evidence before the click in one column.
- **The brand said "error is Red"; the error screen is drawn entirely in neutrals.** The draft rule
  is narrowed rather than the screen repainted: Red means a failure that blocks or destroys, not a
  recoverable run failure where the previous result survives. The screen's own copy says the sources
  are still connected and nothing was lost, so red would overstate the failure, and overstating is
  the same defect as understating. `DESIGN-artifacts.md` is left untouched as the first source.
- **Font weight 600 was in use at three product sites against a brand declaring 400 / 500 / 590.**
  Folded to 590. Invisible at 11px, so 600 bought nothing but a fourth weight, and 590 is a number
  somebody chose while 600 is the number a reflex reaches for.

Rejected: aligning `concept.md` to the mockups silently, which is what makes this class of drift
permanent. Rejected: keeping the two bar tokens through the byte-for-byte migration and cleaning
them up later, which would have put dead values in front of the Stage 08 token audit.

**Our variable names deviate from the course convention, deliberately (August 2026).**
The course base names the Stage 06 convention as `--color-*` / `--radius-*` / `--space-*` /
`--font-*` / `--size-*`. Ours are `--canvas`, `--surface`, `--cyan`, `--r`, `--font-ui`. Kept.
They name the role rather than the value, every one of them is signed in the palette table of
`DESIGN-artifacts.md`, and the same course text forbids renaming what migrates, because Stage 08
audits these exact names and a rename breaks the origin comment that justifies the role. Renaming
would cut the line `plate B pixel` to `DESIGN-artifacts.md` to `kit.css` that the whole stage exists
to protect. Origin comments were moved beside each variable in `_theme.css` before the migration,
which is what the course actually requires and what Stage 06 had left in prose instead.
Rejected: renaming at the migration to match the course letter, at the cost of the course's own
stronger rule.

## The kit grew out of the colour layer, it was not written from the language again (August 2026)

Stage 07 Step 3. `design/_theme.css` became `design/kit/kit.css` by `git mv`, with the `:root`
block moved byte for byte, no variable renamed and every origin comment left beside its value.
The file no longer exists on disk under its old name, which is the check that the move was a
move: a copy would have left two sources for the same values, and the second one would have
started drifting the first time somebody edited "the theme".

Rejected: deriving the kit's values from the two painted screens, which is what a component
extractor does by default. The values were already written down explicitly at Stage 06 from the
approved brand plate, and re-reading them off rendered pixels risks a drift on every pass while
buying nothing. It would also cut the line `plate B pixel` to `DESIGN-artifacts.md` to
`kit.css` to `tokens.css`, and that line is what separates a system derived from data about
people from a tidy stylesheet.

**The extract ran only after the source was checked, and the source was clean.** All 38 grey
screens: zero `INLINE:` markers left over from the Stage 04 consolidation, zero `style="..."`
attributes anywhere, zero colour literals inside the four screen-local `<style>` blocks (all
colour goes through `--w-*`), and zero selectors declared in two files at once. Had any of that
been open, the extract would have built the kit out of the drift and the damage would have
surfaced two stages later as a token audit full of near-duplicates.

**Nine values entered `:root` and every one of them is marked PENDING rather than merged.** Six
already existed in the file as literals written inside a class at Stage 06: one hairline was
`#333c44` in one rule and `#3a444c` in four others, `--gunmetal` was referenced by the checkbox
and never declared anywhere, and the cyan and amber wash and edge pairs sat inline on the
citation and the low-signal badge. Two are new, `--red-wash` and `--red-edge`, built exactly
like the amber pair: `--red` was declared at Stage 06 and used by no rule at all, while the
product has failures that block and destroy and they need a surface. One, `--r-lg`, is the frame
radius, so a dialog can be the same material as the frame it floats over.

Rejected: adding them quietly because each is defensible on its own. The rule that a new value
is named out loud is the only thing standing between a kit and a palette of forty greys, and
"it was already in the file as a literal" is a reason to declare it, not a reason to skip the
declaration.

**Geometry stays as literals inside classes, and that is a decision.** Font sizes, paddings and
the type scale are not tokenized here. Naming them is the primitive and semantic token split,
which is Stage 08, and roles named before the components have stood on real screens are half
wrong. Recorded rather than left implicit.

**The Button family closed from four undeclared overrides to six declared forms.** Three
emphases by two sizes, plus an icon-only content variant. Width left the size axis entirely and
became the layout utility `.u-full`, because `100%` against `auto` is a layout decision and not
a property of the control. "Clear filters" folded into the Inline text link rather than becoming
a fourth button emphasis: it is a text action with a control's target, and the inline link is
the atom the product's 88 unclassed links needed anyway.

**One defect was caught in the browser and not in the file.** The account shell's row layout was
first written as a container query, copying the grey contract, where the canvas declares
`container-type`. Nothing in the colour layer declares a container, so the rule would never have
fired and four account screens would have shipped as a single column at every width. The colour
layer states its widths as media queries throughout, and this one now does too.

## This product carries no photography, and the set is empty on purpose (August 2026)

Stage 07 Step 4. The composition of the image set is read from the Photo column of
`design/kit/docs/inventory.md`, and that column says No on all fifty rows. Behind it is a mechanical
read: the entire grey product, 38 files, holds not one `img`, `figure`, `picture` or background
image. `concept.md:150` already stated the rule and its reason, and the reason is specific to
what Sift is: no avatars of invented people, because feedback authors are PII-scrubbed, so a
face would be a lie. A product whose promise is that every claim traces to a real customer
cannot decorate itself with fake ones.

Photography was allowed in exactly one place, the marketing hero on 0.0 (`concept.md:151`), and
the wireframe of 0.0 has no image block. Adding one in a colour copy is a structural change, and
structure belongs to the frozen `wireframes/`.

Two options were put up and the second was taken: (a) go upstream, add a hero image block to IA
node 0.0 and to `wireframes/index.html`, then generate a frame; (b) record that this product
carries no photography, and hold the prompt ready. **(b), because it is the reversible one:** it
costs one markdown file to undo, while (a) costs an edit to a frozen folder and a block that no
job, barrier or SEO requirement has asked for. `design/visuals/README.md` holds the decision and
the one prompt, pinned to the palette of `DESIGN.md` (blacks at `--canvas` so a frame sits down
into the interface, one cyan highlight under two percent of the frame), so that if 0.0 ever
gains the block the image arrives in the right colorimetry instead of being improvised.

Magnific was checked and is available (Premium+, credits in the account), and it was not run,
because there is nothing to fill. The one stock Unsplash link on the concept stand stays where
it is: it sits on a stand that is arguing about imagery, not inside the product.

Rejected: generating a hero anyway, on the theory that a marketing page needs a picture. An
asset with nowhere to go is a file that will be dropped into the first slot somebody invents for
it, which is how a rule about imagery quietly becomes a habit of decorating.

## The kit was proved on the seed screens before anything new was built (August 2026)

Stage 07 Step 5, first move. The two Stage 06 screens and their states were re-pointed from
`_theme.css` to `kit/kit.css` and their folded classes replaced (`clear` to `link--action`,
`loadmore` to a bare button inside `list-foot`). The values are the same bytes, so the only
possible source of a visual difference is the class replacement, which is exactly what the
comparison is for.

**Result: four of the five screens are pixel identical, zero differences, at 360 and at 1440,
measured on the product frame with motion frozen.** The etalon differs by exactly one pixel of
total height, at the load-more row and nowhere else: everything below it realigns with zero
differences at 1440 and 73 antialiasing pixels at 360, where the label now centres in a 45px box
instead of a 44px one. The pixel is real and it is the intended consequence of the fold: the
control is 44px, which is the target floor, and the divider now belongs to the list rather than
being drawn inside the button. Named rather than absorbed.

The comparison paid for itself twice, and both defects were invisible in the file:

- **The Field label atom, named `.label`, collided with the colour-proof bar's `.label`** and
  added 6px to all five screens. Renamed `.field-label`. The general lesson is recorded in the
  kit: a flat kit shares one stylesheet with the chrome around it, so an atom name has to be
  specific enough to survive that, and Stage 08 would have inherited the collision.
- **`.list-foot` was a block holding an inline-flex button,** so the line box added a pixel under
  the list. It is a flex container now.

Rejected: comparing the full page rather than the product frame. The page carries the roadmap
sidebar, which legitimately changed when the kit stand was registered, and the fixed portfolio
bar, whose backdrop blur repaints differently at a one pixel scroll offset. Both would have
shown up as "the kit changed the screen" when neither is the kit.

## The colour stage got its own two-part navigation, and its screens stopped being exhibits (August 2026)

Stage 07 Step 5. The same shape the wireframe stage has, for the same reason, and in its own
namespace: `design/_nav.js` declares `window.DESIGN_NAV` and renders a design-only panel into
each screen, `design/overview.html` is the hub and is the one page of the stage that carries the
roadmap sidebar from the root `/_nav.js`. The namespaces have to be separate because the hub
loads both registries at once, and a second `window.NAV` would silently overwrite the roadmap.
The panel's chrome lives in `design/_panel.css` rather than in `kit.css`, so that Stage 08, which
audits `kit.css` line by line, never has to decide whether a panel rule is a product token in
disguise.

**The two seed screens stopped being framed exhibits.** They arrived from Stage 06 inside a
`.page` with a `.appframe`, a portfolio top bar, the roadmap sidebar and a proof bar of state
links, which is what a screen looks like when it is standing on a stand. A Stage 07 screen is a
copy of a wireframe, and a wireframe is a real screen that fills its canvas. So `.app` entered
the kit as the screen shell, `.appframe` was kept and labelled as the stand edition of the same
organism, and the four blocks of chrome around the seeds were replaced by the one panel. The
proof bar went with them: it carried the same states as the panel's tree, and two editions of one
navigation is the defect the wireframe stage already fixed once.

Rejected: keeping the frame on the seeds and dropping it on new screens. Two kinds of screen in
one folder is how a reviewer learns to distrust the folder.

**The registry gained a `wip` flag.** With the hub registered, both of the stage's pages exist and
the roadmap would have called UI + Visual done, two steps before the stage closes, moving the
"Next" badge onto Tokens. `wip: true` holds the stage at partial while its pages are real and
clickable. Status still lives in exactly two places, the README table and the `done` flags; this
is the flag that lets the second one tell the truth mid-stage.

**Screens still in grey are in the panel and on the map, and they link to their grey originals.**
Hiding them would make a map of what is finished, which is not a map. The coverage map counts
both halves out loud, and the panel dims a grey entry rather than disabling it.

**The first sample screen, 3.0 Sources with its two states, needed two components the inventory
did not have, and both went into the kit before they went onto the screen.** `.group-t`, the
heading that names a group inside a list, which the Step 2 census had counted inside its screens
without giving it a row, and `.app` above. That order is the whole point of the kit: something
missing goes in first and is used second, or the screen quietly becomes the source of truth.

**One judgement call on the failed source row.** The icon slot keeps the channel's own icon and
does not switch to an alert mark. The row already says it three times, in the dashed amber tag,
in the alert line under the name and in the warning band above the list; a fourth signal would
cost the reader the one thing the slot is for, which is knowing at a glance which source this is.

## The critique ran on three instruments, and the two that measure found what reading cannot (August 2026)

Stage 07 Step 6. A browser walking every screen at a measured 360 and at 1440, a scripted audit
of contrast and target size over all 23 pages, and Codex reading the source read-only. Nine
findings fixed, one withdrawn on verification.

The split of labour turned out to be exact, and it is the argument for keeping both instruments:
**every defect the browser found was invisible in the file, and every defect Codex found was
invisible on the screen.** An `svg` with no width is 300x150 by specification, and the drag handle
that took 300px of a 316px row looks like a perfectly ordinary line of markup. A class named
`.lbl` that the kit never declared renders exactly like the text around it. Neither instrument
would have found the other's list.

Fixed from the browser and the script: the 300px icon; the `.label` collision that added 6px to
five screens; the line box under `.list-foot`; three controls under the 44px floor (a breadcrumb
link at 15px, a mapping select at 40px, a heading link at 17px). Contrast came back clean once
the audit composited alpha properly, which is worth stating because the first pass reported five
false failures by treating a 10 percent wash as an opaque fill.

Fixed from Codex: `.lbl`, used by four seed screens and declared nowhere in the kit, which is the
"assembled past the kit" class exactly; two contextual overrides of the input, promoted to the
declared variants `.input--mono` and `.input--dense`; the portfolio bar and the Stage 06 proof
bar, which were chrome declared inside the product kit and which no page rendered any more once
the screens moved onto the stage panel; one duplicated selector and one leftover class from the
etalon that preceded the wireframe rebuild.

**Withdrawn on verification:** six product classes reported as unused, `auth-value` and the five
`legal-*`. They are the auth and the legal screens, which are in the inventory and not in the
sample. The kit is built for the whole product by this stage's own rule, so a class that is
ahead of its screen is the intended state. Recorded in `design/kit/docs/inventory.md` with the reason,
so the finding does not come back next time somebody greps for dead CSS.

Rejected: fixing the contextual overrides by leaving them and adding a comment. A comment does
not stop the next one, and six overrides one pixel apart is how a kit ends up with two buttons
and six sizes. Promoting them to variants puts them in the inventory, where Stage 08 counts them.

## The showcase is read by purpose, the code is loaded by level (November 2026)

Stage 08 Step 5, between the atom round and the molecule round. The owner (2026-11-20): the AMA
Energy lab and the Global Design System file are what a design system should look like on a
project, adapt this one to that form and carry on.

**What was taken from them, and what was not.** Taken: the structure. A stand with its own panel
(the way out first, a title with a count, a filter), components grouped by CATEGORY rather than by
level, an "All components" table, and a component page read as a card: crumbs, a head with chips
(file, usage, status), three tabs. Overview is for the person placing the component (a live
specimen, the variant by state matrix, other forms, properties, when and when not, do and do not,
where it stands); Technical for the person changing it (anatomy, axes with counts, tokens,
snapshots, markup); History for every change with the record it came from. Not taken: their look.
The stand stays on Sift's own tokens, Inter and the dark ground; AMA's condensed red headings are
AMA's brand, and a showcase of this system painted in another product's language would show the
wrong system.

**The level did not stop mattering, it moved.** `index.css` still imports atoms, then molecules,
then organisms, and the rule against ordering the CODE by purpose stands for the reason it was
written (`dialog.css` above `field.css` in the cascade). The stand groups by purpose because a
person looking for "the thing that filters a list" does not know it is a molecule. The level is a
chip on every page and a column in the table. `docs/architecture.md` was rewritten from "grouping
by purpose is forbidden" to the two orders, and its page with it.

**The state matrix is derived, not drawn.** `design/kit/_states.js` copies every `:hover`,
`:active` and `:focus-visible` rule of `design/system/` onto an attribute that exists only inside
an inert matrix (`.btn:hover` to `.btn[data-kit-st~="hover"]`): same declarations, same
specificity. It is the Global Design System's `capture --matrix` and the AMA lab's
`lab-states.tsx`, moved to a static page. The stage rule against faking a state with a class the
product does not wear is about painting by hand; this paints nothing. Checked the day it was
written: on the Button page the forced hover and focus of fill and outline matched a real pointer
and a real Tab key in background, border, colour, outline and opacity, in both themes, with zero
differences. The snapshots stay on the Technical tab as the measured counterpart.

**Corrected on 2026-11-21, when the other 16 atom pages were laid on it.** The first version
appended the twins in one style block at the end of the document, and the sweep over all pages
caught what that costs: a twin then outranks every later rule of equal weight, so the forced
hover of a checked checkbox showed the hover border although `.check:checked`, which follows
`.check:hover`, wins on a real pointer. The twins are now inserted directly after their original,
in the same sheet or `@media` block, so they keep its place in the cascade as well as its
specificity. And "Pressed" in the matrix is `hover active`, not `active` alone: a real press is
always a hover too, and the filled button's pressed border is its hover border. After both
fixes, 45 forced cells on 8 pages were compared with a real pointer and a real Tab key in both
themes, 90 comparisons over background, border, colour, outline, shadow, decoration and opacity:
zero differences. The comparison script disables transitions and smooth scrolling first; without
that it measures the animation, not the state.

**One stand value changed:** `--kit-accent` in the light theme, `#7C6AF7` to `#6250E6`, because the
first gave 3.99:1 on the light page under the small mono headings and crumbs it inks (5.51 now).
Stand chrome only; no product token moved.

**One gap found and left for Step 6:** the base rule of the icon glyph, `.ic` (stroke, fill, line
caps), still lives only in `kit/kit.css`. The system has no file for it, so the stand pages draw
their glyphs with an inline style exactly as the Stage 08 pages did before. It belongs to list 1
of the reconciliation (product to system).

Rejected: separate files per tab (`button-tech.html`, `button-history.html`), as the AMA lab does
with its routes. Fifty-one components would make a hundred and fifty-three files for one
component's worth of content; one page with three panels and an address that keeps the tab
(`#tech`, `#history`) does the same work. Rejected: re-laying all seventeen atom pages in the same
step as the template. The template is shown and accepted first, and only then copied sixteen times.

## The molecules entered the system (2026-11-21)

Stage 08 Step 5, round 2, after the owner accepted the atom level. Twenty molecules from the
Level 2 table of `design/kit/docs/inventory.md`, each closed in one pass: `components/<name>.css`
in the molecules group of `index.css`, its page in the card format, its catalog entry in
`design/kit/_nav.js` and its row in the register. Five agents wrote the files in parallel from one
brief with one colour mapping, so twenty files could not invent twenty readings of `--line-2`.

**The rules came out of `kit.css`, not out of the language again.** Every literal with an exact
primitive took it; every literal without one (12px, 15px, 1.55, 78ch) stayed byte for byte,
because values migrate and are never rounded to the nearest step. Measured: the twenty files
loaded over `kit.css` on all 22 colour screens at 1440 and 360 change no property of any molecule
element, except the four listed below. Every forced cell of the molecule matrices (46 cells, 216
element comparisons, both themes) matches a real pointer and a real Tab key.

**Two component tokens, the first in the system, both PENDING the owner.** `--step-current-line`
(the ring of the current phase, drawn in `--porcelain`, which no line role carries) and
`--tier-mark` (the square bullet of a tier feature, drawn in `--line-2`, which became a line role a
fill may not borrow). Both keep the exact dark value and get a light pair.

**Four visible differences, each waiting for a decision:**
- `.notice--warn` and `.rowalert` draw their left rule in solid `--amber`. The system has no role
  for that: `--line-warning` is the 32 percent edge, and the Step 3 decision that gave the error
  band `--red-edge` assumed the warning band already used the amber edge. It did not. Mapped to
  `--line-warning` for now, marked PENDING in both files.
- `.step.is-done .step-n` and `.mk-step-n` draw their circle in `--line-2`, mapped to
  `--line-control`, which the Step 4 review moved from #3A444C to #647280. The circles brighten
  with it.

**Left out on purpose:** the rules that tie a molecule to the screen shell (`.app:has(.check:checked)
.selbar`, `.app > .notice` and their `.appframe` twins) go with the shell in round 3. `.list`,
`.summary`, `.titlerow` and `.block` belong to no molecule of the inventory, and `.provlist` has no
colour form yet: all five go to Step 6, list 1.

**Found while measuring, and older than this round:** the same comparison over the atoms shows
differences the atom round of 2026-08-19 never named: `body` line-height 1.5 became 1.6 in
`base.css`, the filled and bare buttons gained a 1px border, every button's gap went from 7px to
6px, the bare button's weight went from 400 to 500 and its padding from 13px to 12px, and four
type sizes moved to the nearest step (rank, field label and the action link 12 to 12.5, chip count
11.5 to 11), the action link gained 4px of side padding, the section group heading's top margin
went from 24px to 26px, and the group heading lost its 360 rule (`padding: 14px 16px 6px` in
`kit.css`, absent from `group-heading.css`). Step 8 will fail on every one of them unless each is named or reverted. Recorded
here, not fixed: it is a decision about accepted work.

## The organisms entered the system (2026-11-21)

Stage 08 Step 5, round 3, on the owner's "делаем дальше" after the molecules were committed. Twelve
organisms from the Level 3 table of the inventory, by the same brief and the same colour mapping as
the molecules, each with its css in the organisms group of `index.css` (the ones that contain no
other organism first, the screen shell last), its page, its catalog entry and its register row.
49 of 51 components are in the system now; the provenance list waits for Step 6.

**The screen shell owns every rule that ties a molecule to the frame.** The selection trigger
(`.app:has(.check:checked)` shows `.selbar` and hides `.head-action`), the notice gutter and the
centring of a lone state or dialog were left out of the molecules on purpose and now live in
`screen-shell.css`, with their `.appframe` twins for stands. Measured on the stand: ticking a theme
in the live frame shows the selection bar and hides "Build brief" at 1440 and at 360.

**Measured the same way as the molecules:** the twelve files over `kit.css` on all 22 colour
screens at 1440 and 360 change no property of any organism element. The only differences are on
0.0, where loading the system after `kit.css` lets `.appfoot` override the one-off `.mk-footer`:
an artefact of the comparison order, and a reminder that the one-offs need a home after the
organisms at Step 6. Every forced matrix cell (24 cells, both themes) matches a real pointer and
Tab key; all twelve pages pass at 360 and 1440 in both themes with no horizontal scroll, no console
error and no text under AA.

**Two more colours PENDING the owner:** `--text-accent`, the accent as ink for the brand mark and
the current bottom tab (two uses, so a role if accepted, kept apart from `--text-evidence`, which A2
reserves for the citation); and the account nav's hover and current ground, which goes darker than
its own surface, so no state token carries it (`--bg-page` for now).

**`.pubfoot` was placed by the lead.** Two agents read it as each other's; it stands only under the
shared brief, so it is in `public-doc.css`.

**For Step 6, found by this round:** the inventory says the header and the bottom tabs switch at
600px, `kit.css` switches at 820; the selection trigger reads any checked box on the screen, not only
a theme (harmless today, a trap for a future screen with a settings box and a head action); the 2.0
screens label their navs "Primary" where the other screens say "Sections"; 3.6 draws its confirm
inline, not as a dialog; no colour screen uses `.form`; the account nav "below 600px" is 820 in the
rule; `.acct-id-avatar` repeats the avatar at 40px.

## Step 6: the system reconciled with the product (2026-11-21)

Stage 08 Step 6. The second measurement rendered all 22 colour screens at 360 and 1440 twice: once
as shipped on `kit.css`, once with `kit.css` replaced by `design/system/index.css`. That second
render IS Step 8 seen in advance. The owner saw the three lists on a report page before any change
and answered "как ти рекомендуешь, делай все что нужно": every recommendation was taken, and the
decisions left open since the molecule round were closed with it.

**What the measurement found.** With `kit.css` gone the product lost:
- every icon: the system sized `.ic` and never drew it, so 40 of 40 measured icons rendered as
  filled black shapes;
- the list reset;
- 31 one-off classes, together with `.summary`, `.titlerow` and `.block`;
- `.src-map`, which was declared nowhere at all.

On the screens it found no `style=`, no `<style>` and no old names, and one local name for a
component's own zones (`.acct-card-t/-d`). It also found the August atom drift, still unnamed.

**What was done.**
- **`.ic` and `.list` went to `base.css`.** The 136 inline stroke styles on the kit pages were
  removed with them, because the base rule now draws every icon.
- **`one-off.css`** holds the blocks that stand on one screen. It is imported in its own group
  after the organisms, so a one-off wins the tie with the component it rides on without a raised
  specificity. **Rejected:** a stylesheet per screen, which breaks "one stylesheet per screen", and
  promoting the blocks to components, which the inventory's threshold forbids.
- **The provenance list** was built as the 50th component (`provlist.css` and its page). Its
  anatomy comes from `wireframes/_wf.css:310-313` and its colour from the role mapping. No colour
  screen wears it yet.
- **`.cardrow-t` and `.cardrow-d`** are the list row link's two zones; 7.0 is renamed.
- **`.appframe` moved to `design/kit/_page.css`**, because a stand style in a component file is a
  defect. **The `--pf-*` chrome values moved to `design/_panel.css`**, as Step 2 decided.
- **The August atom drift was reverted byte for byte**, not named. None of it was ever decided, and
  "a value changes only by a decision stated out loud" leaves no other reading. The full list is in
  `tokens-audit.md`.
- **The bands are solid again.**
  - New role `--line-warning-strong`, read by the warning band and the failed source row.
  - `--line-danger` back to solid red. The Step 3 row that softened it rested on the belief that
    the warning band was already soft; it was not, so the row is withdrawn.
  - **Rejected:** keeping both bands soft, which would repaint a band the product draws.
- **New decorative role `--line-strong`** (`--grey-700`) for the two rules in one-offs that
  `kit.css` drew in `--line-2`. Mapping them to `--line-control` would have brightened two rules
  that identify nothing.
- **Accepted:**
  - `--text-accent`, as a role;
  - the component tokens `--step-current-line` and `--tier-mark`;
  - the account nav's darker hover on `--bg-page`;
  - the brighter step circles. Those circles are exactly the Step 4 `--line-control` change.
- **Fixed AA failures:**
  - the citation chip hover, which was ink on the 30 percent edge at 1.82:1; it now sits on the
    action ground;
  - the `--bg-action` swatch on `color.html`.
- **Named in `tokens-audit.md`**, because each one follows a decision already taken:
  - the corrected "was" of the Step 4 boundary for the outlined button and the chip, which were
    hairline and not `#3A444C`;
  - the chip's on border moving one step up to `--line-hover`;
  - the full control font inheritance.
- **A defect found while verifying:** on 4.0, 4.1, 6.1 and 6.2 the evidence chips sat in the
  filter's full row, which hides at 820 and below with no compact twin, so at 360 they vanished.
  The row form `.toolbar-row` keeps them at every width, as the grey draws them.
- **The duplicate `.acct-id-avatar`** in `account-shell.css` was removed; the atom owns it.
- **The inventory was corrected:**
  - the selection bar counts were swapped;
  - there are four tiers, not three;
  - there are 50 components, not 51. Step 5 folded three atoms into two and the register added
    Group heading and Screen shell.

**Withdrawn on verification:** deleting `.link--muted`. The Step 6 report proposed it from a class
grep that found nothing. But the form is counted in the inventory's 88 unclassed links: 26 in the
footers and the legal columns are muted. So it waits for the rollout, like the auth card and the
legal document.

**Deferred, with the stage that closes each:** `design/kit/docs/backlog.md`.

**Measured after the change.** With `kit.css` replaced, the differences against the shipped product
are only the named ones. The numbers are in `census.md`, "Measurement after the system (Step 6)".

**Critique on two instruments, collected independently.** Nine mechanical classes were checked by
Claude's script and by Codex (read-only):
- a colour literal in a component;
- a primitive read directly;
- an `@import` missing or out of its level;
- a page or catalog entry missing;
- a role with no light pair;
- an undeclared variable;
- a base rule declared in two files;
- a "Reads:" header out of step with the file;
- an em dash.

| Finding | Who found it | State |
|---|---|---|
| `.acct-id-avatar` declared in both `avatar.css` and `account-shell.css` | Claude, while verifying the backlog, before Codex ran | fixed: the atom owns it |
| "Reads:" headers of `account-shell.css` (`--bg-raised`, left over from the duplicate), `cardrow.css` (the two new zones) and `screen-head.css` (`--text-primary`, unused) | Codex | fixed |
| The other seven classes | both | none found |

## Step 7: the theme pair stress-tested (2026-11-24)

Stage 08 Step 7. In this project the shipped theme is dark (`:root`) and the pair is light
(`[data-theme="light"]`), so the stress test runs on the light pair; the mechanism is the one the
step names. The pair itself was written at Step 3 and every state token was born paired at Step 5;
this step creates no pairs and looks at NEIGHBOURHOOD, which no single component can show.

**The walk.** One script (Claude's instrument) rendered every page in both themes at 1440 and 360
and measured, per element and per theme: text against its composited ground, every own fill
against the ground below it, every border against that ground, and every control edge. Corpus:
57 stand pages, the two frozen stands (`kit.html`, `shell.html`) and all 22 colour screens, the
last three groups with `kit.css` replaced by `design/system/index.css`, so the product was tested
on the system it moves to at Step 8. First pass on the screens switched the theme after load and
caught the app-bar tabs mid-transition (0.15s); withdrawn on verification, and the screens were
re-walked with the theme set and transitions settled.

**What it found.**
- **No pair value had to move.** No text under its floor in either theme on the system. No two
  surfaces that part in one theme and merge in the other. No element count difference between the
  themes, no horizontal scroll, no console error.
- **The light ladder is half as steep.** Page to surface 1.06 against 1.11, surface to raised 1.07
  against 1.13. Every surface on a step also carries the hairline (1.28 against 1.39), so nothing
  merges. Three tone-only marks are the weakest places in light: the current app-bar tab (1.07,
  also carried by its ink), the skeleton (1.06, a wait, not a control) and the avatar.
- **The avatar's edge is under 3:1 in BOTH themes**, 1.26 dark and 1.20 light in the app bar. It
  is a control (the only way to Account) identified by a disc and a hairline. The value is not
  wrong for the pair; the role is wrong for a control, the same reasoning that moved inputs to
  `--line-control` at the Step 4 review. It went to the owner because the fix changes the shipped
  dark look on 27 screens. **Decided 2026-11-24: the 28px `.avatar` reads `--line-control`**, 3.55
  dark and 3.30 light in the app bar. The 40px `.acct-id-avatar` keeps the hairline: it is a span
  on 7.0, not a control. Recorded in `tokens-audit.md` as a Step 4 rule applied late, so the Step 8
  pixel proof explains the brighter ring on every app-bar screen.
- **Two placements are forbidden by measurement.** Ink on its own wash over `--bg-raised`: warning
  4.44 in light, danger 4.36 dark and 4.30 light. No screen puts a band on a raised surface today;
  the rule goes to the backlog for Stage 09.
- **`--text-danger` and `--line-danger` are one value in light** (`--red-700`) and two in dark. Not
  a defect: the ink and the rule of the same band, never two components that must be told apart.
- **Three ratios in comments were wrong** and are corrected: `--text-primary` light reads 19.35,
  not 18.50 (`tokens.css`, `color.html`); `--text-evidence` light reads 6.27, not 4.97.

**Escapees from earlier steps.** None in the component files: no component reads a primitive, no
role is paired in one theme only (both instruments agree). Two escapees outside them:
- **The stand painted its theme late.** `_nav.js` loads at the end of `<body>`; with the light
  theme chosen and the script held back 1.5 s, the page showed its full text on the dark ground.
  Step 4 checked that the switch worked, not WHEN it applied. Fixed with `design/kit/_theme.js`,
  loaded in the head of the 57 pages; measured again, the page is light while the script is still
  loading.
- **The state snapshots were stale.** `scripts/shoot-states.js` photographed `#live`, which the
  card format of Step 5 (2026-11-20) removed, so the frames on five pages were the August ones, of
  a layout that no longer exists, and the input focus frame had no ring. Step 5 replaced the
  scene and never re-ran the script. The script now photographs `.kit-hero`, reaches focus by
  Tab until the control itself holds it, and reports a state frame that equals rest. All 26
  frames re-taken; the filled button's pressed frame equals its rest by decision ("the press reads
  as a return").
- **The snippet page drew bullets** in its live hero (`<ul>` without `.list`, after the reset
  moved to `.list` at Step 6). Fixed on the page.

**Component files changed for the theme: none.** Header lines only: `checkbox.css`, `chip.css` and
`input.css` now list `--opacity-disabled`, which they read.

**What happens on "no".** If the light theme is not kept as a product feature, only the switch in
`design/_nav.js` (Step 8) goes. The light block in `tokens.css`, the two-theme table in `DESIGN.md`,
both themes on `design/kit/color.html` and the stand's switch stay: the pair is the only proof that
the semantic level is overridden separately from the primitives.

**Critique on two instruments, collected independently.** Claude walked the browser (neighbourhood,
contrast, separation, the late theme, the snapshots). Codex (read-only) checked the source: pair
parity, collapse between roles, primitive and literal reads, separation that rests on a shadow,
and the "Reads:" headers.

| Finding | Who found it | State |
|---|---|---|
| The light ladder half as steep; three tone-only marks are the weakest places | Claude | recorded, no value moved |
| The avatar edge under 3:1 in both themes | Claude | fixed by the owner's decision: `.avatar` reads `--line-control` |
| Ink on its own wash over a raised surface under 4.5 | Claude | rule to the backlog, Stage 09 |
| The stand applies its theme after the first paint | Claude | fixed, `_theme.js` |
| The state snapshots stale since 2026-11-20, focus frame without a ring | Claude | fixed, script repointed, 26 frames re-taken |
| Bullets in the snippet hero | Claude | fixed |
| Three wrong ratios in comments | Claude | fixed |
| `--text-danger` and `--line-danger` merge in light | Codex | verified, not a defect (one band) |
| `opacity: 0.7` literals in `breadcrumb.css` and `phase-strip.css` | Codex | kept: decorative separators, moved byte for byte from `kit.css:212` and `kit.css:457`; not a theme value |
| `opacity: 1` in `base.css` | Codex | kept: it resets the browser's placeholder opacity, not a state |
| "Reads:" of `checkbox.css`, `chip.css`, `input.css` miss `--opacity-disabled` | Codex | fixed |
| "Reads:" of `app-header.css` lists `--text-evidence`, `source-row.css` `--line-warning`, `tier-card.css` `--line-control` | Codex | withdrawn on verification: the names occur in prose ("Not --text-evidence"), or as the prefix of `--line-warning-strong`, not in the Reads line |
| The stand's theme button edge at 1.26 | Claude | withdrawn on verification: a text button, identified by its word |
| The frozen `kit.html` footer links read 2.58 in light | Claude | not touched: frozen stand chrome with its own literals, not the system |
| Pair parity, primitive reads, shadow-only separation | both | none found |

## Step 8: the sample moved onto the system, with the pixel proof (2026-11-24)

**What moved.** All 22 colour screens in `design/` (every state is its own page) and the hub
`design/overview.html` now link `system/index.css` instead of `kit/kit.css`. The two frozen Stage
07 stands, `kit.html` and `shell.html`, link `../system/index.css`. `design/kit/kit.css` is deleted;
git keeps it (`git show 1cd80a7:design/kit/kit.css`). No screen markup changed beyond the link: the
Step 6 rename map had already been executed.

**The before frames.** Step 1 measured computed styles and kept no frames, and today's files with
kit.css are not "before" either: Step 6 changed both. So the before frames were rendered from
commit `2aa7baa`, the product exactly as Step 1 measured it, served from a scratch worktree. Dark
(the shipped theme), full page, motion off, at 360 and 1440, cropped to the product canvas; 92
frames committed under `design/kit/screens/proof/` (13 MB). The stage panel was compared
separately: its one difference is the new theme switch.

**What it found.** Element counts equal on all 44 pairs. 42 pairs differ, 6.4 Shared brief is
identical. A pixel comparison located each difference and a computed-style comparison of every
element named it; every one is a line of `tokens-audit.md` (six lines, table on
`design/kit/pixel-proof.html`), none is a defect. Two things looked unexplained and were not:
on 7.2 at 360 the row text rewraps because the outlined buttons beside it are 3px wider (the
control font inheritance), and the footer of 2.0 and 4.0 sits 0.75px lower because the load-more
row above it is that much taller (the same line). The reverse check: two lines have no visible
difference on the sample, `--text-danger` dark (no carrier; it shows on the frozen kit) and
`--line-control` light (another theme). The reach of the Step 4 row to three non-control rings,
each declared identifying in its own file, is now named in the audit.

**The frozen stands.** "Frozen" was kept as "the exhibit does not change", and the link switch the
pack requires was made. Their own chrome, swatches and inline exhibits read 20 Stage 07 variable
names and 7 portfolio values that only kit.css declared. Rewriting the exhibit onto system names
would have changed a frozen artifact; instead each name was copied byte for byte into kit.html's
own `<style>` block, with a comment saying why, and `.appframe` (moved to `_page.css` at Step 6)
was repeated in both stands, because `_page.css` also styles `.kit-*` classes that kit.html names
differently. shell.html is now identical to before except the avatar ring. kit.html has no theme
switch, so its chrome stays dark-only; light is reachable there only by forcing the attribute.

**The prototype chrome.** `.ds-canvas` read `--canvas` and the hub legend and tile hover read
`--cyan`, `--cyan-wash` and `--porcelain`, all kit.css names that would have resolved to nothing.
The canvas now reads `--bg-page` (the product's ground, same pixel in dark, and the light theme
reaches it); the hub chrome reads the primitives that hold the same values, because chrome is not
a component and is not themed. On the hub, an unstyled prose link that rendered browser blue now
takes the colour of its sentence (`base.css`, `a { color: inherit }`).

**The product theme switch.** A button in the screen panel, beside "All screens", rendered by
`design/_nav.js` and drawn in `_panel.css` on the portfolio values. `design/_theme.js` in the head
of the 22 screens applies the stored choice before the first paint: with light stored and the
panel script held back 1.5 s, the screen was already light. Its own key, `sift-theme`, not the
stand's: two surfaces, two switches, and a "no" removes the product's three pieces without
touching the stand. Measured: it toggles, labels itself, survives a reload and a change of screen,
is reached by Tab and works with Enter.

**The theme walk on the product.** All 22 screens at 1440 and 360 in both themes, every element,
the Step 7 instrument. No text under its floor (lowest in light: the low-signal badge, 5.00), no
surfaces that part in one theme and merge in the other, no control edge under 3:1, equal element
counts, no horizontal scroll, no console error. Nothing in the dark pair had to be pulled apart,
so no change goes to the Step 9 summary from here.

**Statements that the deletion made false, corrected.** The rule in `CLAUDE.md` now names
`design/system/index.css` as the one stylesheet and the system's five places for a new component.
Also: `screen-head.css` and `screen-head.html` (the selection rule lives in `screen-shell.css`),
`input.html` (the open `[?]` about `.field-err`: it is in `field.css`), the input entry in
`design/kit/_nav.js`, `skeleton.html` (three places: `.skelcard` and `.skelrow` are in
`skeleton-card.css`), `dialog.html` (`.u-apart` is in `base.css`), `_panel.css`, and the hub and the
coverage map, which now say "assembled from the system" and link the system and the proof.

**Critique on two instruments, collected independently.**

| Finding | Who found it | State |
|---|---|---|
| Every pixel difference on 44 pairs belongs to a named line | Claude | verified, table on the proof page |
| The frozen stands lose their chrome values and `.appframe` with kit.css | Claude | fixed in their own `<style>` blocks |
| `.ds-canvas` and the hub legend read kit.css names | Claude | fixed: `--bg-page`, and primitives for the chrome |
| The theme switch placed on its own line under the badge at 1440 | Claude | fixed: beside "All screens" |
| No file loads kit.css; no class or variable left unresolved; every screen has the head script and the panel mount; no style on a screen | Codex | none found |
| `.skelcard`/`.skelrow` "declared in kit.css, not in the system" (skeleton.html, three places) | Codex | fixed |
| "The rule is in kit.css" (dialog.html) | Codex | fixed |
| `.field-err` "not declared in design/system/" (input.html) and "error is still in kit.css only" (_nav.js) | Claude | fixed |
| 19 other present-tense mentions ("kit.css states no reason", "kit.css switches at 820px", "as kit.css states it") | Codex | withdrawn on verification: provenance, they describe what the source said, not where a rule lives now |
| Present-tense kit.css mentions in `kit.html` and `shell.html` | Codex | not touched: frozen exhibit text |


## Step 9: the critique, the dry run, and the close of Stage 08 (2026-11-25)

**Five sets, then one table, then the owner.** Codex read-only, a clean-context reader, Claude's
four classes, `/impeccable audit` and a dry run over the still-grey screens were collected apart and
merged into one table with a "who found it" column; the table was shown alone before any edit. The
owner answered "go and do everything", which took every recommendation. The full log is
`design/kit/docs/critique.md`; what follows is only what was decided.

| Decision | Why | Rejected |
|---|---|---|
| The breadcrumb's current page loses its `opacity: 0.7` and carries `aria-current="page"` | 3.44 dark, 3.13 light, under 4.5; the item is told apart by position, not by a fainter ink | a darker or a primary ink for the current page: a new appearance nobody asked for |
| The theme card's drill no longer moves 2px on hover | a state does not move the element, transform included | keeping it as a declared exception |
| "Add themes" on 6.1 and 6.2 becomes `.btn--ghost` | it opens a picker; a chip only filters the view | a chip form that acts, which would make "a chip never acts" false |
| The inline empty state may hand its exit to the list right below it | 3.0 with no source: the next move is already one line down | an extra button that repeats the list |
| The 10px micro step stays, the question goes to Stage 10 | not a WCAG threshold; decided at Stage 07, uppercase and tracked | raising it to 11px now, a value change without a stage that owns type at 360 |
| The format of `microcopy.md` against `CLAUDE.md` goes to Stage 12 | the rollout is its first heavy reader | rewriting either now |
| `--red-a32`, `--red-a35`, `--leading-snug` deleted | no product consumer; the stand keeps 1.45 as its own literal | keeping them "for later": an empty token is noise |
| Snapshots are hover and focus only; six frames removed | a frame identical to rest proves sameness, not a difference | keeping them as a full four-state set |
| A fourth list of named changes, "Fixed at the critique (Step 9)", beside the stage's three | the critique closed defects only a change of appearance could close; each is held against the product like the others | folding them into the Step 6 list, which would rewrite history |
| The pixel proof moves to its own last panel group, "Verification" | the pack asks for it; it sat under Overview since Step 8, found by the contract checklist | |
| Contrast checks multiply opacity, written into `CLAUDE.md` and `architecture.md` | two walks passed a 3.44 because they read `color` alone | |

**Left open, for the owner:** may the theme card stand on a second screen (Stage 09), and SOC 2
Type II in year 1 or year 2 (`CLAUDE.md` says 1; IA, microcopy and the 9.2 heading say 2; no
source in `research/`). Both are backlog rows.


# Stage 09: Design System

## The registry rebuilt into the Design System group (2026-11-25)

The input gate passed. The roadmap in `/_nav.js` showed Tokens + Components, Design System,
Responsive and Animation as four separate items, while all four work in the one stand
`design/kit/`, which has its own panel. The owner chose option A: one group, "Design System"
(`group: true`), with four children and a counter of children done (`1/4` today); `wip` sits on
the group from Stage 08 until Stage 11 closes it. Stage 09's child is "System guide", so it does
not repeat the group's name; its page is `design/kit/why.html` (Step 3). Rollout got its own entry,
which the old registry did not have. README keeps "Design System" as the stage's row.

| Decision | Why | Rejected |
|---|---|---|
| One group with a counter, children dimmed until their page exists | the sidebar tracks that a page exists, the README tracks that a stage is finished | four items that all open the same stand |
| Rollout as its own roadmap entry | Stage 12 is a stage with its own page to come | folding it into the group: it works on `design/`, not on the stand |

## Step 1: patterns and usage rules, in one pass (2026-11-26)

**Counted on the grey, proved on the colour.** The counter ran over all 37 pages of
`wireframes/` (25 screens); the 22 colour pages were the proof. The owner took the two patterns
recommended from the candidates table and then answered "do everything as you recommend" on the
usage rules.

**Two patterns, in `design/system/patterns/`, imported after the organisms.** Each holds
composition only: spacing through primitives, no colour, no new style.

| Pattern | Grey screens | Colour pages moved | What moved into it, cut and not copied |
|---|---|---|---|
| Grouped list, `.grouped-list` | 3.0, 4.0, 6.0 | 8 | the list form's padding of `.group-t` (16 8 6, and 14 16 6 at 820 and below), out of `group-heading.css`; the two modifiers lost the `padding: 0` that only cancelled it |
| Filtered list, `.filtered-list` | 2.0, 4.0, 6.1 | 6 | the 6px under the toolbar, out of `toolbar.css`. The toolbar's padding and hairline stayed: they are the row's own edge, and a pattern carries no colour |

Pixel proof: 44 frame pairs (11 moved pages at 360 and 1440), 0 px each, frames in
`design/kit/screens/patterns/`; the 11 untouched colour pages, 0 px too. The first run differed on
pages nobody touched: Google Fonts served a different file from one request to the next and the
text moved by under a pixel. The fonts were cached for both runs, two identical runs gave 0 px on
all 52 frames, and only then were before and after compared. On the stand, the examples of
`group-heading.html`, `screen-shell.html` and the frozen `kit.html` were put on the patterns and
hold at 0 px; `toolbar.html` shows the toolbar alone, so each example is 6px shorter, which its
history row says.

**Nine usage rules**, written in `design/kit/docs/architecture.md` and on
`design/kit/architecture.html#usage`, each with where it was taken from; a "Limits" sub-point on
the 14 component pages they name.

| Decision | Why | Rejected |
|---|---|---|
| R1, one filled `.btn` per screen, counted per section on 0.0 Home | `conventions.md:44` and design principle 4; 0.0 is a long persuade page whose three sections each hold one fill and one ghost | exempting 0.0 from the rule; or counting three fills on 0.0 as a violation |
| 6.3: "Copy" takes `.btn--ghost`, "See what they see" keeps the fill | the phase strip on the same screen names step 3 "What they see": that is the next move. Copy is a utility beside the field. The fix is on the screen, never in the system. The grey 6.3 still draws two fills and is never edited | demoting "See what they see", which would leave the dialog's closing row with no next move |
| The outline button sizes its icon too: `.btn .ic, .btn--ghost .ic` at 15px, in `button.css` | the first 6.3 run overflowed at 360: an svg without width and height attributes in an outline rendered at its intrinsic size, 152px tall. 2.0 hid the gap with attributes on its svg. A gap in the system is fixed in the system. After it, 6.3 differs from HEAD only in the button (frames `design/kit/screens/patterns/share-link-r1-*`), the other 21 colour pages hold at 0 px | width and height attributes on the 6.3 svg, which would copy the workaround of 2.0 |
| The button page now says "one filled button per SCREEN", not "per zone" | "per zone" let 6.3 hold two fills, against principle 4 | keeping both wordings |
| R9 holds the count of the phase strip only; its placement is a backlog row | the count holds on 6 grey pages; the placement differs (under the app bar on four colour screens, under the breadcrumb on 3.2) and no source settles it | settling the placement now, a design decision with no source |
| The selection trigger narrowed from `.check:checked` to `.theme .check:checked`, in `screen-shell.css` and the stand's `_page.css` | backlog row: a settings checkbox on a screen with a head action would hide that action. Today every ticked box on such a screen is in a theme card, so nothing changes on screen | leaving it as a trap; the frozen Stage 07 `kit.html` keeps its own copy of the old rule untouched |
| Not rules though their maximum is one: the toolbar, the breadcrumb, the screen and main heads, the dialog, the auth card | one by the build of the shell or the pattern, or under the threshold (the dialog on 2 pages, the auth card one screen) | a rule per component with a maximum of one: an accident of a small product written as law |

**Sources, checked.** `census.md` counts forms, not copies per screen, so it cannot cross-check
these rules; the colour pages were recounted by hand and agree with the grey. The critique logs of
04, 07 and 08 hold no composition defect caught on two or more screens; the one caught on one
screen (two fills on 2.0) backs R1. Stage 06 has no critique log.

**Backlog:** two rows closed (the selection trigger; the warning band on a raised surface, now
R5), one added (where the phase strip stands). Still owed to Stage 09 and the owner: the avatar,
26 or 28px, and the action bar's alignment, both values; the 44px rule for a footer link waits for
a footer that has links.

## Step 2: the patterns showcase (2026-11-26)

The patterns got their visible place on the stand, in the format of the component pages as far as
it applies. `design/kit/patterns.html` opens the group the way `architecture.html` opens
Foundations, and its main content is the choice, told with the product's screens: take the pattern
when the screen needs exactly that composition, whole; put the components together when the
composition is one-off or comes in another order (3.2 "Map columns", 7.0 Account, the empty and
error screens 2.1 and 2.3 under R3, the "Load more" foot). Then the three-screen condition, a card
per pattern with a live miniature and two numbers (grey screens; how many in colour), the four
candidates from Step 1 and what each lacks, and the three things looked at and not taken.
`grouped-list.html` and `filtered-list.html` carry the anatomy as a live pattern with numbered
parts linked to their component pages, the variants (four bodies; the two toolbar forms), the place
on the path from `ia/docs/flows.md`, the rule and anti-rule with a live do and do-not, and where
each stands: 3 grey screens by name, 3 of 3 in colour on 8 and 6 pages.

| Decision | Why | Rejected |
|---|---|---|
| The Patterns group stands after the components and before Verification in the panel; the pager walks it in that order | the panel reads in the order the system is built, as `index.css` imports it | a category among the components: a pattern is a level above them, not a purpose |
| The do-not examples are live: a bare heading over a list, a toolbar on its own over a list | since Step 1 the space lives in the pattern, so leaving the wrapper out is the real failure, and the stand can show it with the system's own CSS | a described do-not with no example |
| The anatomy marks parts with an outline and an absolute badge, stand-only, in `_page.css` | neither takes space, so the pattern lays out as on its screen; no product component draws `::before` on these parts | wrapping each part in a labelled box, which would break the pattern's direct-child selectors |
| The variants stand one under the other, not side by side | each body needs the width of a list; a theme row squeezed into a third of the page is not how it stands anywhere | a grid of narrow tiles |
| The button's purpose line in `_nav.js` now says "per screen" | Step 1 changed the button page from "per zone" and left this line behind; one source for the head, the table and the page | |

**Inventory:** `design/kit/docs/inventory.md` gained "Stage 09 Step 2: the pattern register", two
rows, so it describes both levels of the system. The hub `overview.html` has a Patterns card group
and a stat.

**The owner's two values, closed the same day.** The avatar stays 28px: the colour layer has carried
28 since Stage 07, so no screen moves; the grey keeps its 26, as the grey is never edited. The action
bar keeps its alignment at the start: the grey right-aligns and the Stage 07 inventory said right,
but the colour layer has drawn the start since Stage 07, and keeping it moves no screen. Both
backlog rows are removed (32 rows now); `avatar.html` and `actionbar.html` carry a history row, and
the `[?]` on the action bar's alignment is gone.

Checked: the three new pages and eight touched ones at 360 and 1440 in both themes, 44 renders, no
horizontal scroll, no console error, no dead local link. `design/system/` is untouched, so no
product screen can move; no product screen loads the stand's files.

## Step 3: the system guide (2026-11-26)

`design/kit/why.html`, for a person who did not build the system. Five sections: why the system
looks like this (the five attributes of `design/concept/docs/concept.md` as "attribute, what it
means in the system, where you see it", the chosen plate B with A and C kept on record, the whole
table of `design/concept/docs/references.md` with what was taken and what was left, and the four
refusals); where the values come from (plate pixel, `DESIGN-artifacts.md`, `design/_theme.css`,
`design/kit/kit.css`, `tokens.css`, with `--cyan-400` followed the whole way); how to use it (four
doors, the fourth, "what must I not do", its own door with the nine rules in one line each, plus the
order of choice); how to grow it (new goes into the system first, by what is new); and the system
backlog section, which Step 5 fills.

| Decision | Why | Rejected |
|---|---|---|
| The page stands in the stand panel as the second item of its first group, after the System overview, labelled "System guide"; the roadmap child "System guide" points at it with `done: true`, the group keeps `wip` | the roadmap item is the door into the stand; one page, one entry in each registry, so the panel never lists it twice | a second sidebar on the page, or a cross-link entry at the foot of the panel |
| The page's sections are declared as `window.KIT_SECTIONS` and the stand panel lists them under the current link | the stage asks for every section to be registered, and the stand renderer owns `KIT_*` only; `NAV_SECTIONS` belongs to the roadmap renderer, which this page does not load | `NAV_SECTIONS` on a page with no roadmap renderer, where it would do nothing |
| The backlog section points at `overview.html#backlog` for the 32 rows already there, and is filled at Step 5 | one md, one table; copying 32 rows here would be the same table in two editions | moving the table off the hub, which nobody asked for |
| The step labels in the lineage chain and the door numbers are in the secondary ink, not the stand accent | the stand accent on a card measured 4.39 in the dark theme, under 4.5; measured on the render, not read off the colour | |

**Found while writing, not fixed here.** `DESIGN.md`, Elevation and Depth, says the one shadow sits
on the app frame only. In the system it is one role, `--shadow-sheet`, read by one component, the
dialog; the frame that also carries it, `.appframe`, is stand chrome (`tokens.css`, the DEPTH
comment). The guide states the system's fact. `DESIGN.md` is edited at Step 4, and the line is
corrected there.

**`references.md`** had no reader after Stage 06; every row of its synthesis table is now on the
guide, with the page where it stands in the system.

Checked: `why.html` and seven neighbours at 360 and 1440 in both themes, 32 renders, no horizontal
scroll, no console error, no dead local link (the category anchors of `components.html` are written
by the stand script and exist after render), every text element on the guide at 4.5 or above with
opacity multiplied. The roadmap shows the Design System group at 2/4, still Next.

## Step 4: the contribution rule (2026-11-26)

One rule, written in the four places that have their own reader: anything new appears in
`design/system/` first and on a screen second, never the other way round. The four edits were shown
to the owner as a diff page before writing, and approved.

| Where | What changed | Why |
|---|---|---|
| `CLAUDE.md` | A section "Contributing to the system": "keep" («залишаємо») about a value, a component, a composition, plus the usage-rule line and the forbidden case. Removed: D1, "A value changes only by a decision stated out loud ... reaches every screen" (the Stage 08 edition of "keep", which led a value into a token and nothing else), and D2, the five things of a new component (now the component line of the section). 158 lines to 169, of 200 | a replacement, not an addition: two answers to one question in the rules file is the defect the budget exists to prevent |
| `design/system/CLAUDE.md` | Three rules in (a state is a token; a value in both themes or a defect; a pattern from three screens with no style of its own) plus the growth line; old rules 1 to 3 folded into one. Still 10 lines | the file is read on every entry into the folder, and a long one is followed worse |
| `design/kit/docs/architecture.md` and `architecture.html` | "Contributing to the system" REPLACES "Adding a component", which is now its first sub-section; a table of five kinds of new and a sub-section each. On the page `#adding` became `#contributing`; the one link to it, on `why.html`, moved | one answer per question on the page |
| `DESIGN.md` | The section in the document's own voice; the state-token table gained the contrast in both themes and what it is measured against, and the focus ring; the shadow corrected: the dialog is the one component that reads `--shadow-sheet`, the stand frame borrows it and is chrome | Stage 13 reads this file as the language of the product; the shadow line was the desync found at Step 3 |

The trigger is written as "keep" with the Ukrainian word beside it, so the line is found by the
word the owner actually types.

**Found while rebuilding the page.** The ladder of components on `architecture.html` still showed
"patterns, Stage 09, not before" as a dimmed future rung, at 0.55 opacity: 2.56 dark and 2.35
light, under 4.5, and out of date since Step 1. The rung now reads as a live level with its two
patterns, in the md and on the page, at full ink. Checked: `architecture.html`, `why.html`,
`overview.html` and `patterns.html` at 360 and 1440 in both themes, 16 renders, no horizontal
scroll, no console error, no dead local link, every text element on the two rebuilt pages at 4.5
or above with opacity multiplied.

## Step 5: the next screen of the product, built from the system (2026-11-26)

**The screen.** 15 grey screens had no colour copy; the owner took the recommendation, 5.0
Evidence source with its state 5.1: the one step of Flow 0 that was still grey (2.0, 4.0, 5.0,
6.1, 6.3, 6.4), and the end of the chain claim, evidence, raw source. The product's colour scope
grew by one screen, two pages: `design/evidence.html`, `design/evidence-redacted.html`. Standard
branch: the node exists, so IA was not touched; the grey originals were not touched.

**Built from `design/system/index.css` alone.** No `style=`, no `<style>`, nothing added to the
system. The only change inside `design/system/` is the comment of `provlist.css`, which said no
colour screen wore it. The 4.0 snippets (`theme.html`, `theme-low-signal.html`) now link to the
colour 5.0 instead of the grey one: a link, no pixel moved. `design/_nav.js` marks 5.0 as colour.

**Six rows to the backlog**, `design/kit/docs/backlog.md`, "Stage 09 Step 5", shown on
`design/kit/why.html#backlog`: the raw item (S5-1), the copy action's done state and payload
(S5-2), the theme's confidence on 5.0 (S5-3), the unresolved citation (S5-4), the breadcrumb's
narrow form (S5-5), one edition of the author line (S5-6). None is drawn in on the screen.

| Decision | Why | Rejected |
|---|---|---|
| The closing actions stand in `.actionbar` | the first assembly used a plain block on the claim that no component existed; the critique's design review showed `.actionbar` is "the row where a screen's closing actions sit". An assembly error, fixed on the screen | a backlog row for a component that exists |
| R6 widened: a state's title may be the `h1` where the state is the whole screen, 8.0 to 8.2 and now 5.1 | 5.1's grey titles the page with the state; the rule was too narrow, not the screen wrong. Changed in `architecture.md`, `architecture.html` and the Limits of `screen-head.html` and `state.html` | rebuilding 5.1 as 5.0's head plus `.state--inline`, which changes the grey's structure |
| R7 not widened here | whether every theme named as a claim must carry `n=X` is a decision on D2's reach; it goes to the owner with S5-3 | widening a product rule inside a test step |
| The 5.1 article is labelled by its title | `ia/docs/pages/evidence.md:44` asks for a clear labelled region; markup, not a style | |
| The provenance candidate on `patterns.html` now has its colour copy | it waited for "a third screen, and a colour copy"; only the third screen is missing now | |

**Usage rules, by name, on 5.0 and 5.1.** R1 held (one fill each). R2 held (one action bar, no
selection bar). R3 held (no `.state`). R4 held (0 and 1 notice). R5 held (information tone, on the
canvas). R6 held after widening. R7 held as written (no `.theme`), too narrow in spirit: S5-3. R8
held. R9 held.

**`/impeccable critique`**, two isolated assessments. Design review 25/40: the materials are Sift,
the composition is generic, and the quote is smaller than its title. Detector: the CLI's 4
findings are false positives (it does not resolve the `@import`s of `index.css`; the browser shows
the brand in primary ink and an h1 1.63 times the body); in the canvas the overlay found the
quote's line length, the 10px section label (the existing micro-step row) and one straggler on
5.1. Every text pair at 4.5 or above (lowest 5.25, the citation in light), no overflow at 360,
every target 44px except the 28px avatar (decided by the owner) and inline links.

**Found outside the step, not fixed.** The product hub `design/overview.html` (prototype chrome on
`--pf-*`) fails contrast: its intro at 3.45 in the dark theme, and under the product's light switch
its "Walk by flow" heading at 1.22. The panel of every colour screen has 10px labels and a 1.9
greyed link. Both predate this step; they belong to Step 6.

**Two backlog rows closed by the owner the same day** ("as you recommend"), by the contribution
rule of Step 4: new into the system first, then onto the screen.

| Row | What entered the system | Then on the screen |
|---|---|---|
| S5-1, the raw item | a molecule, five things: `components/rawitem.css` (meta, then the quote at `--type-md`, `--leading-loose`, `--measure-prose`, 14px in from a 2px `--line-strong` rule, the grey's geometry mapped to the scale; no new token), `kit/rawitem.html`, the `_nav.js` entry (level 2, Evidence), the `inventory.md` row, the `@import` after the snippet in the molecules group. The system counts 51 components: 17, 22, 12 | 5.0 and 5.1 use `.rawitem-meta` and `.rawitem-quote` instead of the snippet's parts; the meta no longer sits 0px above the quote |
| S5-2, the copy action | a content form of the button, "Done, after a copy", on `kit/button.html`: the check icon, the past tense, the sentence in a `.vh` status region. No new style: the done state is content, not paint. The strings "Quote copied", "Quote copied with its citation" and "Link copied" in `voice/docs/microcopy.md`; the payload, the quote with its chain, in `ia/docs/pages/evidence.md` and its page `ia/evidence.html` | 5.0 carries the empty status region beside "Copy quote". The prototype has no script, so the click still changes nothing: the done form is shown on the button page, as every other state of the stand is |

IA was touched for the payload only, because the row named it; no node, scope or chip changed.
S5-3 to S5-6 stay open; R7 stays with the owner.

**R7 widened, and S5-3 closed, by the owner** ("as you recommend"). R7 now reads: every theme row,
every theme head, and every provenance line that names the theme an item supports carries
`.conf`. Why: D2 makes confidence mandatory, and `ia/docs/pages/evidence.md:50` defines the
defend-live surface as "n=X plus the verbatim quote"; the screen had the quote only. Counted on the
grey corpus, a theme is named in provenance on 2 pages, 5.0 and 5.1, so no other screen moves. The
provenance list's prose form now carries the confidence atom after the theme link, with no new
style; its page gained the Limits sub-point (R7); the two provenance lines in `microcopy.md` carry
"n=42"; the rule changed in `architecture.md`, `architecture.html`, the Limits of
`confidence.html` and `theme-card.html`, and the guide's one-line list. S5-4 to S5-6 stay open.

## Step 6: verification and the close of Stage 09 (2026-11-26)

Four independent sets (Codex read-only; a clean-context reader building 3.6 Source: manage from the
system's pages alone; Claude in the browser on desync, layout-moving states and anatomy labels;
`/impeccable audit`), merged after all four were in, every row checked in the current file. The
owner answered "as you recommend". 28 found, 14 fixed, 10 withdrawn on verification, 4 deferred.
The defect table and the contract checklist: `design/kit/docs/critique.md`, "Stage 09"; the proof:
`design/kit/pixel-proof.html#s09`.

| Decision | Why | Rejected |
|---|---|---|
| A sixth kind of contribution: a block on one screen goes to `design/system/one-off.css`, no page; a second occurrence makes it a component. Written in `architecture.md` and `.html`, `why.html#grow`, `CLAUDE.md`, `design/system/CLAUDE.md`, `DESIGN.md` | The reader found no address for 3.6's Disconnect confirm and would have shipped it with no box. `one-off.css` existed since Stage 08 Step 6, and the Step 4 rule forgot it | leaving the rule at five kinds and sending one-screen blocks to the backlog: the system already had their home |
| The backlog in one place: all of `backlog.md` on `why.html#backlog`, with IDs (B-01 to B-32, S5-, S6-), a level and a priority on every row; `overview.html#backlog` is one line and a link | Two displays, and the reader could not tell where a new row goes. The stage asks for level and priority on every row | keeping the 32 older rows on the overview |
| The inventory shown on `overview.html#inventory`, read from the register: 51 components with their states and screens, then the 2 patterns | `inventory.md` had no section in the browser, which the contract checklist caught | a second catalog: `components.html` stays the catalog by purpose |
| The grey 3.6 recounted: no status tag, no source row, no dialog. The inventory rows, the register and three pages corrected | The census of Stage 07 described what the grey does not draw | leaving the census as a record: it is a record of what the grey draws, and it was wrong about it |
| The focus ring's numbers became geometry primitives, `--ring-width` 2px, `--ring-offset` 2px, `--ring-offset-wide` 4px | Literals in a state selector, which the system forbids; values unchanged, the ring computes as before | a semantic level for them: geometry has none |
| The prototype chrome: `--pf-text-3` from #66667a to #9696aa (3.49 to 6.74), a still-grey screen in the panel on `--pf-text-4` #7e7e92 (4.92) instead of 0.55 opacity (1.9), `--pf-accent-ink` #8474f8 for the hub's flow id (4.96). The theme switch applies only where the screen panel is: the hub stays dark | The detector and the re-check measured them; the hub took a stored light choice under dark chrome text, 1.22 | a light pair for the chrome: it is portfolio furniture, and the panel already stayed dark in both themes |
| Two new backlog rows: S6-1 (a note under a section heading), S6-2 (a destructive action that is the confirm); the 5.0 quote's measure named in B-25 | Gaps in the system, not in its pages; Stage 12 paints 3.6, Stage 10 owns the measure | drawing them now: the stage tests completeness, it does not fill it |
| The roadmap sidebar in `/_nav.css`, on the owner's "go, and the roadmap too": `--nav-muted` #66667a to #8a8a9e (3.49 to 5.78), `--nav-active` #7c6af7 to #8474f8 (4.38 to 4.86 on its tint), and a `--nav-soon` ink #7e7e92 (4.92) in place of 0.6 and 0.55 opacity (2.77) | The file belongs to the root roadmap, so it waited for the owner; it is on every page of the project | a light pair: the sidebar is dark on every page |

**What Stage 09 leaves.** Patterns taken: Grouped list (3.0, 4.0, 6.0) and Filtered list (2.0, 4.0,
6.1). Rejected as patterns, with the reason on `patterns.html`: the sub-page head (a slot of the
screen shell, a file would hold nothing), twelve repeats inside one component, and the phase strip's
place (three placements on four screens, not stable; R9 holds its count). Waiting for a third
screen: a group heading over an inline empty state (3.0, 6.0), the list and its "Load more" foot
(2.0, 4.0), a section title over the provenance list (3.6, 5.0), a form that ends in the action bar
(3.2, 3.3). No component level of tokens was made: two levels hold, and nothing at Stage 09 needed a
third, since the one component the stage added, the raw item, reads existing roles only. The
roadmap group Design System keeps `wip` (2/4); Stage 11 closes it.

**The closing ritual,** written after the owner's "go": `CLAUDE.md` now says that a backlog row has
an ID, a level and a priority and is shown in full on `design/kit/why.html#backlog`, and that the
prototype chrome stays dark in both themes with its text at 4.5:1; the journal fragment "passed a
3.44 for two steps" left the opacity rule (the story is in Stage 08 Step 9 above). With the Step 6
addition of the one-screen kind, 169 to 173 lines of 200. README: Design System = Done. `/_nav.js`:
`done:true` on System guide since Step 3, `wip` on the group kept, 2/4, for Stage 11 to remove.


## Stage 10: Responsive, one layout that breathes (2026-11-27)

The wide screen was the phone layout stretched: 17 rules on one 820px viewport query, 15 of them not
the shell's business, nine line measures from 20 to 92ch, no page container. Stage 10 put width
into the system and kept 360 to the pixel. The full record: `design/kit/docs/responsive.md`
(census, audit of all 37 screens, ladder, register, thresholds, shell), shown on
`design/kit/responsive.html`; the critique and the contract: `design/kit/docs/critique.md`,
"Stage 10"; the proof: `design/kit/pixel-proof.html#s10`.

| Decision | Why | Rejected |
|---|---|---|
| ONE viewport point, `--bp-shell-wide: 37.5rem`, named by the change it makes (Step 2, owner) | The audit found one change of behaviour, the shell swap. The header row of brand, three sections and avatar measures 24.1rem, so it cannot sit at 360; 37.5rem is the smallest census width above it and the grey contract's 600 (B-07). Two points is a ceiling, not a quota | `51.25rem` (the old 820): it would have changed nothing on screen and kept the phone bar on windows from 600 to 820. A second point: nothing for it to do. Device names (`--bp-tablet`): they bring back three versions |
| The point lives as a literal in two `@media`, the token is the register | A media query is evaluated before custom properties, `var()` inside it never matches and raises no error | `var()` in the query; a build step |
| Every other width answer is a container query, the place declared by its placer (Step 4, four rounds) | A component cannot know from the window how wide its place is; the shell, the public column and the two patterns declare `container-type`; 17 queries on a register of 15 rows, each threshold measured where the wide form breaks, plus a rem | Viewport queries per component (the old 820); container types declared by the component itself (a place is not a property of the brick) |
| The shell, form A: the three sections move into the header from 37.5rem, sticky; the bottom tabs below (Step 3) | Three entries plus an account, no second level that must stay visible (IA 03a); exactly one carrier at any width, the hidden one out of the accessibility tree | B, a left rail: nothing to fill it. C, no change: the bottom tabs on a 1440 window |
| The gutter at 360 kept as it is, option A (Step 2, owner); `--gutter-page` 16 to 22px grows only what switched at 820 | The promise is 0 px at 360; aligning the three edges would move it | Option B, one gutter everywhere, moving 360 |
| The measure `--container-text: 52ch`; the screen subtitle keeps 70ch and the theme quote 78ch (Step 2, round 2) | In Inter 52ch holds about 70 characters, inside the 65 to 75 of S5-1; the two kept are one sentence each and broke a word alone onto a line at 52ch | 70ch (93 characters); one measure for every line |
| Type fluid where it was switched: three heading steps and two reading sizes on `clamp()` with a rem addend, low end equal to 360 | A font size must not jump while a window is dragged; the rem addend keeps zoom working (WCAG 1.4.4) | Bare `vw`; a switch at a point |
| No new behaviour at width, Step 5 in its short form | No list and detail pair reaches the threshold; 4.0 stays one dense column as the IA asks (`theme.md:88`); a split view would need state, focus and history for nothing | A split view on 4.0 with 5.0 |
| The breadcrumb's narrow form only under the 360 frame, S5-5 option A (Step 4, owner) | 360 keeps the full chain and its 0 px | Under a wider place: moves 360. B-26, `text-wrap: pretty`: moves line breaks at 360 |
| Step 6, the owner's priorities as recommended: type and spacing to rem at the same values (D1, D2); the 6.4 and 0.0 measures onto the token (D3 to D5) | At a 200% reader font 33 kinds of text did not grow; the air must grow with the type | Spacing kept in px with a reason |
| The 6.1 priority panel built beside the selection from a 55rem column (N4, owner) | The audit row came from the IA (`briefs.md:93`) and was built nowhere; both blocks already existed | Rewriting the audit row to "same" |
| The 0.0 hero stays one column (N3, owner); backlog R10-1 | The IA's product still exists nowhere; a two-column hero without it is an empty column | Making the still now: a new visual, not this stage's work |
| B-24 (the 10px step) returned open | Its low end at 360 is the Stage 08 scale; lifting it is a change of value, the owner's | Lifting it here and breaking the 360 promise |

**The closing ritual,** written after the owner's "go": `CLAUDE.md` now says, at the end of the
"Mobile-first responsive" rule, that width lives in the system and never on a screen: one viewport
point, `--bp-shell-wide` 37.5rem, that only swaps the shell's navigation; every other width answer a
component's `@container` on a place its placer declares, each threshold in the register; type and
spacing in rem, continuous text stopped at `--container-text`; 360 moved by 0 px and every wide
difference a row of the width audit. Nothing removed: no line about width there had gone stale.
173 to 178 lines of 200. README: Responsive = Done. `/_nav.js`: `done:true` on Responsive, `wip` on
the group kept, 3/4, for Stage 11 to remove.

## Stage 11: Animation (2026-11-28)

The stage that makes the system move, and only where a movement does a job. The full record:
`design/kit/docs/motion.md` (shown on `design/kit/motion.html` from Step 2).

### Step 1: the census, the moment inventory, the character references

| Decision | Why | Rejected |
|---|---|---|
| Table C on the live benchmark alone (owner, as recommended) | motionsites was unavailable: the free plan had used 3 of 3 prompts. Perplexity's public pages were measured in Playwright; two moments taken (the skeleton loop, a citation landing), C1 closed without a source. Amplitude's product is behind a login, its marketing site is another context | Buying a plan for three prompts; taking character from memory; widening to moments the inventory did not name |
| The 12 states the inventory needs are not drawn now; backlog rows A11-1 to A11-12 (owner, as recommended) | Motion lands on states that exist. A state that first appears on a screen is an IA defect, fixed upstream, then in the system | Drawing a `.is-open` or a busy form so that a transition has something to move to |
| The safety net in `base.css` (Stage 08, `* { transition: none !important }` under reduce) is named a defect of order | Placed first, it makes the reduce audit green on an empty place: 0 of 1950 moving under reduce, and 0 through a token. It comes out at Step 2 and may return last at Step 5 | Keeping it and calling the reduce duty done |

### Step 2: motion tokens, less motion, the foundations page

| Decision | Why | Rejected |
|---|---|---|
| Two durations, not three: `--dur-fast` 120ms, `--dur-base` 240ms; `--dur-slow` not introduced | Every appearance of a large element (C2, C5, C6) waits for a state that does not exist (A11-1, A11-4, A11-5): a slow token would have no reader and fail the idle check. Three is a ceiling | A slow token "for later" |
| `--dur-fast` is 120, not 150 | The census had one job (RESPONSE) on two numbers, 150 on 16 slots and 120 on 6. A response over about 150 ms stops reading as an answer; 150 sits on that line with no room for the press | 150 because it was the majority; a third number between them, which no source gives |
| `--dur-base` is 240, twice the fast step | No reference may supply a duration; the job asks for a change that reads as different from a response and stays under the ~300 ms past which a wait is a STATUS | A number from a guideline or from the benchmark (its 150 and 1200 were measured and not taken) |
| Three curves: the census curve kept as `--ease-standard`; `--ease-enter` from table C row C4; `--ease-exit` its mirror; `--ease` a temporary alias until Step 3 | 14 transitions ride on the census curve and no row asked to change it; the enter curve is the one character table C gave | A spring or overshoot; renaming the readers now, which is Step 3's pass with its roll-call |
| Two distances: `--move-sm` 0.25rem (C4, table C), `--move-md` 0.75rem (C1, about a fifth of the bar's measured height) | Longer reads as travel, not connection; rem like every space | px |
| Less motion is one token override in `tokens.css` (1ms, 0px), and the Stage 08 net on `*` came out of `base.css` | The net makes the reduce audit green on an empty place. Step 5 audits without it and decides last | Keeping the net until Step 5 |
| Two rows of "not reached by the override" closed now: the skeleton loop stops by its own rule in `skeleton.css`; the anchor scroll goes `auto` on `html` in `base.css` | Without the net both would have run under reduce until Step 5. A loop on 1ms flickers, so it stops; the bar stays | Shortening the loop to 1ms |
| The 14 census transitions run under reduce until Step 3 (colour fades, 120 to 150 ms), said aloud | They carry literal durations; Step 3 moves each onto `--dur-fast` in its roll-call. Colour only, no travel | Rewriting them at Step 2, out of their round |
| The loop's 1.4 s and its linear curve are not tokens yet | A loop period is not a step of the duration ladder; the loop's property, curve and period are decided together at Step 5 (table C row S1, S3) | A fourth duration and a fourth curve without the owner |
| `motion.html` in Foundations after Responsive; the roadmap child Animation `done`, the group keeps `wip` (4/4) until Step 6 | The page exists, so it is reachable from every page; the stand is not done until the stage closes | Clearing `wip` now |
| The owner reviewed the foundations on `motion.html` and kept them as they stand (2026-11-29): two durations, three curves, two distances, the override | The review sits at Step 2 on purpose: a change here costs one file and reaches every reader through `var()`; after Step 3 it costs every component and every stand page | Opening Step 3 before the review |

### Step 3, round 1: the atoms

| Decision | Why | Rejected |
|---|---|---|
| Roll-call of all 17 atoms before any css: 8 move, 9 do not, 8 + 9 = 17; shown to the owner and taken with "go" (2026-11-29) | The moment inventory is sorted by event; a component no moment names would not be seen | Working from the moment list alone |
| Every atom transition reads `var(--dur-fast) var(--ease-standard)`, properties by name, on the base selector; `outline` is in no list | One job, one number; the return to rest must fade too; a fast Tab must never wait for the ring | Literals, `all`, a transition inside `:hover` |
| The press moves colour only, no `scale` | It reads as a return (button.css since Stage 08); calm, not loud, and nothing in the job asks for travel | A 0.98 scale on press |
| The done form "Quote copied" swaps at once | It is content; a fade leaves the label unreadable for its whole length | A cross-fade of the label |
| The checkbox tick fades by `opacity`, drawn at rest and hidden | The fill faded over 120 ms while the tick popped at the first frame: one response in two tempos | Leaving the tick instant |
| The chip count fades its `color` with its chip | It snapped on "on" while the chip faded | |
| The plain link's underline appears at once; muted and text action fade their ink | An underline is a yes-or-no mark; a fade on it reads as lag. The link moved 0 before the stage (a gap of the census) | Animating `text-decoration-color` |
| Inventory R5 "focus border" withdrawn on verification | `input.css` does not change the border on focus; the focus is the global ring, R23 | |
| The skeleton loop moved off the `--ease` alias onto `--ease-standard` now | The same curve; the alias loses a reader in its own round. Period and curve stay Step 5 | Waiting for the last round |
| On `motion.html#components` the slow switch redefines `--dur-fast` on that scene as `calc(var(--dur-base) * 3)` | The real components read the token, not a demo multiple; a property cannot read itself, and through the base step less motion still gives 3 ms | A literal 720ms, which would outlive a token change and ignore reduce |

### Step 3, round 2: the molecules

| Decision | Why | Rejected |
|---|---|---|
| Roll-call of all 22 molecules before any css: 6 move, 16 do not, 6 + 16 = 22; shown to the owner and taken with "go" (2026-11-30) | Same rule as round 1: a molecule no moment names would not be seen | |
| A molecule moves only on a state of its own; where the state is an atom's (Account row's checkbox, Toolbar's chips, Form field's input) it adds nothing | The atom already moves since round 1; a second transition on the parent would double the answer | |
| Selection bar, Screen head, Notice band and Phase strip are not in Step 3 | Their motion is an arrival (C1, C7) or a status (S2): Step 4, by the tone of `voice.md` | Fading the selection bar now as a micro-interaction |
| The theme card's selected strip fades in with the checkbox, on `box-shadow`, by the owner's decision on a paint property ("го", 2026-11-30) | The tick has faded since round 1 while the strip snapped: one select in two tempos. One row repaints per click, and there is no select-all in wireframes or design (grep: 0) | Leaving the strip instant |
| At rest the strip is drawn `inset 2px 0 0 transparent` | Only the colour changes; from `none` the bar would also grow from 0 to 2px | Interpolating from `none` |
| `background` in a transition list became `background-color` (Theme card, Snippet, Source row, Brief row) | The shorthand named every background longhand; only the colour changes | |
| The brief title's underline appears at once | The plain link's rule from round 1: a yes-or-no mark | Animating `text-decoration-color` |
| Breadcrumb and Legal TOC links fade their ink, new | They changed at once while the muted link atom faded the same change: a gap of the census | |
| The Reads tables on the kit pages name `--dur-fast` and `--ease-standard`; the rows that read only `--ease` are gone (Cardrow and Skeleton from round 1 too) | Round 1 left the old token on two pages; a page that names a token its file no longer reads is drift | |

### Step 3, round 3: the organisms, and Step 3 closed

| Decision | Why | Rejected |
|---|---|---|
| Roll-call of all 12 organisms before any css: 3 move, 9 do not, 3 + 9 = 12; taken with "го" (2026-12-01) | Same rule as rounds 1 and 2 | |
| The current tab (App header) and the current nav item (Account shell) are in no transition list; App header's `background` left its list | The current item arrives with a new document, so there is nothing to animate; on hover the tab's ground does not change | Keeping `background` in the list "for completeness" |
| Account shell: `color` and `background-color` on one token and one curve | It was 150 ms on the browser's curve and 120 ms on the alias, on one element | |
| The legal crumb link fades its ink, new; the related links underline at once | The breadcrumb's answer and the plain link's rule | |
| Screen shell and Dialog are not in Step 3; Form and Bottom tabs do not move | C1, C5 and S4 are a connection and a status (Step 4); a busy button does not exist (A11-9); bottom tabs have no hover | |
| The `--ease` alias removed from `tokens.css`, and from `DESIGN.md` and the kit pages that still named it (Checkbox, Input, Skeleton card, Account shell) | Its last reader, `account-shell.css`, moved; a token with no reader is a defect of the idle check. `design/concept/*.html` declare their own `--ease` and never read the system | Keeping it as a harmless synonym |
| The patterns roll-call, which the pack puts before any css of Step 3, taken last: 2 = 0 + 2. An earlier note sent it to Step 4; withdrawn on reading the pack | Neither pattern declares a state; a chip re-filters in place with no job, and the one composition with a connection (C3, Load more) is a candidate with its state A11-2. So Step 4 part B starts empty | Inventing a pattern transition |
| Step 3 closed at 53 = 17 + 36 (51 components, 2 patterns) | 20 transition declarations, all on `var(--dur-fast) var(--ease-standard)`, 0 `all`, 0 literal durations; the skeleton loop's 1.4 s period is Step 5 | |

### Step 4: state transitions and compositions

| Decision | Why | Rejected |
|---|---|---|
| Between screens: A, no motion between documents ("как рекомендуешь", 2026-12-01) | No `transition` reaches a navigation; the CONNECTION work stays inside a document (C1, C4, C7). A state that is its own page arrives with its document | B, `@view-transition { navigation: auto }`: a whole-page cross-fade on every click says nothing about where a thing came from, needs names on both ends for X1 and X2, and cannot run on `file://`. C, one flow: the price of B for one flow |
| No motion on the viewport point | It fires while a person drags the window edge; no surface exists wide that is missing narrow | Animating the shell swap |
| Patterns, part B, empty | Neither pattern declares a state; C3 is a candidate with its state A11-2 | Inventing a composition transition |
| Tone check: a state that is its own page does not move; the lines checked are the colour screens' | Fork A: it arrives with its document. Empty, error, guard notices and success all hold against `voice.md` | |
| The skeleton loop reads a fourth curve, `--ease-loop: linear` ("как рекомендуешь", 2026-12-01) | Loading is "an even repeat"; on the ease-out curve the highlight ran fast, crawled and jumped back. The text was right, so the motion changed | Keeping three curves and the jolt; moving the decision to Step 5 |
| "Quote copied" (R3) stays instant, against the pack's orientation for success | A fade leaves the label unreadable for its length; `voice.md` asks to name the fact, and an instant swap does | A base, soft cross-fade |
| C1: the selection bar rises `--move-md` and fades in over `--dur-base` on `--ease-enter`, leaves on `--ease-exit`, `display` as a discrete transition; the head action leaves at once | A CONNECTION: the bar comes from the edge it lives on; only `transform` and `opacity`; at the end of the page nothing above it shifts; two primary actions never stand together, even for a frame | A slide from off-screen (travel, not connection); fading the head action out |
| The shown pose, enter curve and `@starting-style` of C1 sit on the trigger in `screen-shell.css`; the hidden pose and transition list in `selbar.css` | A transition takes the curve of the state it goes to; `@starting-style` cascades like any rule, and in `selbar.css` it was outranked by the trigger and the bar arrived at once (measured with getAnimations, then moved) | All of it in `selbar.css` |
| `.scene > .app { min-height: 0 }` in `design/kit/_page.css` | The live C1 example is the real shell with its real trigger; the stand only drops the 100vh | A fake bar with a demo class |

### Step 5: frame cost and less motion

| Decision | Why | Rejected |
|---|---|---|
| The skeleton sheen moves by `transform` on `.skel::after`; the bar is one still tone | The loop moved `background-position`: every bar repainted every frame for the whole wait, 18 at once on 2.2 loading. A transform is composited and keeps moving while the script is busy. Same picture, proved by pixels at six points of the loop in both themes (largest difference 4 of 255) | Keeping `background-position` because it does not touch layout: it still paints every bar on every frame, and the gate allows only `transform` and `opacity` to travel |
| Under reduce the sheen layer goes and the bar stays in one even tone | A loop on 1ms is flicker, so the loop is replaced, not sped up; the even tone is the still state the pack names. Until now the stopped bar kept half a gradient frozen on it | Shortening the loop to the 1ms token |
| `/_nav.css` switches its three colour fades off under reduce | The sweep found them the only rows above 1ms (150 ms): the roadmap chrome reads no motion token. One rule in its own file | Leaving chrome outside the check: the owner looks with the system setting on and sees the whole page |
| The frame cost demo on `motion.html` animates `left` on purpose, beside `transform`, with a "script busy" button | The difference cannot be seen on a desk machine at rest; with the main thread held for 0.9 s the `left` dot freezes and the `transform` dot glides. Its length reads `--dur-base`, six steps, one under reduce | A paragraph of explanation with no live example: motion is not shown by text |
| Colour, ground and line transitions (26 declarations) stay as paint; the owner's decision, 2026-12-01 | One element at a time, 120 ms, no layout | Moving each onto the opacity of an overlay layer: a pseudo-element on 15 components, and a text colour cannot be done that way |
| The theme card's inset `box-shadow` stays; the owner's decision | A hard 2px line, no blur, on the one row just checked, inside a rectangle its ground already repaints | A `transform: scaleX` strip on a pseudo-element: more parts for no measured gain |
| The loop period is a token, `--loop-period: 1.4s`, off the duration ladder and not redefined under reduce; the owner's decision | A literal in a component is a defect by the stage's rule; the period is not a duration step, and under reduce the loop is replaced, so the reduce block need not touch it. Read by the skeleton only | A third step on the duration ladder |
| No safety net on `*`; the owner's decision | The sweep is green without it, and the net as written (1ms on animations) would turn any future loop into flicker and hide a literal from the Step 6 and Stage 12 checks | Placing it as the last guard for Stage 12 |

### Step 6: verification and close

| Decision | Why | Rejected |
|---|---|---|
| The head action returns only after the selection bar has left: its place at once, its ink after `--dur-base` (a delayed `visibility` from an `@starting-style` hidden pose, scoped to a checkbox in focus or under the pointer) | The Stage 12 reader found two primary actions standing together for 240 ms while the bar faded; the shell forbids it "even for a frame". 0 frames with both, measured | A delayed `display` (Chromium shows the element for the whole delay); an `@starting-style` for every page load (the primary action would wait 240 ms on arrival); dropping the bar's exit motion |
| `--move-sm` taken out of `tokens.css`; born with C4's or C7's state | No reader in the system; the stand's demo is not a reader. The rule that kept `--dur-slow` out | Keeping it declared for a future reader |
| S2 has no motion: each phase step is its own document; a live advance is backlog A11-13 | Fork A; the STATUS job on 2.2 is done by the skeleton loop | Animating a step change no page draws |
| The motion rule written in `architecture.md` (an eighth kind of new), `architecture.html` and `design/system/CLAUDE.md` (line 8, the blank line removed to stay within ten); motion by script and `@view-transition` named as forbidden | The reader could not find it; Stage 12 is where twenty screens would each bring a duration | A note in `motion.md` only |
| `motion.md` section 8, the screen slice, built mechanically from the 37 pages of the registry | Stage 12 asks by screen; a slice written by hand drifts from the pages | Per-flow lists |

### Stage 11 closed (2026-12-02): what carries forward

The stage in one paragraph: motion lives in the system, never on a screen. 41 moments were named
from two corpora, each with one of three jobs; motion went only onto states that existed. Three
durations, all tokens (`--dur-fast` 120ms, `--dur-base` 240ms, `--loop-period` 1.4s), four curves
(`--ease-standard`, `--ease-enter`, `--ease-exit`, `--ease-loop`) and one distance (`--move-md`).
Less motion is a token override, proved on 92 pages; no safety net on `*`. One movement travels:
C1, the selection bar. 13 moments wait for a state (backlog A11-1 to A11-13). Commits: d7c2934
(Step 1), 04a11b9 (Step 2), 0185a23 and 8ef87ca (Step 3), faf138c (Step 4), 8d958d4 (Step 5),
ae44dd3 (Step 6).

Technical facts the next stage needs, each learned by measuring in this stage:

| Fact | Where it bit | What to do |
|---|---|---|
| `@starting-style` cascades like any rule: a starting pose on the component's base selector is outranked by the more specific shown-state rule, and the entry never animates | C1, Step 4: the bar appeared with no movement until the starting pose moved under the trigger selector | Put the starting pose under the same selector as the shown state |
| A transition takes the timing of the state it goes TO | C1: the enter curve sits on the shown rule, the exit curve on the hidden one | Write the curve on the destination state |
| An element leaving `display: none` has no style to transition from; a delayed `display` does not hold (Chromium shows the element for the whole delay) | the head action, Step 6 | Use an `@starting-style` hidden pose plus a delayed `visibility`, scoped so it does not fire on page load |
| `@starting-style` also fires on page load | the first try of the head action fix waited 240 ms on every load | Scope it to an interaction (here a checkbox in focus or under the pointer; Safari does not focus a clicked checkbox) |
| A transition with no curve renders the browser's `ease`, even on a 0s step | the head action's `visibility` step | Name a token curve on every entry of a transition list |
| A transition list cannot be appended to: a second `transition` on a `.btn` replaces the button's own list | the head action is a `.btn` | Repeat the component's list and say so in a comment; the screen never does this |
| A screenshot in headless Chromium waits for the main thread | the "script busy" demo on `motion.html` could not be captured mid-block | The compositor claim is shown live, not as a frame |
| The detector's "em-dash" count includes the `--` of token names | `motion.html` (164) | Grep the character U+2014 itself; the detector count is not evidence |

What the instruments taught: the computed-style sweep confirms numbers but cannot see a missing
rule; Codex reads what is written and counted a stand demo as a token's reader; the clean-context
reader, asked the next stage's question, found the one real defect (two primary actions during
the bar's exit). Keep all three; none replaces another.


## Stage 12 - Rollout

### Step 1: the estimate and the debts closed before any fanout (2026-12-02)

**The estimate.** The product is 20 screens and 37 pages; 24 pages were in colour, 13 are rolled
out here: 1.1, 1.0 and 1.2 (auth), 3.3 Connect Intercom, 3.6 Source manage, 7.1 Plan and limits,
7.3 Profile, 8.0 to 8.2, 9.0 to 9.2. All 13 are MVP (K = N): `sitemap.md` carries no MVP or LATER
mark on a node, and line 382 says the deferred jobs got no node, so every node with a grey page
is in scope. One round, three batches cut by flow and role: (1) Flow 1 remainder (3.3, 3.6) and
the account sections (7.1, 7.3), the contract gate, all in the app shell; (2) auth, with the three
error states below; (3) legal (9.x) and system (8.x). Out of the rollout, no grey page: 8.3
Cookie consent and 8.4 Toast; a separate 03b + 04 pass if the owner wants them (cookie consent is
GDPR, day one by `CLAUDE.md`).

**The three lists.** "Control without a form" (`census.md`): 0 open. "Needs a state"
(`motion.md`): 13 rows, all in the backlog with a reason (owner, 2026-11-28); A11-7 and A11-9
touch rollout pages and stay deferred: the agents draw what the grey draws. The backlog: 30 rows
meet the rollout; all decided by the owner ("as recommended") and closed in `backlog.md`, except
B-11 (withdrawn on verification, below), B-15 (closed in part) and B-32 (an owner fact).

**What the owner decided, and why.**

| Row | Decision | Why |
|---|---|---|
| Fonts | The typeface loads once, the first `@import` of `design/system/index.css`; the three head lines left all 24 colour screens | The contract forbids a typeface named on a screen; 24 copies would have become 37. One line to change the font |
| B-31 | The rule follows the file: the screen section row in `microcopy.md` is the current edition, the logs are history; the sections of the 13 pages brought up to date from the grey | The sections were the Voice Step 1 snapshot, so an agent reading them would have taken a pre-rewrite edition (3.3 "Retry authorization" against "Try again") |
| B-05, B-18, B-19, B-20 | Three auth state pages the grey never drew (`auth-error`, `auth-sso-error`, `auth-reset-expired`), four error strings written by `voice.md`, `.notice--error` in the card, `.auth-title` on the page `h1` | IA names the states; a missing state in the grey is named aloud and fixed in the colour copy. A third page (the SSO failure) was added to the two proposed: IA names it as its own case |
| B-08, S6-1, S6-2 | 3.6's confirm stays inline (`.src-confirm`, one-off); the destructive action that is the confirm is the plain filled `.btn`; a new atom `.section-note` (3.6 twice, 7.1) | As drawn; calm: no danger tone on a button, the words say what is lost; two screens make a component |
| B-13 to B-16 | 7.1 from parts that exist: `.acct-row`, a `.provlist` form, the meter as a one-off in its drawn form only, `.actionbar` closing a panel | No new component for one screen; near-limit and over-limit stay open, IA states with no grey page |
| B-10, B-21, B-22 | `.breadcrumb` on 9.x, `.legal-title` on the 6.4 title step, the 0.0 footer lifted into a component `site-footer` (full and compact forms) | One class for one job; no new value; the second occurrence makes a component |
| B-24 | The 10px micro step stays | A change of value on every screen the owner chose not to make |
| B-28, B-09, B-30 | `.state` unchanged on 8.x; "Sections" for the one navigation; "Log out", IA synced | |
| B-32 | 9.2 says "planned" with no year; the year stays `[?]` | No source in `research/`; the grey said year 2, `CLAUDE.md` year 1 |

**Withdrawn on verification.** B-11, the phase strip's placement: the rule proposed at Step 1
("under the breadcrumb, otherwise under the app bar") claimed every colour screen already stood
that way; reading the markup showed 2.1 and 2.2 put the strip after the scope line. The rule was
not written, the row stays open, and none of the 13 pages carries a strip. The Step 1 report
also said 3.3 draws a step indicator: its header comment names one, its markup has none.

**Found by the input gate, not in any list.** `design/_nav.js` labelled the auth states with the
wrong nodes (sign up as 1.1); corrected. A stray screenshot `legal-1600.png` sat in
`design/system/components/`; removed. 7.2 in colour links its account siblings to `wireframes/`;
those links move to `design/` when 7.1 and 7.3 are registered.

**What B-31 leaves for later.** Only the sections of the 13 rollout pages (and A, B) were brought to
the current edition. The rows of the 24 colour pages are still the Voice Step 1 snapshot, and the
intro of `microcopy.md` says so (for example 7.2 reads "redacted on ingest" there and "scrubbed on
ingest" on the screen). They are brought up to date at Step 6, the reconcile, or the file stays
half a source.

**Decided while landing it (the system side, a subagent; checked by the lead).**
- The seat meter's fill reads `--text-secondary`, not `--line-strong`: measured on the raised
  track, `--line-strong` gives 1.56 (dark) and 2.65 (light), so the bar would not read; the
  secondary ink gives 4.73 and 5.31. Still a neutral role, and the full form changes only the width.
- `.site-footer` stands on its own and no longer rides on `.appfoot`, so 0.0 leaves the app-footer
  count (21 to 20). 0.0 moved by 0 pixels at 360 and 1280 in both themes. No hover fade on its
  links: a fade would be a new moment, and a moment needs its row in `motion.md` first.
- `.section-note` reads `--type-xs`, 12.5px against the grey's 12px, the same step as `.acct-row-d`.
- 53 components now (18 atoms, 22 molecules, 13 organisms).

**Open for Step 2, found while landing it.** On 9.x the breadcrumb is Home, Legal, page, and
"Legal" is plain text (there is no Legal node). The breadcrumb's narrow form shows the parent, so
at 360 the back form would point at a crumb that is not a link. The contract has to say which:
"Legal" becomes a link to a node that does not exist, or the 9.x chain drops it.

### Step 2: the rollout file and the subagent contract (2026-12-03)

`design/kit/docs/rollout.md`, six sections: the estimate for all 40 pages with the IA node of each
(the one place the page to node link is written down; Stage 13 reads it), the 16 pages with the
values each agent is given, the batches, the canonical data, the contract in the session language,
the additions log (A-1 to A-10, the Step 1 additions, each with why the Stage 07 inventory did not
see it) and an empty "Questions from subagents". Shown whole on `design/overview.html#rollout`
(a `NAV_SECTIONS` entry); the hub's chrome got the few rules a rendered md needs (`.ov-h3`,
`.ov-h4`, `.ov-md`), in `_panel.css`, on `--pf-*`.

**Decided at this step, and why.**

| Question | Decision | Why |
|---|---|---|
| The 9.x breadcrumb ("Legal" was plain text) | The chain is Home › page; "Legal" is dropped. Synced: `ia/docs/pages/legal.md` (items 2 and D), `ia/legal.html` (callout, both mockups, D), `microcopy.md` section 9, the live example on `kit/motion.html`. The grey keeps the old chain (frozen), named aloud in the contract as a known difference | No Legal node exists, so the middle step had no page behind it; the breadcrumb's narrow form shows the parent, and would have pointed at it. A link to a page that does not exist was the other option, and it is worse. Two items, both with a URL, is also the BreadcrumbList block D asks for. Recommended, not asked: one line to revert if the owner wants a Legal hub instead |
| The 9.x title and description | Synced back from the grey heads into `legal.md` block A (a table) and `ia/legal.html` | SEO copy belongs to the IA node; the three descriptions lived only in the grey `<head>`, so an agent told "SEO copy from the node" would not have found them. The IA page said "Security & GDPR"; the grey and now both say "Security and GDPR" |
| robots on the 16 pages | The value of the page's IA node: auth `noindex, nofollow`, sources and account `noindex, follow`, system `noindex`, legal `index, follow` | The source wins. The 24 colour screens carry `noindex, nofollow` everywhere except 0.0; that mismatch is Step 6's, not a reason to copy it into 16 more pages |
| title on the noindex pages | `Sift - <node> <name> (in colour)`; a state page keeps its base page's title | No IA node of the 16 gives a title except 9.x; the colour screens already use this form (18 of 23 spell "colour", 5 "color") |
| Fonts | The contract forbids any font link or preconnect on a page | The typeface is the first `@import` of `system/index.css` since Step 1 |
| The example screen | `design/evidence.html`, one for the stage, for the head, the panel wrapper and the closing script only | The only assembled screen built from the finished system with no `wireframes/` link in its body and no stale `kit.css` line; 7.2 and 3.0 still link the grey, which an agent would copy |
| Links to pages not yet built | An agent links to the `design/` name; the parent moves the grey links of the already-coloured screens after each batch's gate (a table in section 2) | 26 links on 6 colour screens point at `wireframes/` today because their targets were grey; a batch that waited for its targets would wait for batch 3 |
| The self-check | Written as four commands in the contract, tried on 3.2, 5.0, 7.2 and 0.0 before it was handed out: 0 on the first three. 0.0 gives one `px`, in its header comment ("36px") | The instrument is mechanical, so the contract tells an agent to keep those words out of its comment too. The 0.0 hit is Step 6's to reword |

**Found on the way, left for Step 6.** 0.0 in colour has no `<meta name="description">`, though
`home.md` block A gives one (147 characters); the grey 0.0 has none either. The robots mismatch
above.

### Step 3: batch 1 and the contract gate (2026-12-03)

Four agents (Sonnet, one page each, the contract read from `rollout.md` section 4, not retold).
Three pages accepted (3.6, 7.1, 7.3); 3.3 stopped on an order and wrote nothing to `design/`, which
is the contract working: the agent did not draw the three classes it lacked. The gate, the
roll-calls and the 16 questions are in `rollout.md` sections 6 and 7.

**Contract defects fixed in the wording before batch 2.** (1) "tab Account": the header has three
tabs, so an account page has no current header tab, only the bottom one. (2) robots and title come
from row 1b, not from the example, whose `noindex, nofollow` three agents had to argue past. (3) A
page is the state its grey draws (3.3 draws auth-failed). None of the three produced a wrong page;
each cost an agent a guess.

**Found by the gate, missed by the Step 1 debt list.** The OAuth scope list was a one-off in the
Stage 07 inventory and never declared; the 3.3 panel has no inventory row at all. The Step 1 list was
read from the backlog, and neither was ever a backlog row.

**`/impeccable critique`, two isolated assessments** (A, a design review; B, the detector and the
screenshots; no live overlay, a local server is refused). Every finding re-read against the file:

| Finding | Verdict |
|---|---|
| A: the disconnect is a filled teal button, a destructive action in the primary colour | Withdrawn on verification: the owner's S6-2 (Step 1), "no danger tone on a button, the words say what is lost" |
| A: the confirm is open on arrival | Withdrawn: the grey draws it open; the toggle is C8, waiting on A11-7 (deferred by the owner) |
| A: the full seat meter is grey and hidden from assistive technology | Withdrawn: the owner's B-15, the width changes and the words carry the state; the label is real text |
| A: Log out stands in the form's action bar | Withdrawn: drawn so in the grey (`account-profile.html:56`) |
| A: the password field is prefilled | Kept as a question (Q-8): the grey's masked value |
| A: "renews 1 September 2026" reads lapsed | Withdrawn: the prototype's today is August 2026 (canonical data) |
| A: 7.1 and 7.3 carry `data-node="7.0"` | Withdrawn: the registry files them as pages of 7.0 |
| B: flat type hierarchy on 3.6 (h1 = h2 = body = 16px) | Withdrawn: measured h1 24px at 1280 and 22px at 360, h2 the 10px section eyebrow |
| B: dim section labels and footer in dark | Withdrawn: every text run measured, ink times opacity, none under 4.5 |
| B: the brand span reads rgb(0,0,0) | Withdrawn: the same on the accepted 3.0 and 7.2, the detector's unresolved colour |
| B: the head-to-content gap differs, 3.6 against 7.x | Withdrawn: measured 36 from the bar to the h1 on all six pages compared; 3.6's extra 24 is the section heading's own margin |

Batch score from A: 24/36 (heuristic 9 not applicable). Kept for the owner: A's question whether a
disconnect confirm should name what cites the source (themes, briefs); that is a new block, so IA,
not the rollout.

**The owner's answers ("as you recommend") and the end of batch 1.**

| Question | Decided | Rejected, and why |
|---|---|---|
| The 3.3 order: the authorize panel | A component, `panel` (level 3, `components/panel.css`, `kit/panel.html`, registry, inventory row, `@import` after the form). `.src-confirm` left `one-off.css` and 3.6 wears `.panel`; the 3.6 `.app` renders byte-identical at 360 and 1280 in both themes. One padding, 16px: the grey drew 16 on 3.6 and 18 on 3.3 | Two one-offs (`.src-panel` beside `.src-confirm`): the same anatomy under two names is how the Stage 07 inventory missed it |
| The scope list | One-off on 3.3 (`.src-scopes`, `.src-scope-ic`); the mark is `i-check`, secondary ink | An empty square as the grey draws it: a placeholder, not a glyph |
| Node numbers in the account nav | None; the microcopy row says so | Numbers as the grey draws them: prototype labels, and the panel already shows the node |

A NEW agent (Sonnet) built 3.3 with the same contract plus "the component is now in the system": no
order, gate 0 everywhere, 18 text runs all in `microcopy.md`, 360 = 360, no contrast run under its
floor, 0 console errors, R1 to R9 kept. Registered (`_nav.js`: 3.3 `colour`); the three "Connect"
links moved onto `design/`. Batch 1 closed: N 4 = M 4, K 0.

**3.3 critique, two isolated assessments.** A (design review, Opus): 24/36, heuristic 7 not
applicable. B (detector, Sonnet, a static run): the same two false positives as batch 1 (the brand
colour, a flat hierarchy; h1 measured 24px at 1280, 22px at 360).

| Finding | Verdict |
|---|---|
| A, B: the panel fills the column while the notice and the note stop at the measure | Kept for the owner. The panel takes its column by design (`panel.html`), as on 3.6; the notice's measure is Stage 10's. The 3.3 width row says "form measure" |
| A: the error notice is not announced (no `role`) | Real and system-wide: `notice.html` has no rule, no colour notice has a role. Backlog R12-4 |
| A: decorative shell icons are not hidden from assistive technology | Real and system-wide: `kit/shell.html`. Backlog R12-5 |
| A: "When you continue" over a "Try again" button | Kept for the owner as text: both lines are `microcopy.md`'s and the grey's |
| A: "Scrub names and email addresses" is a promise, not a permission, under "will be allowed to" | Kept for the owner as IA and text (`sources.md`, microcopy) |
| A: no way out of a repeated failure; PII said three times | Kept for the owner as IA, low |
| A: the ghost button's edge competes with the panel's in dark | Withdrawn: the control line is the identifying role (Stage 08 Step 4), and the grey places Back below |
| B: uneven rhythm, 14 between notice and panel against a larger gap above | Withdrawn: measured, the notice keeps 14 above and below on all six colour screens that carry one |
| B: "Back to sources" alone below the panel; a rule under the last scope line | Withdrawn: both drawn so in the grey |


### Step 4, batch 2: auth (2026-12-03)

One agent (Sonnet) built the screen 1.0 Auth with its six pages, three of them states the grey
never drew. The contract gate is 0 on all six; the B-19 gate item holds (the error notice inside the
card reads 5.34 in dark and 5.66 in light, ink times opacity). The roll-call and the checks are in
`rollout.md` section 7, the seven questions (Q-20 to Q-26) in section 6.

**Fixed in the system at the gate.** `.public-main` did not take `flex: 1` inside `.app`, though the
grey gives it to every main, so the 1.x footer stood 67px above the window at 1280. One selector in
`screen-shell.css`; 0.0 and 6.4 moved by 0 px, proved by `.app` screenshots at 360 and 1280 in both
themes. A first proof run showed one difference on 6.4 at 360 light; a rerun with the old rule in
place showed it was the screenshot, not the page.

**`/impeccable critique`, two isolated assessments.** A (design review, Opus): 29/40, all ten
heuristics apply. B (the detector, Sonnet, static, plus the screenshots). Every finding re-read
against the file or measured:

| Finding | Who | Verdict |
|---|---|---|
| "Forgot password" is louder than its label (14px primary ink beside a 12px secondary label) and its target is 21px | A, B, and the agent's order | Real; one decision with Q-20, backlog R12-6, for the owner |
| The expired reset notice says "the form above", which a person arriving from the email does not have; the set-new form stays live under it | A (high) | Kept for the owner: the page draws the grey's three stacked steps, so the form is above here; the product's expired state is IA (R12-9) |
| A link inside a sentence is told apart by colour alone | A | Real and system-wide, measured 2.81:1 between the inks in dark: R12-7, Step 5 |
| The password rule lives only in the placeholder | A | Real, the grey draws it so: R12-8, low |
| No consent line on sign up, no busy state, no SSO help, no resend | A | IA, not the rollout: R12-9, for the owner after the handoff |
| The compact footer's gap after the last dot is wider | A | Real, small: R12-10 |
| The footer floats above the bottom of a short page | A, B | Real; fixed in the system above |
| Two fills on 1.2 | the agent | Kept for the owner (Q-21) |
| The step h2 headings on 1.2 are the size of the h1 (17px; the detector's flat hierarchy) | B | Withdrawn: one class for the card title at every level is B-20's decision, written in `auth-card.css`; the grey drew the step heading smaller, said aloud here |
| The notice text reads about 4:1 | B | Withdrawn on measurement: 5.34 and 5.66 |
| The field error sits tight above the button | B | Withdrawn on measurement: 18 against the 14 between fields |
| The step label stands in a different place on step 1 | A | Withdrawn: drawn so in the grey |
| "Check your inbox" is a box inside a card | A | Withdrawn: the grey's `wf-auth-sent`, the auth card's sent form |
| The error is not focused and not announced alike | A | Folded into R12-4: two of the eight notices now carry `role="alert"`, added by the agent |
| The brand span reads rgb(0,0,0) | B | Withdrawn: the detector's unresolved colour, as in batch 1 |
| The three states are missing from the panel | A | Expected: registration waits on the gate |

**The owner's answers ("as you recommend", 2026-12-04) and the end of batch 2.** Five questions
were open: two from this batch and three from batch 1.

| Question | Decided | Rejected, and why |
|---|---|---|
| Q-20, R12-6: the trailing link of the password label | A part of the field label, `.field-label-link` in `field-label.css`: the label's 12px and secondary ink, `--size-target` tall, the primary ink on hover, faded as `.link--muted` (R11) on the existing tokens. Shown on `field-label.html` (which now carries a real `label` with `for`), `field.html`, `form.html` and `kit.html`; inventory register row, kit registry states line, A-14. A NEW agent rebuilt 1.1, 1.1 error and 1.1 SSO error: gate 0, no order, the link 44px, the row 44, label to field 13, exactly the grey's numbers | `.link--action`: its permanent underline and 12px secondary ink are a text action's, not a label's shortcut, and the agent was right to call taking it an undeclared variant. `.link--muted` as `field-label.html` drew it: the right ink and no target. `.link` with a padding on the page: appearance written on a screen |
| Q-21: two fills on 1.2 | R1 counts per step card on 1.2, as it counts per section on 0.0: the page stacks three moments of one flow, and the product shows one at a time. Written into R1 (`architecture.md`, `architecture.html`), the Limits of `button.html`, and new Limits on `auth-card.html` (R1 now names the auth card). The pages do not change | Ghosting the step 3 button: the page would then show no primary action for the moment a person actually lands on from the email |
| The expired line "the form above" (critique A, high) | Kept in the rollout: on 1.2 expired the form is above, because the page draws the grey's three steps. The product's expired state (a "Send a new link" action in place of the step 3 form) stays IA work in R12-9 | Rewriting the line now: a text change with no IA behind it, and a page that no longer matches the grey |
| Batch 1: the panel against the measure on 3.3 | The panel stops at the measure: `max-width: var(--container-text)` read on its own `--type-xs` face, because a ch is the width of the element's own face and the notice's 52ch is a 12.5px 52ch; at 14px the panel stopped at 459 against the notice's 410. Now both end at 410 (684px from the left at 1280); nothing inside inherits the size. 3.3 and 3.6 `.app` screenshots byte-identical at 360 in both themes; at 1280 3.6's confirm is 410 wide and its action bar keeps the wide form (it queries the page column). `panel.html`, inventory, `responsive.md` measure rows | Leaving the panel full width (984px at 1280): three right edges in a row and a lone button in an empty frame. A query on the panel: a width rule where a measure answers |
| Batch 1: the two 3.3 lines ("Scrub names..." under "will be allowed to"; "When you continue" over "Try again") | Kept in the rollout, both are `microcopy.md`'s and the grey's; backlog R12-11 for Stage 13, IA and voice, the scope line before a customer sees the product: it is where a person consents under GDPR | Editing `microcopy.md` inside the rollout: the rollout dresses, it does not rewrite text the voice stage owns |

The second agent left the email empty on the two error states where the first had filled it (Q-24):
one contract, one `auth.md`, two readings, so the gap is the document's. Not critiqued again: the
rebuild changed the label row and the email value only, both measured above; the batch 2 critique
stands for the rest of the screen.

Registered: 1.0 `colour` with six states in `design/_nav.js`; the five links of `index.html` to the
grey 1.x moved onto `design/`. Coverage map 14 in colour, 6 grey. Batch 2 closed: N 6 = M 6, K 0.


### Step 4, batch 3: public and system (2026-12-04)

Six agents (Sonnet), one screen each, in parallel. Five built their page; 8.2 Maintenance stopped on
an order (the state glyph, Q-27; the notice inside the state block, Q-28) and wrote nothing. The
contract gate is 0 on all five; the legal prose is the grey's verbatim but for the owner's SOC 2
lines. The roll-call and the checks are in `rollout.md` section 7, the questions Q-27 to Q-36 in
section 6.

**Fixed in the system at the gate.** A lone state block was centred only in `.appmain`; 8.1 stands in
`.public-main` and its block stood at the top of the canvas. One selector in `screen-shell.css`,
which matches only 8.1 (and 8.2 when built): 74 above and 359 below became 212 and 222 at 1280.

**`/impeccable critique`, two isolated assessments.** A (design review, Opus): 26/36, heuristic 5
does not apply. B (the detector, Sonnet, plus ten screenshots). Every finding re-read or measured:

| Finding | Who | Verdict |
|---|---|---|
| The breadcrumb on 9.x: 22px right of the title (16 at 360), the title on its hairline, and at 360 it collapses to "Home" | A, B, and the parent's measure | Real; Q-33 for the owner. Measured: inside the column its query meets 328px, so the narrow form fires at a 360 window. A trial copy with the crumb in the frame (deleted after) put the crumb text, the title and the brand on one line, 274px at 1280 and 16 at 360, with 34px under the crumb |
| No way back to cookie consent | A | Real, upstream in IA and the grey: R12-12, high, compliance |
| "Try again" on 8.1 leaves for 2.0 | A | Real, drawn so in the grey: R12-13, low |
| The SEO head of 9.x lacks hreflang, OG and JSON-LD | A | Real against `legal.md`; the contract excluded them because the grey has none: R12-16, the handoff |
| 8.0 and 8.1 narrate their buttons; "we are looking into it"; the footer's EU claim; "Privacy policy" against "Privacy Policy" | A | Real, text: R12-14, Stage 13 |
| No current section in the contents rail | A | Real, small: R12-15 |
| Two documents still call 9.x grey (`public-bar.html`, the `breadcrumb.css` header) | A | Real; corrected when 9.x is registered |
| The meta line runs into the intro at 360 | A, B | Withdrawn on measurement: 0px in the grey too; the 18px at 1280 is the rail's margin |
| The app ends above the window at 360 | A (unverified) | Withdrawn: the stand sets `.app { min-height: 0 }` at narrow widths (`_panel.css:116`), on every screen; prototype chrome |
| Flat type hierarchy on 9.x (16, 16, 16) | B (detector) | Withdrawn on measurement: title 29, section 17, body 14.5 at 1280; the detector reads sizes without the system's css. The 17 to 14.5 step (1.17) is the system's scale, not the page's |
| The brand reads rgb(0,0,0) | B (detector) | Withdrawn, as batches 1 and 2 |
| Footer and "Last updated" contrast looks weak | B | Withdrawn on measurement: no run under its floor |
| The footer columns' rows do not line up, 44px apart | B | Withdrawn: each link holds a 44px target by the rule; the columns hold different counts |
| 404 and 500 headers differ | B | Withdrawn: 8.0 is in the app shell, 8.1 under the public bar, as 1b and R8 say |

**The owner's answers ("as you recommend") and the second round.** Q-27: `i-alert` stays on 8.0 and
8.1, and the sprite gained `i-clock` for 8.2's planned wait (A-15; one line on every colour screen
that carries the sprite, 37 pages). Q-28: the notice stands inside the centred state block as its
optional note zone, 8.2 only, with no css (A-16); it is written as a zone on `state.html` and a When
line on `notice.html`, not under Limits, because Limits carry the usage rules only. Q-33: the
breadcrumb stands in the frame, between the public bar and the main, never in a column. Rejected:
a margin rule for the notice inside the block, since the trial measured it as the grey draws it
without one. Four new agents built 8.2 and rebuilt 9.0 to 9.2 with no order; all four passed every
check (`rollout.md` section 7). Batch 3 registered, the seven grey legal links moved: 20 screens in
colour, 0 grey, and no screen body links into `wireframes/`.

**The second critique** (the same two instruments, on 8.2 and on what changed on 9.x). A: 8.2 scores
2 to 4 per heuristic, two do not apply. Every finding re-measured or re-read:

| Finding | Who | Verdict |
|---|---|---|
| The 8.2 notice repeats the body ("back shortly" four ways); only "nothing to do on your end" is a second claim | A | Real, text: added to R12-14, Stage 13 |
| 8.2 gives no expected-back time, which IA asks for "where known" (`system.md:30`); its one exit reloads the page | A | Real, upstream: R12-17, `[?]` until a source names the time |
| The 9.x bar names the page a third time and a parent (Legal) the crumb skips | A | Real, text: added to R12-14 |
| Gaps inside the 8.2 block: 28 above the notice, 34 below, against 13 and 14 between the other zones | A | Kept as measured: the notice keeps its own margin, the owner's choice at Q-28; reopened only by the owner |
| No gap between the meta line and the intro at 360 | A, B | Withdrawn again, as in the first round: 0px in the grey too |
| A strip under the 8.2 footer at 360 | B | Withdrawn on measurement: the stand's `.app { min-height: 0 }` (`_panel.css:116`); 8.1 shows the same |
| Flat type hierarchy on 9.x; the brand rgb(0,0,0); the footer's uneven columns | B (detector) | Withdrawn, as in the first round |

**The acceptance instruments moved into the repo,** `scripts/rollout/` (gate, browser, text, legal
prose, hub). They lived in the session's scratch folder through batches 1 to 3; a cleared scratch
would have left the next batch to rebuild its own gate, and a gate rebuilt per batch is not the
same gate. The scripts are the same ones, with paths taken from the repo instead of the machine and
the screenshots sent to a temp folder.

### Step 5: the census over the whole product (2026-12-05)

The Stage 08 control census, the third time and the first over the complete product: the 40 colour
pages and the 37 wireframes, each at 360 and 1440. The numbers and the three lists are in
`design/kit/docs/census.md`; the summary in `rollout.md`, section 7.

| Decision | Why | Rejected |
|---|---|---|
| The instrument lives in the repo, `scripts/rollout/census.js` and `census-fold.js` | The Stage 08 scripts lived in a scratch folder, so the Step 6 report could not say why Step 1 had missed the large buttons. A census that cannot be rerun cannot be compared with the next one | Rebuilding the script per measurement |
| The grey half measured page by page as well as read from the VARIANTS column | The column lists forms, not pages; comparing each grey page's controls with its colour page found the one control that stood in colour without the grey (3.5 "Connect"), which a list of forms cannot show | The column alone, as the pack names it |
| The register's Screens column is measured, and the counts it replaced are not kept beside it | Two editions of one count is how the register drifted: three rows said more than either corpus (phase strip on 3.3, toolbar on 3.0, 5.0 and 6.0, form on no colour screen). The old counts stay in git and in the pages' History tabs | Appending the measured count to the old prose |
| Pages counted by the component's own root class where its file also holds a shared part | `app-header.css` declares the brand, which the public bar wears too; counting any class of the file put the app header on 40 pages instead of 27. The class counted is named in the cell | Counting any class of the file |
| `.sprite` withdrawn from list 3 | Worn on every page, by the sprite outside the canvas the instrument reads | Reporting it dead |
| Every "stands on" line rewritten from the census in one pass: the component file headers and the "Where it stands" sections of the component and pattern pages, each page with a History row | The batch 3 log listed the stale ones found on the way and deferred them here; fixing them one by one from memory would have been the same drift | Fixing only the lines named in the batch 3 log |

Waiting for the owner: list 1 (one form for a link inside a sentence, R12-7), list 2 (3.5's extra card),
list 3 (`.link--muted`, `.redacted`, a rule for `.bc-sep`), and the backlog rows set for this step
(R12-3, R12-4, R12-5, R12-10, R12-15). Added: R12-18 (whether a connected source stays under
"Available to connect", IA).

### Step 5: the owner's decisions, applied (2026-12-07)

"As you recommend" on all of the above. The table and the roll-call are in `rollout.md`, section 7,
Step 5; the measurement after them in `census.md`, last section.

| Decision | Why | Rejected |
|---|---|---|
| `.link` underlined at rest, no hover change (R12-7) | One job, two forms: the 36 in-prose anchors already carried the browser underline, the 14 `.link` did not, and colour alone told `.link` from its sentence at 2.81:1 in dark. The underline is the non-colour cue 1.4.1 asks for | A darker ink, which keeps colour as the only cue; underline on hover only, which is what failed |
| `.link--muted` and `.redacted` removed, all their parts at once (rule, kit specimens, register, kit nav and overview) | Worn by no page of the finished product; B-06 had set the condition for `.redacted` at Stage 08 and 5.1 met it | Keeping `.link--muted` "for a link outside any component": no such link exists, and a variant with no screen is a guess |
| `.bc-sep` gets its rule (`.breadcrumb .bc-sep, .breadcrumb [aria-current]`), and the gate strips comments | The class was worn on 12 crumbs and named only in a comment, which the gate read as a declaration; the 26 spans are all separators or the current page, so nothing moves | Taking the class out of the markup: the narrow form and the kit describe the separators by it |
| The pages that had to change were rebuilt by NEW agents under the contract, seven in parallel: 3.3, 3.5, 7.1, 7.2, 9.0 to 9.2. 3.5 and 7.2, Stage 07 pages, entered 1b first | A hand edit makes a page the only one the contract never built. Diffed against the pages they replaced: the same text and markup but for the decided changes, plus, on 7.2, the grey's h1 and no identity block, which the Stage 07 page had added | Editing the attributes in place |
| `aria-hidden` on the shell glyphs carried onto the other 33 pages by script, one attribute per tag, proved by applying the same script to the pre-change copy (0 residual lines) | The batch 3 precedent (`i-clock`): an attribute that renders nothing, on markup the shell owns; 33 agent runs for it would cost more than they prove | 33 rebuilds |
| The compact footer's word at the start of its box (R12-10); `aria-current` on the footer link to the current legal page, no style (R12-15) | Measured gaps 6.0 everywhere after (was 11.9 before "Terms"); the footer is not the page's navigation, so the current link is not drawn | Centring the dots between boxes; drawing the current footer link |
| The legal rail's current section left to the handoff | It needs a script, and the prototype carries none | A CSS-only scroll-spy |

Open: R12-18 (IA, Stage 13); the stale `microcopy.md` rows the rebuild agents met (Q-38, Q-42, Q-43)
go to Step 6 with B-31.


### Step 6: the reconcile (2026-12-15)

The registry, the coverage map, the heads and the text brought to one account of the finished
product; the numbers are in `rollout.md` section 7, "Step 6, the reconcile". Four agents (Sonnet)
drafted the `microcopy.md` sections into scratch files, one group of sections each; the parent
spliced them, checked every page and owns the result.

| Decision | Why | Rejected |
|---|---|---|
| A third state on the coverage map, `out`: 8.3 and 8.4 as dotted tiles with the reason, plain text in the panel tree, counted in the counter | The stage promises "nothing got lost", not "everything is green": a node deliberately not built has to stay visible with its reason and a number | Leaving them off the map (a missing row lies the same way a false green one does); drawing them grey (grey means "waits for the rollout", which they do not) |
| robots on 20 Stage 07 pages and the 0.0 title and description set by script from the IA node, one attribute per page | Head metadata renders nothing, and the Step 5 precedent (`aria-hidden` on 33 pages) already set that 20 agent runs for an attribute prove less than a script applied and diffed. The source wins (CLAUDE.md): the node says `noindex, follow` or `noindex`, the pages said `noindex, nofollow` | Rebuilding 20 pages by agents; leaving the mismatch Step 2 named |
| `textcheck.js` rewritten (every text node, the sections only, a label and its value checked by part) instead of keeping the "as rendered" rows two agents added to satisfy the old one | A row written for an instrument is not a string of the product; the gap was the instrument's (bare `div` and `footer` text never read, the logs read as a source) | Keeping the two rows; an allowlist |
| The 0.0 SEO copy stays out of `microcopy.md`; section 0 points at `home.md` | CLAUDE.md: SEO copy belongs to the IA node. The 5 runs where the page and `home.md` differ stay as misses until the owner decides Q-44 | Copying the page's H2s into microcopy rows, which would make two editions of one line |
| A colour string that differs from its grey with no recorded reason goes into the row as the page shows it and into the questions (Q-45, Q-46) | The row is the current edition of what the product shows; the difference is a decision, not a reconcile | Silently taking either side |
| `voice.html` gets one sentence on the current edition, not a rendered copy of the rows | The page shows the rules and the divergences, and links the file; the rows themselves have no section on it | Rendering 700 lines of rows into the page |

**The owner's answers (2026-12-15, "as you recommend").**

| Question | Decision | Why | Rejected |
|---|---|---|---|
| Q-44, the 0.0 SEO copy | `home.md` blocks B and C and `ia/home.html` (SEO block, the mockup's headings) synced from the page; the differentiator and the final CTA keep no H2. Then, on the owner's "fix it and make it better", the IA defect under it: `home.md` Content blocks, Components and Adaptive rewritten to the page's composition by block bank row, `ia/home.html` spec table and both mockups redrawn (four tiers, the FAQ, the data links, a one-column hero) | The page is the newer edition: its composition was rebuilt on the block bank (`blocks.md` Type 1) in August 2026, and CLAUDE.md says SEO copy is synced back into the IA node | Changing the page to the July `home.md` copy, which would undo the block bank rebuild |
| Q-45, the 3.4 footer | Kept as the colour page draws it, "no sources connected yet" | The grey line ("feedback from CSV and Intercom") is false on a workspace with no source | The grey line |
| Q-46, the strip on 6.3 generating | Kept | One strip through the brief flow; generating is a step of it | Dropping it to match the grey |
| Q-49, the 7.0 plan line | "Growth plan. 3,750 feedback items this month, 2 of 3 sources. Review usage and seats.", in `microcopy.md` section 7; 7.0 into 1b and rebuilt by a new agent under the contract | The grey line contradicted the canonical plan of 7.1, and 5,000 had no source; the new line uses only 7.1's own strings | Editing the page by hand; leaving the contradiction to the handoff |

### Step 7: the critique and the close (2026-12-15)

Four sets apart, then one table (`design/kit/docs/critique.md`, "Stage 12"): Codex read-only on 13
classes, Claude in the browser over 40 pages, `/impeccable audit` (16 of 20), the agents' 50
questions. 16 defects, 6 withdrawn on verification. The owner took every recommendation ("as you
recommend", then "yes" on the four that were the owner's call).

| Decision | Why | Rejected |
|---|---|---|
| D1: Growth on 0.0 reads "3 sources, 5 to 20 seats" | Seats: `research/docs/strategy.md:115` says 5 to 20, and the source wins. Sources: `strategy.md` gives paid plans "3+" and decides neither side; the canon of 7.0 and 7.1 ("up to 3", "2 of 3") and the 7.0 line the owner approved that morning (Q-49) stay, one card changes | Growth with all sources: three pages and an approved line change, for a limit no source states |
| D2: the footer brand's minimum is `min(12.5rem, 100%)` | 400px at 200 percent text, wider than 360; at the default size it is 200px and nothing moves | Dropping the minimum: the wide footer's columns would crowd the brand |
| D4: a link alone on its line is `a.link.link--action` | The plain link is a 15px target there; the text action already carries the 44px form, and `link.html` already said "standalone 44px". Written on the page first, applied by an agent from it | A new modifier for one line |
| D5: a wait is announced by `role="status"` on the visible line that names it | The bars are silent and `aria-busy` only says "hold on"; the line exists, so no hidden text is invented | A visually hidden "Loading" string, a line with no owner in `microcopy.md` |
| D6: a warning that answers the reader's action carries `role="status"` | The one exception to R12-4: heard where it is seen; a warning there from the first paint stays silent | `role="alert"` on it: an interruption for a hint |
| D10: the typefaces are served from `design/system/fonts/` | The product promises EU residency and GDPR on day one; every screen called fonts.googleapis.com first. The latin files Google served, unchanged, with the OFL licences; the latin subset covers every character of the 40 pages (measured) | Keeping the link; a system font stack (a visual change the owner did not ask for). Not checked: whether redistributing Google's subset of IBM Plex Mono touches its Reserved Font Name; `[?]` for the handoff |
| D14: the composer row adapts under a 33rem place | 6.2's low signal row gave its label one word a line at 360; the theme card already puts the confidence under the label; 500px measured, plus a rem, rounded up | Leaving "does not adapt": it held for the row's length, not for this row |
| D3, D7, D8, D9, D11, D12, D13 to the backlog as R12-19 to R12-25 | Low, and none blocks a job | Fixing them in the close: each needs its own decision |
| `.link--action` keeps its name on a link that travels | The form is the 44px target, not the meaning; `link.html` names it for both | Renaming the form at the close |

**The questions, by row** (the summary by class is in `rollout.md` section 6). Classified by a
subagent from sections 6 and 7 of `rollout.md`; the rows it was unsure of: Q-13, Q-20, Q-24, Q-30,
Q-37, Q-40, Q-41.

| Q | Class | Document that should have answered | Why |
|---|---|---|---|
| Q-1 | could not understand | inventory.md register | Agent stopped: panel and scope list had no system row; scope list marked one-off but never declared. |
| Q-2 | could not understand | icons.html / iconslot.html | Grey draws an empty square, no rule for which glyph. |
| Q-3 | could not understand | rollout.md contract 1b | Which state the page is was not stated. |
| Q-4 | could not understand | sources.md (IA node 3.3) | Target of "Try again" not stated; took the grey's. |
| Q-5 | could not understand | account-shell.html vs microcopy.md | Kit page and microcopy disagree on node numbers; owner decided later. |
| Q-6 | could not understand | rollout.md 1b, shell.html | Current tab on an account page (no Account tab) not stated. |
| Q-7 | could not understand | rollout.md contract 4 | Example said noindex,nofollow, row 1b said noindex,follow; contract lacked "not from the example". |
| Q-8 | could not understand | rollout.md contract 3 (canonical data), microcopy.md | "(password)" vs the grey's masked value; unclear if literal. |
| Q-9 | could not understand | link.html, account.md | Log out as link or button not stated. |
| Q-10 | could not understand | account-shell.html | Section title div vs h2 in microcopy; settled later as R12-3. |
| Q-11 | deliberate, withdrawn | provlist.html Limits; backlog B-02, B-14 | Value column dropped by the owner's recorded decision (backlog, closed 2026-12-02). |
| Q-12 | deliberate, withdrawn | actionbar.html Limits; backlog B-16 | Mid-panel actionbar is recorded decision B-16. |
| Q-13 | could not understand | section-note.html, button.html | Lone ghost button with no wrapper: no guidance (minor, accepted as is). |
| Q-14 | deliberate, withdrawn | app-header.css (text-transform uppercase on .brand) | SIFT vs Sift: component sets capitals by CSS, decided; recorded in css and only noted in rollout at Q-43, not in microcopy.md A. |
| Q-15 | not a documentation question | contract reading order | Same markup, no defect; agent's choice of source, docs answered. |
| Q-16 | not a documentation question | microcopy.md | Stale text, known debt B-31 (later became real, Q-49). |
| Q-17 | could not understand | inventory.md register | Register said phase strip on 3.3, grey has none; register row said more than the product. |
| Q-18 | not a documentation question | panel.html Copy this | Docs answered, no defect. |
| Q-19 | not a documentation question | the grey, button.html | Docs answered, no defect. |
| Q-20 | could not understand | field.html (class marked [?]), field-label.html | No 44px forgot-password link form; first agent built anyway and ordered; 3 pages rebuilt. |
| Q-21 | could not understand | architecture.md R1 | R1 silent on multi-step cards (two fills on 1.2). |
| Q-22 | could not understand | auth-card.html Copy this | Divider/SSO after form vs inside in the grey; page should say why. |
| Q-23 | not a documentation question | microcopy.md section 1 | Row answered (no link); no defect. |
| Q-24 | could not understand | auth.md States | Error states: whether email value is kept; two agents read it two ways. |
| Q-25 | could not understand | notice.html, field.html | role=alert and aria-invalid not covered; guessed, settled as R12-4. |
| Q-26 | deliberate, withdrawn | app-header.css; microcopy.md B | Same as Q-14. |
| Q-27 | could not understand | state.html, icons.html | Glyph required, no rule which; 8.2 stopped (no neutral glyph). |
| Q-28 | could not understand | state.html, notice.html | Notice inside the state block: no zone for it. |
| Q-29 | could not understand | shell.html, rollout.md 1b (plus a system bug) | Which main for a lone public state; only .appmain centred it. |
| Q-30 | not a documentation question | rollout.md 1b (answered), grey, system.md | Grey and example differ, but 1b already answered. Unsure, see notes. |
| Q-31 | not a documentation question | system.md (IA) | Stale text lines for 8.0 and 8.1; voice forbids the apology. |
| Q-32 | not a documentation question | microcopy.md B (stale), footer.md | Stale B row, B-31 debt; IA and 1b already asked for the full footer. |
| Q-33 | understood wrongly | legal-doc.html, breadcrumb.html | Three agents put the crumb in the column; wrong, caught at acceptance, rebuilt. |
| Q-34 | not a documentation question | legal.md outlines | Stale section outlines; grey text is the source. |
| Q-35 | could not understand | rollout.md 1b, legal-doc.html | Wide column stated only in a css comment. |
| Q-36 | not a documentation question | microcopy.md 0 | Stale DIV-1 text, closed at Step 6 (B-31). |
| Q-37 | could not understand | site-footer.html Copy this | Full form elided; agents copied a sibling or wrote from strings (same result by luck). |
| Q-38 | not a documentation question | microcopy.md section 3 (stale, B-31) | Stale rows; also contract stop rule did not name stale sections. |
| Q-39 | understood wrongly | shell.html | Agent copied .appframe from the public block; its self-check caught it. |
| Q-40 | understood wrongly | legal-doc.html Copy this | Sample crumb contradicted Step 2 decision; stale sample copied. |
| Q-41 | understood wrongly | account-shell.html | Kit put identity block on 7.2, grey has none; kit/page mismatch, corrected. |
| Q-42 | not a documentation question | microcopy.md section 7 (stale, B-31) | "redacted" vs "scrubbed"; closed Step 6. |
| Q-43 | not a documentation question | microcopy.md B (stale) | Stale footer and brand rows; closed Step 6. |
| Q-44 | not a documentation question | home.md B and C | Step 6 reconcile found SEO copy differing; owner synced. |
| Q-45 | not a documentation question | none recorded | Reconcile: 3.4 footer line; owner kept. |
| Q-46 | not a documentation question | inventory.md, census.md | Reconcile: strip on 6.3 generating; owner kept. |
| Q-47 | not a documentation question | button.html, decisions.md S5-2 | Reconcile: copy-done rows not drawable without script; handoff. |
| Q-48 | not a documentation question | microcopy.md Legend | Reconcile: composed lines vs [UGC]; for handoff. |
| Q-49 | not a documentation question | rollout.md 3, conventions.md | Reconcile: Free plan 5,000 in no source; owner replaced. |
| Q-50 | not a documentation question | instrument (textcheck.js) | Instrument defect, not documentation. |

## After Stage 12: the cross-stage consistency audit (2026-12-15)

The owner asked to record what matters and to check every stage, 01 to 13, for consistency and
sequence before Stage 13. Four read-only instruments, collected independently: three Claude agents
by stage group (01 to 03, 04 and 05, 06 to 12), Codex read-only on sequence and status (run with
stdin closed), and Claude's own script checks (links and anchors over 174 html files, md to page,
em dash, empty folders). 86 findings before dedupe.

**What holds (checked, 0 findings):** stage order in this file and in git, with the August 2026
reopening recorded; every input file a stage's first step names exists; every registry entry
(`/_nav.js`, `ia/_nav.js`, `wireframes/_nav.js`, `design/_nav.js`, `design/kit/_nav.js`) points at
a file, and no `done:true` has a null page; D1 to D3, the five-item MVP spine, the confidence scope
and the three entries agree from research to CLAUDE.md; 0 em dash; no empty folder in git; every
change Stage 12 made to an earlier stage is recorded here.

**Fixed (no new decision, the source already said it):**

| Class | What | Where |
|---|---|---|
| Stale status | IA "reopened", block bank "in progress", Design System "(2/4)", Responsive "(3/4)", Animation "Next: Stage 12", UI + Visual "waits for Stage 12", Voice "re-runs" | `README.md` |
| Number | 39 nodes is 38 (3.1 folded into 3.0) | `ia/docs/sitemap.md`, `sitemap.html`, `blocks.md`, `structure.html`, `README.md`, root `index.html` |
| Number | 51 / 53 / "Fifty" components is 54 (18/22/14); 17 container queries is 18; 81 primitives is 99; 74 backlog rows is 81; 31 adapt is 32; system rules six is eight | `design/kit/_nav.js` (the total now counts itself), `components.html`, `overview.html`, `design/overview.html`, `inventory.md`, `responsive.md` and its page, `README.md` |
| Mirror | the inventory table on `design/kit/overview.html` had about 72 cells behind `inventory.md`; the card data of `design/kit/_nav.js` still said "grey only" | rebuilt from the md and from the Stage 12 census |
| Stale status | pages written as if Stage 12 were ahead (`design/overview.html`, `patterns.html`, `auth-card.html`, the `design/_nav.js` legend, the `md2ov.py` lead); `chip.html` caption on the removed 820 | past tense, current threshold |
| Contradiction | `ia/account.html` drew the free plan at "480 of 500" with "Signal"; `account.md` and the product show Growth, 250 free | redrawn from `account.md` and `microcopy.md` 7.1 |
| Contradiction | "SOC 2 in progress" against "planned" everywhere else | `ia/docs/pages/footer.md`, `ia/footer.html` |
| Contradiction | the voice example "3,750 of 5,000" used the invented limit | `voice/docs/voice.md`, `voice.html` ("230 of 250", "2,904") |
| Contradiction | Account on mobile is the fourth bottom tab (`navigation.md`, the product), the sitemap and CLAUDE.md said only "corner" | `sitemap.md`, `concept-map.html`, `CLAUDE.md` |
| Contradiction | the digest stood in MVP step 2 and in LATER item 7 | `cjm-to-be.md` and page: LATER, as item 7 decided |
| Stale status | the "forked MVP" item open "for Step 11" | `cjm-to-be.md` and page: resolved at Step 11 (8bcc527) |
| Source | "3-5 hours" without `[?]` in `strategy.md`; `quality-check.md` pointed at CLAUDE.md for it; "old.reddit.com blocked" superseded by research.md section 10 | marked |
| Rule | CLAUDE.md "every node carries MVP or LATER": the sitemap now says at the head of section 2 that every node there is MVP and where LATER lives | `sitemap.md`, `sitemap.html` |
| Visibility | `quality-check.md`, research.md sections 9 and 10, `tokens-audit.md`, the Stage 08 part of `census.md` had no page | sections on `research/research.html` and `design/kit/pixel-proof.html` |
| Third party | 73 stand pages (kit, hubs, concept) still called Google Fonts after the product stopped (D10) | removed; the stands read `design/system/fonts.css` |
| Link | 30 demo links on `legal-toc.html` pointed at ids that do not exist | inert `#`, as on `breadcrumb.html` |
| Width | `ia/structure.html` overflowed 10px at 360 (block table) | the table scrolls in its own box |
| Instrument | the gate counted "44px" in an html comment on 1.2 | comment reworded; gate clean on 40 of 40 |
| History | `DESIGN-artifacts.md` read as the current language; `DESIGN.md` described inputs as missing and gave Stage 08 role counts as current | marked as history and dated; Stage 12 additions to the system listed in `DESIGN.md` |

**Withdrawn on verification:** the 24 `structure.html#X.Y` anchors (the hub reads the hash and
scrolls to the chip the script draws); about 49 kit hrefs to product files (escaped code samples,
not links); `pixel-proof.html` "the grey waits for Stage 12" (a cell of the dated Stage 08 table);
the B-32 evidence column (it records what Step 9 found, the status column is current).

**Left as they are, frozen history:** `wireframes/` is frozen since Voice. Its docs still say
"38 pages" (37 plus the hub), "39 nodes", describe the shared brief's superseded 2,904 denominator
(reversed in August 2026, recorded above), give the older edition of the microcopy ownership rule
(the current one is CLAUDE.md and `microcopy.md`, B-31), and `screens.md` covers Flow 0 only. The
current truth for each is named in this paragraph. The headings of this file are not uniform
across stages (Stage 08 has no stage heading); left, since a rename would break references.

**Open, for the owner:** home pricing against `strategy.md`; the 2.0 scope line in the IA node
against the product; a source for the compliance line of CLAUDE.md; IA states with no page;
"Please read" in the Terms intro; `AGENTS.md` and `DESIGN.md` with no page. Each with a
recommendation in the session; the answers are below.

**The owner's answers (2026-12-15, "все как рекомендуешь"):**

| # | Question | Decision | Where it landed |
|---|---|---|---|
| 1 | Home pricing ($30 to $60, Growth "Custom") against `strategy.md` (~$30-40, ~$20-25 a seat) | The source wins: Starter $30 to $40, Growth $20 to $25, both per seat a month; still a hypothesis, as the pricing paragraph of `home.md` says | `microcopy.md` 0.0 Pricing rows, then `design/index.html` by a new agent reading only those rows, `ia/home.html` |
| 2 | The 2.0 scope line: IA "3,750 across 2 sources" against the product "2,904 of 3,750 in the last 30 days" | The recency facet narrows the ranking, not only the list; its default is the last 30 days, and the scope line names the window and the corpus. This closes the question left open in August 2026 (the shared brief paragraph above). The 4.0 counts are read under the same window: a check for Stage 13 | `ia/docs/pages/synthesis.md`, `ia/synthesis.html` |
| 3 | A source for the compliance line of CLAUDE.md | The project brief (first `CLAUDE.md`, 9e0610b, 2026-06-12) is the source, recorded as founder constraints in `research/docs/strategy.md` section 7 and on `research.html`. The brief says SOC 2 "plan in year 1, certify in year 2": that closes B-32, the two years were two halves of one line | `strategy.md`, `research.html`, `CLAUDE.md`, `backlog.md` and `why.html` (B-32 closed) |
| 4 | IA states with no page (3.2 unmapped column, normalize loading, 3.3 sync loading, 1.2 sent and set-new) | A backlog row for Stage 13 | `backlog.md` R12-26, `why.html` |
| 5 | "Please read" in the Terms intro against the forbidden filler "please" | Kept: the legal body text keeps the legal register; written as an exception in the forbidden row | `voice.md`, `voice.html` |
| 6 | `AGENTS.md` and `DESIGN.md` with no page | `AGENTS.md` is an agent instruction file like `CLAUDE.md`, named as an exception in the visibility rule; the prose of `DESIGN.md` gets a page at Stage 13 | `CLAUDE.md`, `backlog.md` R12-27 |

The backlog now holds 83 rows; `design/kit/overview.html` says so.

## Stage 13: Handoff

### Step 1: the audit through a stranger's eyes (2026-12-15)

A clean-context subagent read the repository as a new developer, forbidden by path from every
critique log and its html surface, and returned a reading journal, 12 rows it could not understand
and 30 decisions it would take. Verified row by row into `handoff/docs/onboarding-gaps.md`, after the
50 questions of the Stage 12 rollout agents (46 closed at Stage 12, 4 open). Nothing fixed in the
step; every row has a step of this stage, the backlog, or the owner.

| Decision | Why | Rejected |
|---|---|---|
| A pattern, and a usage rule, are counted on the colour corpus (`design/*.html`), three screens of the colour product make a pattern (the owner, as recommended) | Stage 09 counted on the grey corpus because the colour sample was 22 pages; since Stage 12 the whole product is colour and the grey is frozen, so "three grey screens" could never be met again (gap N-8, U-16) | keeping the grey count: no new screen would ever reach a pattern |
| The chat is Russian, by the owner's global rule; `CLAUDE.md` said Ukrainian (the owner, as recommended) | Two editions of one rule; the reader took the global one (gap U-21) | keeping both |
| The stand mirrors of the pattern rule (`architecture.html`, `patterns.html`, `why.html`) wait as backlog H13-1 | Stand pages are not edited during the handoff; the documents and both `CLAUDE.md` carry the rule now. The `why.html#backlog` mirror lags by the H13 rows for the same reason; `handoff.html` shows them | editing the stands now |
| `wireframes/CLAUDE.md` rule 3 ("structure, text and states belong to this folder; a colour copy that changes them is a defect") is superseded since Stage 12 | The grey is frozen history; the colour product is the product, and `CLAUDE.md` says so. The folder stays frozen, so the rule stays written there, and this line is where it is named superseded (gap U-4) | editing the frozen folder |

### Step 2: the behaviour spec (2026-12-15)

`handoff/docs/behaviour.md` describes the five flows of `ia/docs/flows.md` from the colour product:
steps, states, edge cases and validation, every row with its source (the screen file, the flow, or
the IA node), strings as keys into `microcopy.md`, looks as components. Flow 1 was shown first and
the eight rows with no source went to the owner; the other four flows followed the answer.
Roll call: 5 flows = described 5 + deliberately not 0.

| Decision | Why | Rejected |
|---|---|---|
| D-1: "Import N items" on 3.2 is unavailable while a column set to import has no field (the owner, as recommended) | Otherwise the warning is advice the person can walk past into a broken import | the button always enabled, the warning alone |
| D-2: an import needs only "Feedback text" mapped | An item without a date can still be clustered | requiring the date |
| D-3: the accepted file (type, size, rows, encoding) and a file over the monthly limit stay `[?]` for the build | No source names them; inventing a limit would be a median | a guessed limit |
| D-4: "nothing usable found" fires at 0 items left after scrubbing | The plainest condition with no invented threshold | a minimum count |
| D-5: how the person learns that 2.2 finished, when they left, stays `[?]` | Notifications (8.4 Toast) are outside the product until after the handoff | specifying a toast that does not exist |
| D-6: "low signal" is drawn below n=10, an MVP assumption read from the mock (badge on 6 and 4, none on 14); thresholds stay v2 (D2) | D2 fixes the badge for MVP; the badge needs some rule to be drawn | leaving the badge without a rule |
| D-7: the formula of "signal rank" stays `[?]` | A product decision, not a design one | a formula invented in the handoff |
| D-8: a theme opened from 2.0 counts in the window of 2.0 and names it in its scope line; "first seen" stays a fact about the theme | Follows the owner's earlier decision that the recency facet narrows the ranking | two counts for one theme |
| The colour 3.2 and 4.0 do not yet show D-1 and D-8: backlog H13-4 and H13-5; the `why.html` mirror of the backlog lags by the H13 rows | Product pages are not edited during the handoff | editing the screens in this step |
| D-9: a priority is kept only in the order of the brief; "Set priority" leaves the selection bar of 2.0 (the owner, as recommended) | No node defines it, and two places for one priority would disagree; one action on the bar | defining a second priority store |
| D-10: after a sign-in error the email stays and the password is cleared | The retry costs no retyping and the password does not linger | clearing both |
| The colour 2.0 and 1.1 do not yet show D-9 and D-10: backlog H13-6 and H13-7 | Product pages are not edited during the handoff | editing the screens in this step |

### Step 3: the map (2026-12-15)

`handoff/docs/map.md` is generated by `scripts/handoff/map.js` from the code: the classes of the system worn on the 40
colour pages (read rendered), the `var()` of every system css file, every visible text run found in `microcopy.md`; the
reverse list token to pages is the inversion of the same data, two hops deep (a component, the role it reads, the primitive
behind the role, both themes). Roll call: 22 screens = 20 in the map (40 pages) + 2 deliberately not (8.3, 8.4).

| Decision | Why | Rejected |
|---|---|---|
| The map is a generated file with its script in the repo, not a hand table | A table written by hand goes stale with the first edit of a css file; the script reruns in a minute | a hand-written map; the script in a scratchpad (the Stage 08 census lesson) |
| Tokens are listed once per component (section 3), not on every row of a screen | A component reads 10 to 25 tokens, the same on every page; repeating them on 400 rows hides the rows | the token column on every row |
| `--bp-shell-wide` counts as reached: it is read as the literal of the two `@media` of the shell, never by `var()` | A media query cannot read `var()`; `tokens.css` writes the rule | listing it as dead |
| The coverage check is per screen (a tile on `design/overview.html#coverage`), not per state page | The coverage map shows screens; a screen's states are one click away in its panel | a tile per state |
| A composed line: its fixed words are the row's and voice governs them, the data inside is `[UGC]` (rollout Q-48) | The Legend of `microcopy.md` already says voice governs the interface around user content | a new rule |

### Step 4: the accessibility checklist (2026-12-16)

`handoff/docs/a11y.md`: 25 items from Stages 07 to 12, each with where it lives in the code, how to
check it and its status, every "confirmed" from one run of `scripts/handoff/a11y.js` over the 40
colour pages (contrast, a Tab walk, a width sweep with text at 200%, less motion, names, targets).
Roll call: 25 = confirmed 18 + debt 7. Nothing was fixed; the debts are backlog H13-8 to H13-13 and
R12-22.

| Decision | Why | Rejected |
|---|---|---|
| The checks run from one script in the repo, `scripts/handoff/a11y.js` | "Confirmed" has to mean a run now, and the next reader has to be able to repeat it | citing the Stage 08 to 11 measurements |
| A target is measured by its hit box, the overlay included, not by its look | The avatar is a named exception precisely because its overlay extends it; measuring the look would fail it falsely, measuring the box found it at 42 | measuring the visual size |
| The citation chip is exempt by name (`design/kit/citation.html`), as a chip in running text | The named exceptions of the 44px rule are written; the instrument reads them, it does not invent new ones | a generic "inline" test, which missed the chip's inline-flex |
| The 6.3 dialog is a debt, not a pass and not out of scope | A static prototype cannot hold focus, so no instrument can confirm it; the build must, and nothing in the kit says so | leaving it unmentioned |

### Step 5: the route, the handoff page and README (2026-12-16)

`handoff/handoff.html` is the one page given out instead of an explanation: the product in one
sentence, the three links (repository, product, system) visible without scrolling at 360, the route
folder by folder, the boundary of the package, the theme, who decides, what was left out on purpose,
and the four documents of `handoff/docs/` rendered by `scripts/handoff/page.py`. `/_nav.js` points
Handoff at it with `done:true`; `wip` stays until Step 8. README is rewritten as a route around the
one status table. The route check: 61 links, 0 broken, every anchor found, the page one click from
the root entry, 360 wide at 360, no markdown mark left in the html. Onboarding gaps N-1 (route),
N-4, N-9, N-11, N-12 and U-20 closed.

| Decision | Why | Rejected |
|---|---|---|
| The page borrows the hub's frame (`design/_panel.css`) and writes no style | A stage page that describes its own look is a second look to keep in step; the hub's classes already render tables, prose and link cards | a `<style>` block on the page |
| The four md sections are rendered by a script between markers; the rest of the page is written by hand | The md has one author and the page has to follow it in the same step; the boundary, the route and the theme have no md, so the page is their author | rendering the whole page from a new md, a third copy of the route |
| The map is rendered whole, each screen folded into a `<details>` | 40 screen tables open would bury the reverse list under them | linking to the md only, which GitHub Pages serves as raw text |
| The product sentence is the one already in README and `CLAUDE.md` | It comes from the brief and the Problem of `research/docs/research.md`; neither `concept.md` nor the research holds a shorter line, and a new one would be invented | a new tagline for the page |
| The theme: dark is the product, light a switch in the prototype panel; whether light becomes a product setting is the owner's | `DESIGN.md` "Two themes" and Stage 08 Step 7 left exactly that open ("What happens on no") | calling light a product feature |
| When the owner cannot be reached, an open line stays `[?]` and the screen is built as the spec draws it | A guessed answer looks like a decision and nobody can tell it apart later | letting the developer fill it in |
| README keeps no document lists and no stage reports beyond the one table | Those lists retold the files; the route links them | keeping the Research and IA document lists |

**Step 5, the owner's answers (2026-12-16, "as you recommend"):** the rule of "Who decides" on
`handoff/handoff.html` stands as written (an open line keeps its `[?]` and the screen is built as the
spec draws it); the small text of the prototype chrome that the design hook found on the page is
backlog H13-14, not a fix in this stage.

### Step 6: the release (2026-12-16)

Tag `v1.0` on `b03fff0` (main), pushed: Steps 1 to 5 of this stage on top of the colour product.
In it: 20 screens on 40 pages, 54 components, 2 patterns. Outside it: 8.3 and 8.4 (by the Stage 12
decision) and the deferred items of `ia/docs/sitemap.md` "Under question". The three links answer
200 live with no local server and match between `handoff/handoff.html` and README. The clean clone:
`git clone --branch v1.0` from GitHub into a scratch folder, `index.html`, `design/index.html`,
`design/kit/overview.html` and `handoff/handoff.html` opened from disk with the network off: 0
failed requests, 0 errors, 0 missing local links (24, 40, 154, 30), the typefaces load from the
repository; no absolute path to the author's machine in any page. The `CLAUDE.md` Handoff section
and the U-29 wording are prepared and wait for the closing ritual of Step 8. Anything committed
after the tag moves it to the final commit of Step 8, said aloud.

### Step 7: the one-shot prompt and the exam, run 1 (2026-12-16, closed 2026-12-22)

**Done.** `handoff/docs/one-shot.md`: the ready prompt "how to add a feature", the rule in two steps
(nothing invented in a screen file; what is missing enters the system first, as a full set), every
source by path (35 paths, all exist), the two prohibitions copied word for word from
`design/system/CLAUDE.md`, the way to all three handoff files, the file and its registration, the
self-check commands. Not yet shown on `handoff/handoff.html` (section "How to add a feature" is
still the Step 5 placeholder; it is filled in the same pass that closes the gaps).

**The exam feature.** The standard source, LATER nodes of `ia/docs/sitemap.md`, is empty: every node
is MVP and the deferred items have no node md. The two nodes Stage 12 left outside the rollout do
have one (`ia/docs/pages/system.md`): run 1 on 8.3 Cookie consent, run 2 planned on 8.4 Toast.

**Run 1.** A clean-context subagent, the prompt with its placeholders filled, the forbidden files
named by path; its reading log holds none of them, so the run is valid. Result: 2 pages, every check
clean (re-run by Claude), and 17 gaps, listed in `handoff/docs/onboarding-gaps.md` section 4: 10
closed by documentation, 4 owner decisions, 3 product fixes.

**The probe is still on disk, uncommitted,** until the owner decides its fate. Its files:
`design/cookie-consent.html`, `design/cookie-consent-manage.html` (new), and edits in
`design/_nav.js` (8.3 from `out` to `colour`), `design/system/components/screen-shell.css`,
`design/kit/screen-shell.html`, `voice/docs/microcopy.md` (section 8 and 10 rows of section B).
Fork B is `git checkout` of those four files plus deleting the two new pages.

**Open questions for the owner, with the recommendation:**

| # | Question | Recommended |
|---|---|---|
| 1 | The fate of the 8.3 probe: A (keep it, full acceptance as new work) or B (delete it, keep the gaps) | **B.** It stands on four open product questions (E-11 to E-14), a form the system lacks (E-15) and a footer link that does not exist (R12-12); the owner had put 8.3 after the handoff, through IA and a wireframe. Accepting it now would accept answers the agent invented |
| 2 | Close E-1 to E-10 in the documentation now | **Yes:** `one-shot.md` (states from the mockup captions when one md covers several nodes; a change to an existing component is reported; a toggle is a checkbox; title and robots from the cluster's neighbours; recount "Where it stands"; record the decision in `docs/decisions.md`; regenerate `map.md` and the page; Limits that refuse a component are a remark, not a licence), `behaviour.md` (a state that needs data is not drawn), `ia/docs/pages/system.md` (a States section for 8.3 from its mockup) |
| 3 | E-11 to E-17 | **Backlog rows** for the proper build of 8.3: Marketing category against 9.0, equal actions against one primary, the dialog titles, the strings against the voice, an overlay dialog (bottom sheet and bar), R8 naming 8.3, the "Grey original" link for a screen with no grey |
| 4 | Run 2 | **8.4 Toast,** another clean subagent, its screen deleted afterwards by default (fork B); the gate: its list shorter than 17 |

**Still pending from earlier steps:** the `CLAUDE.md` Handoff section and the U-29 wording, prepared
at Step 6, written at the closing ritual of Step 8 after the owner's "go"; the tag `v1.0` moves to
the final commit of Step 8.

**Step 7, the owner's answers (2026-12-22, "yes" to the recommendation):**

| # | Decision | Why | Rejected |
|---|---|---|---|
| 1 | The 8.3 probe is deleted: the two pages, and the edits in `design/_nav.js`, `screen-shell.css`, `design/kit/screen-shell.html` and `microcopy.md` | It stood on answers the agent invented (E-11 to E-14) and on a form the system lacks (E-15) | keeping it and accepting it as new work |
| 2 | E-1 to E-10 closed in `handoff/docs/one-shot.md`, `handoff/docs/behaviour.md` and `ia/docs/pages/system.md` (with `ia/system.html`) | The prompt is what the next builder reads; the 8.3 states belong to its node | - |
| 3 | E-11 to E-17 are backlog rows H13-15 to H13-21 | They wait for the proper build of 8.3; H13-21 concerns every new screen | answering them now |
| 4 | Run 2 on 8.4 Toast stays the next step | The new wording is tested only by another clean reader | - |

The prompt now stands whole on `handoff/handoff.html`, section "How to add a feature", rendered from
`one-shot.md` by `scripts/handoff/page.py`. The same script dropped the last empty cell of a table
row and printed a stray bar instead; fixed there.

**Step 7, exam run 2 on 8.4 Toast and the owner's answers (2026-12-22, "yes" to the recommendation):**
18 gaps, against a gate of fewer than 17, so the run did not pass
(`handoff/docs/onboarding-gaps.md`, section 5).

| # | Decision | Why | Rejected |
|---|---|---|---|
| 1 | The 8.4 probe is deleted: `design/toast.html`, `design/kit/toast.html`, `toast.css`, and its edits in 26 files | Its look was the agent's choice, how long it stays is undecided, and no screen leads to it | keeping it as the first version of 8.4 |
| 2 | A builder may draft a missing component in its five places, uncommitted; it is in the system only after the owner's "keep" | The prompt and `CLAUDE.md` disagreed (F-5). A draft shows the owner something to judge without letting an agent's taste into the system | a builder who adds on their own; a builder who stops with nothing to show |
| 3 | 13 gaps closed in the documents, F-6, F-7 and F-14 as backlog H13-22 to H13-24 | F-12 and F-15 were in the backlog already | - |
| 4 | Run 3, short, on the unmapped-column error of 3.2 (R12-26), gate: fewer than 16. Passed, the stage goes to Step 8 | A state the product needs, on a screen that exists | accepting run 2 as "16 without the repeats" |

---

## Feature: the unmapped-column error of 3.2 (2026-12-22)

`design/connect-csv-unmapped-error.html`, a new state of 3.2, built after the handoff from the
prompt in `handoff/docs/one-shot.md`. It draws one of the states in backlog R12-26. Nothing was added
to `design/system/`. Accepted by the owner 2026-12-22, with the split below.

The agent drew "priority" with no field, the same moment the base page already shows as a warning. The
owner took the recommendation to part them:

| # | Decision | Why | Rejected |
|---|---|---|---|
| 1 | An optional column with no field is a warning; no column set as "Feedback text" is the error (D-11) | The first can be left out, the second cannot: with no feedback there is nothing to import (D-2) | one problem in two tones, as built; dropping the page |
| 2 | Import is unavailable in both, a disabled button, and the base page follows (D-1, H13-4 closed) | The page showed a moment the rule forbids | leaving the link for the walk's sake. The cost: 3.2 no longer clicks through to 2.2 until a ready state is drawn (H13-29) |
| 3 | The error loops back to the mapping, not to the upload | The file is fine; the choice is wrong | the arrow of `flows.md`, corrected |
| 4 | "Columns imported" counts the columns with Import on | It is the switch the person set | - |

- **The select is `aria-invalid` and tied to the notice,** as on `auth-error.html`. A visible mark on
  the row is a look the system does not have (H13-26).
- **Exam run 3 passed:** 14 gaps against fewer than 16 (`handoff/docs/onboarding-gaps.md`, section 6).
  Step 7 is closed; next is Step 8.

**3.2 ready to import (2026-12-22, the owner's "yes", H13-29).** `design/connect-csv-ready.html`, named
in IA first (`ia/docs/pages/sources.md`, States). It gives back the click from 3.2 to 2.2. "Import a
file" on 3.0, 3.4 and 3.5 leads to it, because the prototype has no script to turn the warning page
into the ready one. Rejected: a link hidden on the warning page's disabled button; mapping "priority"
to "Rating", which it is not.

---

## Stage 13, Step 8: the critique (2026-12-22)

Codex, Claude and the `impeccable` audit; the log is `handoff/docs/onboarding-gaps.md` section 7, the
picture is `handoff/handoff.html#unclear`. 12 rows: 6 fixed, 1 kept, 5 withdrawn on verification.

| Decision | Why | Rejected |
|---|---|---|
| Control labels stay quoted in `behaviour.md`, with `microcopy.md` right where they differ (K-6) | The reader sees which control is meant without opening a second file | keys only |
| The gap log is folded and the comparison stands above it (K-7) | The page shows the picture, the md keeps the log | cutting the log |
| A table takes keyboard focus only while it overflows (K-5) | On a desktop most tables fit, and each would be an empty tab stop | focus on every table |
| The hub's missing main region goes to the backlog (H13-30) | Handoff does not edit `design/` | fixing it here |

**`CLAUDE.md` (2026-12-22, the owner's "yes").** Added: the Handoff section. Shortened: the
empty-folder rule (every stage has its folder now) and the wireframes rule (`wireframes/_wf.css` is no
longer a living contract, the grey is history).

**The close (2026-12-22, the owner's "yes").** The stage checklist is `handoff/docs/onboarding-gaps.md`
section 8: one condition was not met by the second exam and was met by the third, one is skipped for a
file no exam may read. The backlog stands in full on `design/kit/why.html` (113 rows). `v1.0` moves from
`b03fff0` to the closing commit, as Step 6 said it would: the first `v1.0` lacked the feature prompt and
the 3.2 states. Rejected: a new tag `v1.1`, which would leave the unfinished package under the name of the release.

---

## After the handoff: accessibility and the window of 4.0 (2026-12-22, the owner's "yes")

Seven backlog rows, H13-5 and H13-8 to H13-13, and one found on the way (H13-31). No look changed and no
token was added; tag `v1.0` stays where the handoff closed.

| Decision | Why | Rejected |
|---|---|---|
| 4.0 says "42 items in the last 30 days, from 2 sources" in all four states | D-8: the count belongs to the window it was opened from | the window beside "first seen", which is a fact about the theme |
| Three components wrap (toolbar, source row, confidence), with no new threshold | The overflow comes from the reader's text size, not from the place. The boxes of all 42 pages at 360, 768 and 1280 are the same before and after, but for the longer line of 4.0 | smaller type or spacing at 360 |
| 6.3 is a named dialog without `aria-modal` | The page draws the shell around it as usable; calling it modal would hide that from a screen reader. The build opens it over the page and adds modality | `aria-modal` in the prototype; a script in a screen file |
| Every chip says `aria-pressed`, on or off | Its page already showed it; the screens had only the tone | the class alone |
| The brief title of 6.0 leaves H13-9 | Its target is 67px and more; the check skipped an overlay placed by a parent | enlarging a target that is already large |

**8.3 has no Marketing cookie category (2026-12-22, the owner's "yes", H13-15).** The banner asks for one
optional category, Analytics, as the text of 9.0 already says. Changed in `ia/docs/pages/system.md`,
`ia/system.html` and `ia/docs/sitemap.md`; the legal text did not move and the screen is not built.
Rejected: rewriting 9.0 to allow advertising cookies the product has no use for.

**8.3: buttons, titles, strings (2026-12-22, the owner accepted, H13-16 to H13-18).** No button of 8.3 is
filled, in either state: a fill favours one answer, and refusing must be as easy as accepting. It is an
exception written into usage rule R1. Titles: "Cookies on Sift" and "Cookie settings". "Manage" became
"Choose cookies". The body lines follow the Cookies section of 9.0. Open: "anonymised" is not in 9.0
(H13-32). Rejected: a filled Accept all, as the mockup drew it.

**The consent strip is kept (2026-12-22, the owner's "yes", H13-19, H13-20, H13-32).** A new organism,
`consent`, lies at the bottom of a public page that stays usable: sticky, first in the markup, no backdrop,
no new token. 8.3 has two pages, the banner and the settings, both over 0.0. "Cookie settings" stands in
the full site footer (0.0, 9.x). "Anonymised" left the Analytics line: 9.0 does not say it. 8.3 is 0.0 with the strip over it: the page behind is not counted a second time, only what the strip adds.
Rejected: the dialog (it stops the page), a fixed strip (it covers the footer for good), a close button (it
is not an answer). Open: the compact footer of 1.x has no such link.

**8.4 Toast is decided (2026-12-22, the owner's "yes", H13-22, H13-23).** Success only, for two events: a
source is connected, the share link is copied. 6 seconds, the count stops under the pointer and the focus,
with a close button. One at a time, the new one replaces the old. The surface, edge and shadow of the
dialog. On a phone it stands above the bottom tabs, whose height becomes a token. Rejected: an error toast
(it would leave before the person has recovered) and a stack of toasts. On 6.3 the toast IS the status
region of Stage 09 Step 5, so the copy is announced once. Still open: D-5.

**The toast is kept (2026-12-22, the owner's "yes", H13-22, H13-23).** A new molecule, `toast`, in a dock
of no height between the footer and the bottom tabs, so the page does not move. One new token,
`--size-tabs`: the bar takes it as its least height and the toast stands above it by the same value. The
third `@media` on the shell's one point, because the toast follows the tabs. Motion is C10, the values of
C1. 8.4 has two pages, over 2.2 and over 6.3; the pages behind are not counted a second time. The link row
of 6.3 keeps "Link copied" on one line and wraps at 200% text. Accepted: at 360 on 6.3 the toast touches a
corner of "See what they see" for its 6 seconds. All 22 screens of the product are now in colour.

**Four technical tails are closed (2026-12-22, the owner's "yes", H13-2, H13-21, H13-24, H13-30).** Stale
ownership comments, the dead "Grey original" link, the map's keys on a page that stands on another screen,
and the main region of the hub. The registry gained two optional fields, `grey: false` and `over`, because
both facts were known only to the person who built the page.

**The sign-in email and the phase separator (2026-12-22, the owner's "as you recommend", H13-7).** Both error
states of 1.1 keep the typed email and clear the password, as D-10 says. In the phase strip the separator is
now the last child of the step it follows, so a wrapped line does not start with it (seen on an iPhone, 2.2).

**The mark on the mapping row (2026-12-22, the owner's "yes", H13-26).** On 3.2 with an unmapped column the
row at fault carries the system's error line under its select, "Choose a field for this column." Rejected: a
red border, because in this system an error is a line and not a border. A column that is off is not marked.
The tick of the checkbox moved to the middle of its box, everywhere.

**"Set priority" left 2.0, and the release `v1.1` (2026-12-22, the owner's "yes", H13-6).** The selection bar
carries one action, "Build brief", as D-9 decided. The tag `v1.1` stands on this commit: the whole product in
colour, 22 screens on 46 pages. `v1.0` does not move: it is the version the handoff closed on.

## Stage reports moved out of the README (2026-12-22)

The owner asked for a README a person can read. Its status table keeps one line a stage; the long rows stand
here word for word, each written when its stage closed, so its numbers are those of its date. Rejected:
deleting them, because some facts stood only there.

| Stage | Report |
|---|---|
| Foundation Research | Done (competitors, benchmark, Lean UX Canvas, strategy, AARRR, UX patterns, master synthesis, live re-research, founder decisions D1-D3 locked) |
| User Research (Personas + JTBD) | Done (three personas, JTBD hierarchy + matrix) |
| CJM (As-Is + To-Be) | Done (As-Is journey from mined VOC with emotional curve, To-Be traced path, sharpened MVP backlog) |
| Information Architecture | **Done.** Base layer, and the detail layer for 38 nodes in 10 clusters (39 until 3.1 was folded into 3.0 in August 2026). The block bank (`ia/docs/blocks.md`), added when the stage was reopened in August 2026, is complete and is the source of every page composition |
| Wireframes | **Done, rebuilt on the block bank** (17 screens, 37 pages; the colour product counts 20 screens because 3.2, 3.3 and 3.6 are states of 3.0 in grey and screens of their own in colour, as the sitemap lists them). Composition traces to `ia/docs/blocks.md`; states keep their screen's blocks; one stage panel replaced the top bar plus rail; critique run on two instruments (Claude in a browser, Codex read-only), 11 findings, all fixed |
| Voice | Done (4 principles, dictionary, forbidden list, microcopy rules; every screen rewritten; voice.html deployed). `microcopy.md` brought current with the colour product at Stage 12 Step 6 |
| Concept | **Done.** Brand plate B chosen and entered into `DESIGN-artifacts.md`; five attributes, each signed to a data line; the etalon and its three states plus the public brief in color in `design/`; the split-evidence direction re-read against the rebuild and deferred with the reason; audited (targets, focus, contrast, overflow) and the before / after on `concept.html` |
| UI + Visual | **Done.** `DESIGN.md` read out of the code; the inventory of the whole product (50 components, 3 levels, 13 one-offs); the kit `design/kit/kit.css` (arrived by `git mv`, `:root` byte for byte) with `shell.html` and the stand `kit.html`; no photography, by a stated decision, with the one prompt held ready; the sample of 7 screens plus the 2 seeds, 23 pages in colour, each assembled from the kit and carrying no style of its own; two-part navigation (`design/_nav.js` panel, `design/overview.html` hub with the honest coverage map); critique on three instruments, 9 findings fixed and 1 withdrawn on verification. At the close of this stage the rest of the product (15 grey-only pages) waited for Stage 12, and the Stage 08 dry run listed what the system lacked for it; Stage 12 rolled it out |
| Tokens + Components | **Done.** The flat Stage 07 kit split into `design/system/`: `tokens.css` in two levels (81 primitives; 29 semantic declarations, every one with a light pair), `base.css`, `index.css` importing 50 component files by level, the one stylesheet a product screen may use; `kit.css` deleted. The showcase in `design/kit/`: foundations, a page per component (card format, live state matrix), the hub. Consolidation turned 248 class rows into 63; the census measured before and after the system; the theme pair stress-tested twice; the 22 colour screens moved with every pixel difference explained by a named line (`design/kit/pixel-proof.html`). Step 9: the critique in five independent sets plus a second Codex pass, 30 rows fixed, 10 withdrawn on verification, 20 to the backlog; the one real contrast failure (the breadcrumb, 3.44) was hidden in an opacity no walk multiplied. Log: `design/kit/docs/critique.md` |
| Design System | **Done.** Stage 09 (2026-11-26) made the system a product with its own users. Two patterns in `design/system/patterns/` (Grouped list, Filtered list), each from three grey screens, 11 colour pages moved onto them at 0 px; nine usage rules R1 to R9, each with its source, on `architecture.html#usage` and as Limits on the pages they name; the patterns showcase; the system guide `design/kit/why.html`; the contribution rule in `CLAUDE.md`, `design/system/CLAUDE.md`, `architecture.md` and `DESIGN.md` (six kinds of new, the sixth, a block on one screen, added at Step 6). The self-sufficiency test built the next real screen, 5.0 Evidence source and its state 5.1, from the system alone; what it lacked became backlog rows, and the owner closed three of them through the system (the raw item, the 51st component; the copy action's done form; R7 widened). Step 6: the critique in four independent sets (Codex read-only, a clean-context reader building 3.6, Claude in the browser, `/impeccable audit`) plus a second Codex pass: 28 found, 14 fixed, 10 withdrawn on verification, 4 deferred; the backlog shown in full on `why.html#backlog`, 40 rows with ID, level and priority. Proof: `design/kit/pixel-proof.html#s09`; log: `design/kit/docs/critique.md` |
| Responsive | **Done.** Stage 10 (2026-11-27) made the wide screen deliberate instead of the phone stretched, and kept 360 to the pixel. One viewport point, `--bp-shell-wide` 37.5rem, named by the change it makes (the shell swap: the sections move into the header, one navigation carrier at any width); every other width answer is a component measuring its own place, 17 `@container` queries on a register in `responsive.md`; 0 `@media` in a screen file. Type and spacing in rem, the heading steps fluid on `clamp()`; continuous text stops at `--container-text` (52ch). The audit covers all 37 screens (same 13, wider 24, new behaviour 0: no split view, Step 5 in its short form); 30 of 51 components and both patterns adapt, the other 21 each with a reason in `inventory.md`. Step 6: the width sweep (91 pages, 49 widths, 4459 frames, twice) plus Codex read-only, a clean-context reader, Claude in the browser and `/impeccable audit`; at 360, 24 of 24 screens 0 px against the close of Stage 09. Page: `design/kit/responsive.html`; proof: `design/kit/pixel-proof.html#s10`; log: `design/kit/docs/critique.md` |
| Animation | **Done.** Stage 11 (2026-11-28 to 2026-12-02) put motion into the system, not onto the screens. Every movement does one of three jobs (connection, status, response) on a state that exists: 2 durations and a loop period, all tokens (`--dur-fast` 120ms, `--dur-base` 240ms, `--loop-period` 1.4s), 4 curves, 1 distance; 0 literals in components, 0 `transition: all`, 0 layout properties, motion only on `transform` and `opacity` where it travels. Less motion is a token override in `tokens.css`, proved on 92 pages at 360 and 1280 (0 elements above 1ms, no safety net, no state lost); the skeleton loop is replaced by its still bar. No motion between documents (fork A) and none on the viewport point. C1, the selection bar, is the one movement that travels; the head action waits for it to leave. Critique in five sets (computed style, Codex read-only, a clean-context reader, Claude, the detector): `design/kit/docs/critique.md`, "Stage 11"; proof on `design/kit/pixel-proof.html#s11`. Record: `design/kit/docs/motion.md` (the census, 41 moments, table C, the register, the tone check, what the override does not reach, the slice by screen for Stage 12), shown on `design/kit/motion.html`. 13 moments wait for a state: backlog A11-1 to A11-13 |
| Rollout | **Done.** Stage 12 (2026-12-02 to 2026-12-15) put the whole product in colour: 40 of 40 pages, 0 grey linked from a screen body, 20 screens on the coverage map plus 8.3 and 8.4 shown as outside the rollout with the reason. 27 agents with a clean context built the pages from the documentation of Stages 08 to 11 under one contract (`design/kit/docs/rollout.md`, shown on `design/overview.html#rollout`); where the system was short they stopped and ordered the piece: 16 additions (A-1 to A-16), each with why the Stage 07 inventory missed it. The third census over 40 pages removed `.link--muted` and `.redacted` and gave `.bc-sep` its rule. The reconcile: `cover.js` 40 / 40 / 40, the gate clean on 40 of 40, `microcopy.md` current in every section, 0 lines not found on 40 pages. The critique on four instruments (Codex, Claude in the browser, `/impeccable audit`, the agents' 50 questions), merged in `design/kit/docs/critique.md` "Stage 12": 16 defects; fixed with the owner the Growth plan on 0.0, the footer at 200 percent text, a 44px "Back to log in", loading and the 3.2 warning announced, the typefaces self-hosted (no third-party request), the composer row adapting at 360; 7 deferred as R12-19 to R12-25; 26 documentation gaps go to Stage 13. The contract as a checklist: `rollout.md` section 8. Proof: `design/kit/pixel-proof.html#s12`. Instruments in `scripts/rollout/`. |
| Handoff | **Done.** Stage 13 (2026-12-15 to 2026-12-22): a clean reader's audit, the behaviour spec of the 5 flows, the map generated from the code, the accessibility checklist with its debts in the backlog, the page given out (`handoff/handoff.html`), and the prompt for a new feature (`handoff/docs/one-shot.md`), tested by three exams with a clean reader: 17, 18 and 14 gaps, the third under its gate. The exams' error state of 3.2 is kept and a ready state added: 20 screens on 42 pages. The critique (Codex, Claude, `impeccable`) and the stage checklist are in `handoff/docs/onboarding-gaps.md`, sections 7 and 8. Release: tag `v1.0`, the handoff. After it, tag `v1.1` (2026-12-22): 8.3 and 8.4 built, so all 22 screens are in colour (46 pages, 56 components), and the accessibility debts closed. What is open stands in `design/kit/docs/backlog.md` |

## The redesign: Threads 2 (2026-12-22)

**The direction.** The owner found the product and its landing page dull, "recoloured wireframes". Three
directions were drawn (Grains, Marker, Threads), two went to a second round, and the owner chose Threads 2 on a
light ground, with the aubergine ground as the dark theme and pricing option A. The concept is
`design/concept/redesign.html`, the plan is `design/concept/redesign-plan.html`. Rejected: Marker (its inner screen
read badly), Grains (clear, with nothing of its own to remember), and new values on the old composition: tried on
all 46 pages, it still read as a recoloured wireframe. The work goes on in the branch `redesign`; the live site
stays on `v1.1` until the release.

**Six decisions, all accepted as recommended.**

1. **One line is one item** while the largest theme on the screen has 60 items or fewer. Above that every bundle on
   the screen takes the same larger step and the screen says it ("1 line = 5 items"). Rejected: a step for each
   bundle, because two bundles could no longer be compared.
2. **A theme keeps its colour.** It gets one of six when it appears and carries it from the list to the brief,
   whatever its rank; the seventh theme starts the six again. The name and the number always stand beside the
   lines. Rejected: colour by rank, because it would change under the reader.
3. **The selection bar of 2.0 becomes a brief panel on the right on desktop**; on a phone it stays the bar at the
   bottom. Written in `ia/docs/pages/synthesis.md`, block 7. The colour screen follows with the first four screens.
4. **One script in the system**, `design/system/threads.js`. It draws lines from numbers already in the markup.
   Without it every name, number, quote and link still stands on the page.
5. **Design principle 2 is reworded:** colour names a theme and never carries meaning alone. Until now colour did
   no work of focus at all.
6. **Starter is up to 4 seats** (was 1 to 3). Growth starts at 5, so a team of four fitted no plan.

**The foundation, step 2 of the plan.** `:root` is light and the pair is `[data-theme="dark"]`. Funnel Display and
Funnel Sans replace Inter and IBM Plex Mono; `--font-mono` stays as a name for the v1.1 components and points at
Funnel Sans until its last reader is gone. The citation ink is `#B83614`, darker than in the concept, where it read
4.4:1. The palette of v1.1 stands in git under its tag.

**Three components were drafted:** the bundle, the claim, the thread map. The owner kept them the same day.

**Found on the way.** The theme button of the prototype panel did nothing on a screen from Stage 09 Step 6 on: it
looked for a mount that the panel had already replaced. Repaired in `design/_nav.js`.

## The first four screens (2026-12-22)

Steps 4 and 5 of the plan, on the branch `redesign`. The three thread components are in the system: 59 components.
All 56 earlier ones moved to Threads 2: 16 with a new composition, 19 with a new shape, 21 on the new values.
0.0, 2.0, 4.0 and 6.4 are built from them. The other 42 pages carry the new components and values on their old
composition until the owner approves the look.

- **A count reads "42 items", not `n=42`,** on the redrawn screens. The large number and its word stand beside the lines,
  and a person outside research reads it at once. The other screens follow with their batch.
- **The decision surface is a class, `.on-decision`.** It holds the light roles inside the pink panel in both themes. Rejected:
  a copy of the roles in every component that stands on it.
- **The calculator and the hero drawing stay one-offs of 0.0** (`design/_plans.js`, `design/system/one-off.css`). They
  stand once. The hero drawing uses the script of the system.
- **0.0 shows the product, not a picture of it:** the 2.0 screen in a frame. Rejected: a screenshot, which would age.
- **The hero drawing goes behind the text from 68rem only.** At 56rem the lines crossed the headline.
- **Three quotes of 4.0 rested on no claim** (3, 4 and 6), against principle 5. The claims were split and every quote tied.
- **Contact sales goes to 1.0.** The project has no contact page.
- **8.3 still stands over the v1.1 landing.** Both cookie pages carry a copy of the old 0.0 and follow in their batch; until then
  the handoff map marks six of their lines as missing from the texts.

## The other 42 pages (2026-12-22)

Step 6 of the plan, on the branch `redesign`. The owner approved the look of the first four screens and the wording
"42 items". No new component: what was missing became a part of one that exists.

- **Feedback with no theme is drawn in neutral ink** (3.0, 3.5, 3.6, 2.2). A thread colour means a theme, and a corpus has none.
- **A state is drawn and counts nothing** (`.thread-art` in `bundle.css`): loose, gathered or cut lines. It replaces the glyph
  in the state block. The words beside it carry the meaning.
- **5.0 is the trail of one item:** source, quote, theme. On 5.1 the line past the item is dashed.
- **A brief carries the lines of its themes** (`.brief-threads`) on 6.0 and in the dialog of 6.3; on 6.1 and 6.2 each row has its strip.
- **The author's words on 6.1 stand on the decision surface,** apart from the evidence.
- **The sign-in pages show the drawing of 0.0 beside the card** on a wide screen, and the card alone on a narrow one. It repeats
  the example themes of 0.0 and is hidden from a screen reader.
- **On 7.1 a line is a seat,** as in the pricing of 0.0: no feedback bundle stands on that screen.
- **4.1 lost its summary paragraph** for two claims, each tied to its quotes, as on 4.0.
- **4.0 drew one line too few for each claim:** "Intercom +11" means twelve items. The counts now agree with the chips.
- **The skeleton bars were almost invisible** on the white cards of the light theme. They take the hairline colour.
- **8.3 stands over the new 0.0.**
- **`--line-control` is one step darker on the decision surface** (`--plum-600`): the field of 6.1 read 2.97:1 there.

### The critique of the redesign

Two instruments, eight findings, six fixed; the table is in `design/kit/docs/critique.md`, last section.

- **The brief title is a textarea that wraps.** Rejected: a smaller heading on a phone, which still cuts a longer title.
- **Four forms left the system** (`.mk-trust`, `.mk-grid`, `.state-ic`, `.head-meta`): no screen stands on them.
- **`kit.html` keeps its own copy of two of them.** It is the frozen stand of v1.1.
- **Released as `v2.0`,** a new major number because every screen looks different. `v1.0` and `v1.1` stay where they are.

## Threads that move (2026-12-22)

Asked for by the owner after `v2.0`. Not a new stage: the look stays, and what stood still now answers.

- **The panel of the prototype folds to a strip** (the button at its top, or the backslash key), and the choice is kept from
  screen to screen. The strip holds the way back to all screens, the theme and the name of the screen.
- **Threads can be pulled, and the hero gathers itself.** Loose lines run into their themes when the page opens. It is the
  one animation that says what the product does. Rejected: text and cards fading in on scroll, which says nothing.
- **`threads.js` moves as well as draws.** Rejected: a second script, which every page would have to load.
- **The product on 0.0 stands in a browser** with a shadow, an address that follows the reader and a way to start over.
- **The scrollbar is the system's own,** in both themes, for a mouse only. The browser's was a white column on the dark ground.
- **The brand is a link.** `ia/docs/pages/navigation.md` asked for it from the start and no colour page did it: a defect of the
  screens, not a new idea.
- **1.x:** the lines come out from under the card, a password can be shown, and the email line written at Stage 12 is live.
- **The logo.** Of the five first drafts the owner took the second, the ball that unwinds, as the one to work on. Round 2 is on
  `design/concept/logo.html`; the choice is under "The logo" below.

### The five ideas (2026-12-22)

The owner took all five that were proposed.

- **A ticked theme sends its lines into the brief,** and takes them back when cleared (T7).
- **A theme opens into its page** (T8). Stage 11 rejected a view transition as a fade on every click; the script now calls off
  all but this one, so the reason still holds.
- **1.x on a phone has the drawing,** a band above the card. Rejected: the wide drawing under the form, where nobody would see it.
- **2.2 is a ball of yarn that unwinds** by the share of the work done. Rejected: a loop with no end, which says nothing about how
  far the work has got.
- **0.0 has a field for the reader's own feedback.** It sorts by words in the page and says so. Rejected: calling it the
  synthesis, and forcing an item that fits nothing into a theme.

### The landing page comes in, the board, the questions (2026-12-22)

- **GSAP on 0.0** (the owner). Kept to that page and to its own file; the library stands in the repository, so the page still asks nothing
  of another site. Rejected: smooth scrolling that takes the wheel over, because it fights the reader.
- **The reader's own feedback was made again.** The owner liked the idea and not the form: a large field with eight lines, a button, and
  the answer below the fold. Now it is one board where every line answers at once.
- **The questions stand beside their heading.** One column of 60rem left the arrow far from its question. Now they are on the grid of
  "Built to be trusted", and the heading stays while the answers open.
- **A theme row is its own stack.** Its checkbox had the same layer as the sticky header and was painted over it.

### The logo (2026-12-22)

- **A, yarn and four themes** (the owner, on recommendation). The ball in one ink is feedback nobody has sorted, and colour appears only
  where a thread leaves it. Rejected: B with three threads, C all in colour, which loses the difference between before and after, and
  D the ball alone, which has no after.
- **Where it stands:** before the name in the app header, the public bar and the full footer; a simpler form with three threads is the
  icon of the browser tab and of a phone's home screen. The compact footer of 1.x keeps the word alone.
- **How:** `node scripts/brand.js` writes `design/system/brand/` from the geometry of `design/concept/logo.js` and the inks of `tokens.css`.
  After a change of a thread ink, run it again. It is css on `.brand`, so no screen carries a drawing of its own.

### The theme page draws itself (2026-12-22)

- **4.0 opened with no lines and a substitute typeface, then everything came at once** (the owner). Now its lines run out one after
  another and the total counts them (T11), and every screen asks for its two typefaces first (`rel="preload"`).
- Rejected: counting the number by a clock of its own. It counts the lines that have reached it, so the two never disagree.

### The reset goes step by step (2026-12-22)

- **1.2 is three pages in the order of life** (the owner): the email, the sent link, the new password. The grey drew the three on one page,
  and the colour copied it, so a reader could set a password with no email. Rejected: showing the steps one after another on one page,
  because the third is opened by a link and needs an address of its own.
- **After it 1.1 says that the password is changed.** Without it the reader lands on a log in form with no sign that it worked.
- **The inbox is a strip of the prototype** under step 2, in its own dark chrome, so nobody takes it for a part of the product.

### Release v2.1 (2026-12-22)

Everything under the headings of 2026-12-22 above, 49 pages, tag `v2.1`. Not checked: a real iPhone, touch, a screen reader.

### The first run starts on the first screen (2026-12-22)

- **2.1 and 3.4 are rebuilt** (the owner: the main action was not on the first screen). Measured at 1440 by 800: the button of
  2.1 ended at 809 and led to 3.4, whose button ended at 1048. Now they end at 408 and 301. The audit that goes with it: `design/concept/audit.html`.
- **2.1 leads straight to the import**, not to a second empty screen. It is the picture of 2.0 with outlined places, so a new
  reader sees where the feedback goes. Rejected: example themes in the places (made-up data in a workspace that has none) and
  skeleton bars (they mean loading).
- **3.4 is the choice of a source.** "Connected, 0" and the block that said the same are gone.
- **New: the component `slot`**, the form `src-card--wide`, the columns `threadmap-grid--start` and `--choice`. Kept by the owner the same day.

### The six groups of the audit (2026-12-22)

The owner took all six groups of `design/concept/audit.html`, the block `slot`, and the United States as the region of the example workspace.

- **Numbers agree.** 2.0 says that the six themes shown hold 113 of 2,904 items and where the rest is. Intercom is "Synced" on 3.0 and 3.6.
- **The main action is on the first screen** at 1440 by 800 on every page the audit named. On 3.2 and 6.1 the bar holds at the bottom
  edge. On a phone the bar of 6.1 does not hold: its three buttons and the note would take a third of the screen.
- **3.3 is rebuilt** (the owner): the source, the card that asks, the place for the first themes. The failure has its own page with the
  same picture and a dashed line. **3.2 has its step 1.** The product is 51 pages.
- **One build:** the h1 starts between 104 and 116 px on the app screens at 1440, and an error inside the app is one left-aligned block.
  6.3 keeps the smaller title, because it is a dialog.
- **Disconnect asks once more** in the browser's own modal dialog, which keeps the focus as the IA asks. Rejected: a second panel on the page, which showed the
  question before anyone asked.
- **The prototype panel keeps its place** from page to page and the current page is always in sight.

### Lines that close up, messages that take less (2026-12-23)

- **Lines never end on a rounded corner** (the owner, 6.5). The rule lives in `threads.js`, so every map keeps it: an end with less
  straight edge than its lines need closes them up. `data-gather` makes the tight bundle on purpose. Rejected: a taller card, which is
  what 6.5 had, with an empty strip above its button.
- **The step of the lines stands under the lines** on 3.0, 3.5 and 3.6. Under the last source it read as a fact about that source.
- **3.6 is one screen:** the facts are one band, Re-import and Disconnect are two cards. The rows with one short value each were as wide as the page.
- **A message is as low as its words.** The first sentence is bold and runs on. On 3.3 the error is inside the card, by "Try again".

### Eight smaller fixes (2026-12-23)

The owner took points 1 to 8 of the review of all screens. The ninth, 6.4 on a wide screen, is a step of its own.

- **7.0 is three cards with facts**, and no rail that repeats them. Log out stands beside the person, and on 7.3 in its own row, away from Save changes.
- **Delete account asks like Disconnect:** outlined in the danger ink, a modal dialog, the focus on the way back.
- **5.0, 5.1 and 7.1 use the band of facts** of 3.6 in place of rows as wide as the page.
- **2.0 keeps one scope line.** Where the rest of the items is stands behind a line that opens. Rejected: a tooltip, which a phone cannot open.
- **4.1 does not draw a source with no items.** One line under the evidence still says that the CSV has none, so the gap stays visible.
- 8.2 says a thing once. The cookie buttons keep their words on one line.

### Release v2.2 (2026-12-23)

The audit of v2.1 with its six groups, the lines that close up, and the eight smaller fixes: 22 screens on 51 pages, tag `v2.2`. Open: 6.4 on a wide screen, and whether `provlist` and `cardrow`, worn by no screen now, leave the system. Not checked: a real iPhone, Safari, touch, a screen reader.

### The proof beside the claim: 6.4 (2026-12-23)

Three drafts for the empty right side of the shared brief (`design/concept/brief-wide.html`); the owner took C.
In a theme the claim stands on the left, its quotes with number and source on the right; on a phone they follow
the claim. The Citations section at the end left: it said the same quotes a second time. The quote "The plan
limits are not clear until you hit them" left with it, because it had no source (principle 5). Rejected: A, quotes
beside the finding with the section kept (the repetition stays); B, contents at the side (three themes do not need it).

## The showcase says what the system is (2026-12-23)

The audit (`design/concept/audit-system.html`) found the code in order and its pages behind it. The owner's
word: fix all six groups, keep the Stage 07 kit as history.

- **What can be measured is written by a script.** `scripts/kit/sync.py` fills "Where it stands", "Tokens it
  reads" with the values of both themes, the css headers, the register in `inventory.md` and `overview.html`,
  and the token totals. `--check` says what is out of date. Rejected: counting by hand once more; 32 of 37
  counts had drifted since Stage 12. The price: the hand-written "For" column of the token tables is replaced
  by the selectors that read the token.
- **Four dead tokens left:** `--font-mono`, `--bg-evidence`, `--line-warning`, `--tracking-caps`. One joined:
  `--opacity-untraced` 0.12, written by hand in two files before.
- **The strip on a phone has one slot** in the theme card, as in the composer row, so names stand on one line.
- **The grip of the composer is six visible dots** (20px, stroke 2.6): at the common stroke it was almost not seen.
- **Codex, second reader:** 22 findings, 21 fixed, one withdrawn on verification (the script does cover both
  patterns: they have their lines in `WEARS`).
- **`design/kit/kit.html` is history,** its frame colours read the roles of the system, so its text is readable.

## Two components leave the system (2026-12-23)

`provlist` and `cardrow` were worn by no screen after v2.2, and the owner said to remove them: the css, the page, the import, the registry entry and the inventory row of each. 58 components remain. For facts about one thing take `.src-stats--band` (source-row), for a way into a section a `.src-card`. The records of Stages 08 to 13 still name them, as history; the last version that holds them is `v2.2`.

### Release v2.3 (2026-12-23)

The design system in line with the product, 6.4 with the proof beside the claim, one slot for the strip on a phone, two unused components out: 22 screens on 51 pages, 58 components, tag `v2.3`. The iPhone simulator walk was done on v2.2; the changes of v2.3 were seen in Chromium only. Not checked: a real iPhone, pulling threads by finger, a screen reader.

## The base of the case (2026-12-23)

`case/` holds facts with sources, the story, three angles and ten pictures (`case/case.html`). The case itself is written in the portfolio project
and the posts in the LinkedIn project, by their own rules, and both read this base. Rejected: writing the case here, because the text would live in
two places, and leaving each project to search 25 folders for its own facts. The angle of the case is A, the proof is the interface (the owner, the same day).

Found on the way: `handoff/handoff.html` and `design/overview.html` had pale text on a light ground since light became the default. The hub pages carry their own dark ground now (`design/_panel.css`).

## The scope is drawn: 2.0 (2026-12-23)

The owner: the text under the title takes much room and leaves the right side empty. Five lines of small text became one line on the left and a drawing on
the right. Every item of the workspace is on one strip; 113 stand in the themes shown, in their colours, 2,791 in smaller themes or alone, 846 are older than 30 days.
The head is 162px high at 1440 (was 252). Build brief stands beside the name, so a tick no longer moves the page. `.scope-more` left: the key says what it hid.
Rejected: a tooltip, a row of plain figures (it fills the space and explains nothing), and a wider picture of the 113, which would show a small share as a large one.
The owner kept `.scope-draw` the same day.

**6.0 and 6.5 say it in two lines.** Under the title stood five lines of small text; now one says what a brief is and one counts. That an old link stays readable follows
from "keeps the evidence it was built from". No drawing: the briefs below carry their own lines.

## The filter opens on a phone (2026-12-23)

Backlog A11-1: on 2.0 in a narrow place "Filter" led nowhere. The owner: close it, IA first, then the component and the screen, and clear the backlog of stale rows.

- **A dialog, not a bottom sheet.** The system has a modal dialog that keeps the focus and closes on Escape (3.6, 7.2); a sheet would be a new look for one screen. IA said "sheet" and now says dialog.
- **Built from what exists:** dialog, group heading, `.toolbar-row`, chip. No new class and no new value.
- **The list changes on "Show 12 themes",** not on every press: it stands behind the dialog and nobody would see it change. Rejected: applying at once.
- **The closing action is an outline.** The filled Build brief of the screen stands behind (R1).
- **Two example numbers are new:** 702 items in 7 days and 3,480 in 90. "Strong only 4" follows from the list: themes five and six are already low signal and the rest rank under them.
- **No movement yet.** `motion.md` kept a slow duration for this moment; the other dialogs open at once, and so does this one until the owner decides.
- **The backlog against the product:** 13 rows closed and 4 half closed, each with its evidence; closed rows stay in the file, as before. One new row, H13-34: the facet chips on a desktop open nothing either.
- **H13-34 closed the same day by the owner:** the three facet chips of the full row open the same dialog. One place to choose at every width. Rejected: a short list under each chip, a new component for one screen.
- **The owner kept** the dialog in place of the sheet and the two example numbers.

## The licence (2026-12-23)

The owner: the work is mine. `LICENSE` keeps all rights and allows reading, a local copy to look at, and a quote with a link. Rejected: MIT and Creative Commons, which would let others use the
design in their products. `THIRD-PARTY-NOTICES.txt` names what is not the owner's: typefaces (OFL 1.1), GSAP, Mermaid from a CDN, the Solar style of the icons, research screenshots. The icon paths were
compared with the published Solar set: none is a copy. A new typeface or library gets its line there in the same step.

## The audit of the whole project (2026-12-29)

35 findings, `design/concept/audit-project.html`. The owner agreed with every recommendation. What was decided:

- **No link of the product opens a wireframe.** "Grey original" left the panel and the samples of the kit open the colour pages. The one way to a wireframe is the hub, `design/overview.html`.
- **What is pressed is what opens.** Four of the six themes opened "Onboarding is confusing", and every quote opened the first one. `design/_sample.js` holds sample data for the six themes and
  the CSV source; the address carries the choice. Rejected: a page for each theme (six more pages, and the quotes would still be shared).
- **The shared brief counts the last 30 days:** 89 of 2,904. This reopens the August 2026 decision (89 of 3,750). The new fact: since D-8 the themes of 2.0 are counted over 30 days, so the brief
  divided a 30-day count by the whole corpus. The Sources block keeps 3,750 and says what it is.
- **One list of what is scrubbed:** names, email addresses and phone numbers. There were four lists.
- **The button stands by what it does:** "Save data settings" under its checkbox (7.2), "Try again" inside the message (3.5).
- **Privacy and Terms in the footer of the app.** The account menu, the mobile menu and the large footer that IA promised are LATER.
- **Text enlarged to 200% at 360:** one threshold, 17rem on the place, in the components that broke. The normal size does not move.
- **The thickness of a bundle says the number in the dialog too:** 42, 28 and 19 were cut to one height on a phone.
- **39 pictures nobody uses stay,** and the exceptions of the look are written in `DESIGN.md`.

### Release v2.4 (2026-12-29)

The scope drawn on 2.0 and its filter dialog, the base of the case, and the repairs of the audit of the whole project: 22 screens on 51 pages, 58 components, tag `v2.4`. Six pictures in `case/shots/` were taken again, because the screens on them had changed. Seen in Chromium only. Not checked: Safari, a real iPhone, a screen reader, whole flows by keyboard, `scripts/handoff/a11y.js` on 45 of the 51 pages.

## The second audit of the project (2026-12-30)

34 findings, `design/concept/audit-project-2.html`. The owner agreed with every recommendation. What was decided:

- **A live link can be disabled at any time:** "Manage link" stands in the row of a shared brief (6.0) and opens 6.3 again. Rejected: a menu in the row, a new thing for one action.
- **A thin theme keeps its label in the public brief.** 6.2 promised it and 6.4 did not show it.
- **The brief carries the themes ticked on 2.0,** by `?themes=` in the address. This closes the limit "Add to brief opens the one example brief". Still an example: the title, and a theme removed or moved on 6.1.
- **2,767 of 2,904 items in no theme stay as they are.** The answer for a careful reader is in `case/docs/case.md`, section 8. Rejected: new numbers, which would touch about every screen.
- **A summary says only what its quotes show.** "The most cited", "several accounts" and "a rollout is on hold" are gone (the last one stayed on 4.1 and 6.4 until 2026-12-31); so is the Salesforce line with no quote behind it.
- **A working source is hours old, a broken one days:** Intercom reads "2 hours ago", 3.5 keeps "2 days ago". Today in the prototype is 4 August 2026.
- **Personal details are scrubbed before anything is stored,** one line everywhere. Rejected: "before synthesis" and "before anything was read", which name later moments.
- **Plans say their limits:** Free has theme names and counts and no quotes; SSO is required on Enterprise.
- **The legal pages promise nothing the sign-up does not have:** no choice of region, no plans at sign-up. The region itself is H13-40. The grey 9.x pages are frozen, so `scripts/rollout/lg.js` names the lines that changed.
- **On a phone a message with its action stands above its drawing** (3.5, the errors of 2.3 and 4.0).
- **A document read later carries dates, not ages** (6.4).
- **The bundle without a name is an exception** in 6.0 and 6.3: a small picture of the brief, written in `DESIGN.md`.
- **R7 asks for the count on the theme panel of 5.0 and 5.1,** not on every provenance line that names a theme. The count already stands on that screen.

Repaired with no question: 13 to 32. To the backlog: 33 and 34 (H13-35 to H13-40). Cut: about 290 lines of `DESIGN.md` that repeated `tokens.css`, `responsive.md` and `motion.md`, 19 lines of `CLAUDE.md`, two unused
primitives, `.summary` and one function. **Finding 32 was wrong in one part:** `.mk-line-mask` is used, GSAP writes that class while the headings of 0.0 rise. It stays.

## The third audit of the project (2026-12-31)

33 findings, `design/concept/audit-project-3.html`. The owner agreed with every recommendation. What was decided:

- **Salesforce: "Two of them say it holds back wider use."** This is what the two quotes say. "The reason a wider rollout is on hold" said more, and it had stayed on 4.1 and 6.4.
- **Free cannot reach the moment that proves Sift.** It shows names and counts and no quotes, and activation is a theme with its evidence. An open question (`research/docs/strategy.md`, H13-41); the screens do not change.
- **A thin theme in a brief is always said on 6.1,** in one line. The full message of 6.2 stays for a thin theme ranked above stronger ones. Before, a brief of two thin themes went out with no word.
- **Growth sells "Roadmap sync, planned".** The link to a roadmap tool is LATER, and usage analytics had no source at all.
- **A message keeps its measure of 116ch,** the one exception to 52ch. Rejected: narrowing it, which would bring back the tall boxes the owner sent back on 2026-12-23.
- **On a phone the main action of 5.1, 7.1 and 7.2 stands on the first screen.** On 5.1 it goes under the explanation. On 7.x the menu is one row without "Account": the tab at the bottom opens the same page.
- **The drawing of 0.0 opens the theme that is pressed,** the rule of 2026-12-29 on one more place.
- **The board of 0.0: in doubt a number is hidden.** Dates, years, IP addresses, versions, amounts and the numbers of orders stay; everything else of 8 digits or more goes. A hidden order is a smaller loss than a shown phone.
- **Steps inside the frame of 0.0 leave no history.** Safari put them in the place of the landing page. The cost: the Back button no longer steps back inside the frame; "Start over" does.
- **A line of the spine is never thicker than a thread** (6.4): a brief of four items was four ropes.
- **A view with scoreable themes is LATER in the research too:** the lean canvas and `research.html` still listed it in the MVP, while `cjm-to-be.md` (item 6) had moved it. The MVP ranks by signal.

Repaired with no question: 9 to 33. The case and its pictures follow the version after the repairs, `v2.5`.

### Release v2.5 (2026-12-31)

The repairs of the second and the third audit: 22 screens on 51 pages, 58 components, tag `v2.5`. Not checked: a real iPhone and Safari, a screen reader, threads pulled by a finger.

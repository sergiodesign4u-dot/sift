# Sift

B2B SaaS that turns scattered customer feedback into clear, prioritized product decisions. Every roadmap item is traceable back to the real user voices behind it.

**Live:** [https://sergiodesign4u-dot.github.io/sift/](https://sergiodesign4u-dot.github.io/sift/) - the project entry page lists every stage and links the ones that are ready. The roadmap sidebar on every page is rendered from the one registry `/_nav.js`, so a new page appears everywhere the moment it is registered there.

---

## Project Status

This table and the `done` flags in `/_nav.js` are the only two places status is written. `CLAUDE.md` holds rules, never status.

| Stage | Status |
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
| Handoff | **Next, not started** (as of 2026-12-15: stages 01 to 12 done and pushed, the cross-stage consistency audit done, `docs/decisions.md` "After Stage 12"). What Stage 13 takes in, all written down: `design/kit/docs/rollout.md` section 6, the subagents' 50 questions sorted by class, 26 of them documentation gaps, the first half of `onboarding-gaps.md`; the open rows of `design/kit/docs/backlog.md` (shown on `design/kit/why.html#backlog`), among them R12-9, R12-11, R12-14, R12-16 and R12-18 marked for after the rollout, R12-19 to R12-25 from the Step 7 critique, R12-26 (states the IA names with no page) and R12-27 (a page for the prose of `DESIGN.md`); two checks: the 4.0 counts read under the 2.0 window of 30 days (owner, 2026-12-15), and the `[?]` on the IBM Plex Mono Reserved Font Name; 8.3 Cookie consent and 8.4 Toast stay outside the product until after the handoff, by decision; the page to node link per page in `rollout.md` table 1b |

---

## Design system

The system is a product of its own, for three readers: the designer tomorrow, the developer at
handoff, and the next Claude session. Start at **[the system guide](design/kit/why.html)**: why it
looks the way it does, where every value comes from, four ways in (the fourth is what a screen must
not do), how it grows, and the backlog of what it still lacks. From there the stand's panel leads to
every foundation, component and pattern page; each one renders with the same
`design/system/index.css` the product screens use, so it cannot drift from them.
How the product answers width (one point, components that measure their place, the measure of a
line) is on **[Responsive](design/kit/responsive.html)**.
How it moves (three jobs, two durations, four curves, less motion as a token override) is on
**[Motion](design/kit/motion.html)**.

## Repository Structure

```
CLAUDE.md            The project rulebook: rules that must hold next session. No status, no report
AGENTS.md            Entry for the Codex critic: what this repo is and what is deliberate here
README.md            This living index and the one status table
docs/decisions.md    What was decided, why, and what was rejected. Never auto-loaded
index.html           Project entry page, deployed at the site root; renders the roadmap from /_nav.js
_nav.js              THE registry: 10 roadmap items (13 stages; 08 to 11 are one group), their pages, and the done flag. Draws every sidebar
_nav.css             The one look of that sidebar; a page links it and describes no nav-* class itself
research/            Stages 01, 02 and 02+ live together, because their files are read and edited together
  research.html      Foundation Research
  personas.html jtbd.html cjm-as-is.html cjm-to-be.html    User Research and CJM
  docs/              research.md, lean-ux-canvas.md, competitors.md, benchmark.md, aarrr.md,
                     ux-patterns.md, strategy.md, live-research.md, quality-check.md,
                     personas.md, jtbd.md, cjm-as-is.md, cjm-to-be.md
  screens/           Captured competitor and benchmark screens
ia/
  flows.html         Base layer: user flows (Mermaid)
  concept-map.html   Base layer: concept-sitemap, navigation, trace matrix
  sitemap.html       Detail layer: the site-map tree of the 10 clusters
  structure.html     Detail layer: node hub, a chip per node page (12 pages carry the 38 nodes)
  _nav.js            Detail layer: the node registry feeding the hub chips
  <node>.html        One black-and-white node page per IA node
  docs/              sitemap.md, flows.md, pages/ (one md per node page), blocks.md (the block bank)
wireframes/          Grey responsive clickable prototype of the whole product
  index.html         The product home page in grey (node 0.0)
  overview.html      The hub: every screen by flow, plus the coverage map
  _nav.js            The screen registry, the in-frame globals, and the wireframe-only side panel
  _wf.css            Shared grey stylesheet; the structural contract, never colored
  <screen>.html      Base page = success state; <screen>-<state>.html = one page per real state
  docs/              screens.md, conventions.md, critique.md
voice/
  voice.html         Voice: principles, dictionary, forbidden list, microcopy
  docs/              voice.md, microcopy.md
design/              The roof of the whole visual half. Product screens sit flat here, material in subfolders
  synthesis*.html    First color copies of the wireframe screens, seeded by stage 06
  shared-brief.html  The contrast screen: the public read-only document
  system/            THE CODE of the design system. A package that could be lifted out whole
    CLAUDE.md        Eight rules that load when work happens in this folder
    tokens.css       primitive + semantic + the light pair. Colour through roles, geometry direct
    base.css         reset, type ground, the one focus ring, two layout utilities
    index.css        THE stylesheet a screen links: tokens, base, components by level, then patterns
    components/      one file per component (54)
    patterns/        fixed compositions on three or more grey screens (2): composition only, no colour
    one-off.css      blocks that stand on one screen, imported after the organisms
    fonts.css fonts/ the typefaces, self-hosted (Inter, IBM Plex Mono, OFL); imported first, so no page calls a third party
  kit/               THE SHOWCASE of the system
    overview.html    The hub: foundations, components by purpose, the stage table, backlog
    components.html  Every component in one table, by category, with its level
    <component>.html One page per component: Overview, Technical, History
    architecture.html color.html typography.html geometry.html icons.html   the foundations
    pixel-proof.html The Verification group: the before/after proof, the critique, the numbers
    _states.js       Draws a component page's state matrix from the product's own state rules
    _nav.js _page.css  the registry of pages and the stand's own chrome, with the theme switch
    docs/            tokens-audit.md, census.md, architecture.md, inventory.md, backlog.md, critique.md,
                     responsive.md, motion.md (Stage 11: census, moment inventory, character references, the register),
                     rollout.md (Stage 12: the contract, the batches, the reconcile, the close)
    screens/         State snapshots (hover, focus); proof/, the Stage 08 pixel-proof frames; patterns/, Stage 09 Step 1 (the 11 moved pages, and 6.3 under R1)
    shell.html       Frozen Stage 07 stand of the shell, on the system
    kit.html         Frozen Stage 07 smoke stand, on the system
  overview.html      The hub: screens by flow, the coverage map, and the way into the kit
  _nav.js            DESIGN_NAV, the colour-stage registry; renders the panel and the hub lists
  _panel.css         The chrome of the colour stage: the screen panel and the hub. Never product
  index.html         0.0 Home, the product home page in colour. The one indexed screen
  <screen>.html      Colour copies, same file names as wireframes/. Assembled from design/system/index.css
  screens/           Before and after pairs, two viewports, captured with Playwright
  visuals/           The image set and its prompt. Holds only its README by decision: this product carries no photography
  concept/           How the language was found
    directions.html  Three layout directions of one brand
    concept.html     The stand of the chosen language
    docs/            concept.md, references.md
    assets/          Brand plates
scripts/shoot-states.js  Re-takes a component page's hover and focus snapshots (Playwright)
scripts/rollout/     Stage 12 instruments: lib.js (serves the repo to Playwright), gate.sh, accept.js, textcheck.js,
                     cover.js, census.js, census-fold.js, md2ov.py, ovcheck.js, lg.js
DESIGN.md            The product design language: tokens in two levels, both themes, declared literals, origins
DESIGN-artifacts.md  Draft design language from the chosen brand plate; every value carries its origin
```

Each stage owns one folder holding its deployed html flat plus its markdown under `docs/`. Two folders deliberately collect several stages: `research/` (01, 02, 02+) and `design/` (06 and everything after), because those files are read and changed together. Empty folders are never created ahead of their stage: the route through the project is shown by the registry, not by the file system.

---

## Research Documents (`research/docs/`)

- [research.md](research/docs/research.md) - Master synthesis, single source of truth: intro (incl. what research confirmed / refuted / changed vs the brief), strategy, AARRR, competitors, benchmark, patterns, conclusions, live re-research, founder decisions
- [lean-ux-canvas.md](research/docs/lean-ux-canvas.md) - Lean UX Canvas v2 (Jeff Gothelf): the one-sheet strategy, 8 blocks incl. riskiest assumption and smallest test
- [strategy.md](research/docs/strategy.md) - Product strategy: objectives, segments, business model, riskiest assumption, H1 reformulation, locked founder decisions (D1-D3)
- [competitors.md](research/docs/competitors.md) - Competitor landscape: HARD, SOFT, ASPIRATIONAL, plus matrix and gaps
- [benchmark.md](research/docs/benchmark.md) - Trust in synthesis: cross-category best-in-class scores and mechanisms
- [aarrr.md](research/docs/aarrr.md) - AARRR funnel model with one metric and one MVP decision per stage
- [ux-patterns.md](research/docs/ux-patterns.md) - UX pattern selection and rationale
- [live-research.md](research/docs/live-research.md) - Adversarial verification artifact: 8 claims tested, 6 confirmed, 0 killed
- [quality-check.md](research/docs/quality-check.md) - Source audit: every quantitative claim checked against a cited source
- [personas.md](research/docs/personas.md) - People observations and three personas (Overloaded PM, Product Lead, Signal Supplier)
- [jtbd.md](research/docs/jtbd.md) - JTBD job hierarchy, matrix, and the 3 MVP-core jobs
- [cjm-as-is.md](research/docs/cjm-as-is.md) - As-Is journey of the Overloaded PM: 6 phases, emotions and barriers from mined voice-of-customer (19 verbatim quotes, marked signal / pattern), the emotional curve, and 5 growth zones
- [cjm-to-be.md](research/docs/cjm-to-be.md) - To-Be journey: each step traced to an As-Is barrier or job, the projected emotional curve, and the sharpened MVP backlog

**Main CJM conclusion:** the deepest As-Is pain is Phase 6, defending the roadmap when a stakeholder's anecdote outweighs the PM's unciteable evidence ("evidence is nothing in the face of a hippo", sentiment -5, a strong pattern). To-Be inverts exactly that point (the largest lift, -5 to +4) with a live, traceable evidence chain (theme, to items, to verbatim quote) plus a shareable evidence brief.

---

## Information Architecture Documents (`ia/docs/`)

- [sitemap.md](ia/docs/sitemap.md) - The IA data source: 7 core entities traced to jobs, the detailed node map (10 clusters, 39 nodes `X.Y` with type, group, index, includes, transitions), the navigation model with depth to the main job in taps, and the job trace matrix. The node map is the data behind sitemap.html (tree) and structure.html (hub).
- [flows.md](ia/docs/flows.md) - Five user flows (Mermaid) for the primary and related jobs, each traced to a CJM To-Be phase, with decision points, empty / error / loading states, and color by outcome
- [pages/](ia/docs/pages/) - Detail Layer: one markdown source per node plus the per-page template. Each has a black-and-white node page under `ia/`.

**Main IA conclusion:** the structure is derived from the jobs, not a competitor menu. The main-job surface (Synthesis view) is home at tap 0; the full trust chain to raw evidence is 2 taps; capturing the defensible call is 1 tap. No user-facing screen is an orphan. SEO ahead: only Home and Legal are indexed (full A-E block); the whole app is noindex, and the public Shared brief is public to view but noindex (customer data).

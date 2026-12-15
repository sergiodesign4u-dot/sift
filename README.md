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
| Information Architecture | Base layer done. Detail layer done for 39 nodes and **reopened** to add the missing block bank (`ia/docs/blocks.md`), the source the page composition never had |
| Wireframes | **Done, rebuilt on the block bank** (17 screens, 38 pages). Composition traces to `ia/docs/blocks.md`; states keep their screen's blocks; one stage panel replaced the top bar plus rail; critique run on two instruments (Claude in a browser, Codex read-only), 11 findings, all fixed |
| Voice | Done (4 principles, dictionary, forbidden list, microcopy rules; every screen rewritten; voice.html deployed). Re-runs over whatever blocks the wireframe rebuild adds |
| Concept | **Done.** Brand plate B chosen and entered into `DESIGN-artifacts.md`; five attributes, each signed to a data line; the etalon and its three states plus the public brief in color in `design/`; the split-evidence direction re-read against the rebuild and deferred with the reason; audited (targets, focus, contrast, overflow) and the before / after on `concept.html` |
| UI + Visual | **Done.** `DESIGN.md` read out of the code; the inventory of the whole product (50 components, 3 levels, 13 one-offs); the kit `design/kit/kit.css` (arrived by `git mv`, `:root` byte for byte) with `shell.html` and the stand `kit.html`; no photography, by a stated decision, with the one prompt held ready; the sample of 7 screens plus the 2 seeds, 23 pages in colour, each assembled from the kit and carrying no style of its own; two-part navigation (`design/_nav.js` panel, `design/overview.html` hub with the honest coverage map); critique on three instruments, 9 findings fixed and 1 withdrawn on verification. **In colour: the sample of 22 pages; the rest of the product (15 grey-only pages) waits for Stage 12, Rollout,** and the Stage 08 dry run listed what the system still lacks for it |
| Tokens + Components | **Done.** The flat Stage 07 kit split into `design/system/`: `tokens.css` in two levels (81 primitives; 29 semantic declarations, every one with a light pair), `base.css`, `index.css` importing 50 component files by level, the one stylesheet a product screen may use; `kit.css` deleted. The showcase in `design/kit/`: foundations, a page per component (card format, live state matrix), the hub. Consolidation turned 248 class rows into 63; the census measured before and after the system; the theme pair stress-tested twice; the 22 colour screens moved with every pixel difference explained by a named line (`design/kit/pixel-proof.html`). Step 9: the critique in five independent sets plus a second Codex pass, 30 rows fixed, 10 withdrawn on verification, 20 to the backlog; the one real contrast failure (the breadcrumb, 3.44) was hidden in an opacity no walk multiplied. Log: `design/kit/docs/critique.md` |
| Design System | **Done.** Stage 09 (2026-11-26) made the system a product with its own users. Two patterns in `design/system/patterns/` (Grouped list, Filtered list), each from three grey screens, 11 colour pages moved onto them at 0 px; nine usage rules R1 to R9, each with its source, on `architecture.html#usage` and as Limits on the pages they name; the patterns showcase; the system guide `design/kit/why.html`; the contribution rule in `CLAUDE.md`, `design/system/CLAUDE.md`, `architecture.md` and `DESIGN.md` (six kinds of new, the sixth, a block on one screen, added at Step 6). The self-sufficiency test built the next real screen, 5.0 Evidence source and its state 5.1, from the system alone; what it lacked became backlog rows, and the owner closed three of them through the system (the raw item, the 51st component; the copy action's done form; R7 widened). Step 6: the critique in four independent sets (Codex read-only, a clean-context reader building 3.6, Claude in the browser, `/impeccable audit`) plus a second Codex pass: 28 found, 14 fixed, 10 withdrawn on verification, 4 deferred; the backlog shown in full on `why.html#backlog`, 40 rows with ID, level and priority. Proof: `design/kit/pixel-proof.html#s09`; log: `design/kit/docs/critique.md`. The roadmap group stays in progress (2/4) until Animation closes it |
| Responsive | **Done.** Stage 10 (2026-11-27) made the wide screen deliberate instead of the phone stretched, and kept 360 to the pixel. One viewport point, `--bp-shell-wide` 37.5rem, named by the change it makes (the shell swap: the sections move into the header, one navigation carrier at any width); every other width answer is a component measuring its own place, 17 `@container` queries on a register in `responsive.md`; 0 `@media` in a screen file. Type and spacing in rem, the heading steps fluid on `clamp()`; continuous text stops at `--container-text` (52ch). The audit covers all 37 screens (same 13, wider 24, new behaviour 0: no split view, Step 5 in its short form); 30 of 51 components and both patterns adapt, the other 21 each with a reason in `inventory.md`. Step 6: the width sweep (91 pages, 49 widths, 4459 frames, twice) plus Codex read-only, a clean-context reader, Claude in the browser and `/impeccable audit`; at 360, 24 of 24 screens 0 px against the close of Stage 09. Page: `design/kit/responsive.html`; proof: `design/kit/pixel-proof.html#s10`; log: `design/kit/docs/critique.md`. The roadmap group stays in progress (3/4) until Animation closes it |
| Animation | **Done.** Stage 11 (2026-11-28 to 2026-12-02) put motion into the system, not onto the screens. Every movement does one of three jobs (connection, status, response) on a state that exists: 3 durations, all tokens (`--dur-fast` 120ms, `--dur-base` 240ms, `--loop-period` 1.4s), 4 curves, 1 distance; 0 literals in components, 0 `transition: all`, 0 layout properties, motion only on `transform` and `opacity` where it travels. Less motion is a token override in `tokens.css`, proved on 92 pages at 360 and 1280 (0 elements above 1ms, no safety net, no state lost); the skeleton loop is replaced by its still bar. No motion between documents (fork A) and none on the viewport point. C1, the selection bar, is the one movement that travels; the head action waits for it to leave. Critique in five sets (computed style, Codex read-only, a clean-context reader, Claude, the detector): `design/kit/docs/critique.md`, "Stage 11"; proof on `design/kit/pixel-proof.html#s11`. Record: `design/kit/docs/motion.md` (the census, 41 moments, table C, the register, the tone check, what the override does not reach, the slice by screen for Stage 12), shown on `design/kit/motion.html`. 13 moments wait for a state: backlog A11-1 to A11-13. Next: Stage 12, the rollout |
| Rollout | **In progress** (Stage 12, from 2026-12-03). Steps 1 to 4 done: the estimate (16 grey pages, 3 batches), the debts closed before the fanout, the contract in `design/kit/docs/rollout.md`, batch 1 (3.3, 3.6, 7.1, 7.3) as the contract gate, batch 2 (1.0 Auth, six pages), batch 3 (8.0 to 8.2, 9.0 to 9.2; second round after the owner's answers Q-27, Q-28, Q-33). Every batch accepted in the browser and registered. Coverage map: 20 screens in colour, 0 grey; no screen links into `wireframes/`. Record: `rollout.md` sections 5 to 7, shown on `design/overview.html#rollout`; instruments in `scripts/rollout/`. Step 5 measured (2026-12-05): the census over the whole product, 40 pages, the three lists in `design/kit/docs/census.md`, the register and every "stands on" line rewritten from it. The owner's decisions applied (2026-12-07): `.link` underlined at rest, `.link--muted` and `.redacted` removed, `.bc-sep` given its rule, R12-3, -4, -5, -10 closed and R12-15 half; 3.3, 3.5, 7.1, 7.2, 9.0 to 9.2 rebuilt by new agents and accepted; measured again: list 2 and list 3 empty but the withdrawn `.sprite`. Step 6, the reconcile (2026-12-15): the registry against the disk and the map walked by `cover.js` (40 entries, 40 opened, 40 clean with their states), 8.3 and 8.4 on the map as "outside the rollout" with the reason, the roadmap item pointed at `design/index.html` and done, robots and the 0.0 head set from the IA nodes, the gate clean on 40 of 40; `microcopy.md` brought current in every section (B-31 closed; text not found 299 runs before, 5 after, all Q-44). The owner's answers applied the same day: `home.md` and `ia/home.html` synced from the 0.0 page (Q-44), the 3.4 footer and the strip on 6.3 generating kept (Q-45, Q-46), the 7.0 plan line replaced by a Growth line and 7.0 rebuilt by a new agent under the contract (Q-49); text not found 0 on 40 pages. Next: Step 7, critique and close. |
| Handoff | Not started |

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
  structure.html     Detail layer: node hub, a chip per node
  _nav.js            Detail layer: the node registry feeding the hub chips
  <node>.html        One black-and-white node page per IA node
  docs/              sitemap.md, flows.md, pages/ (one md per node), blocks.md (block bank, in progress)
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
    CLAUDE.md        Six rules that load when work happens in this folder
    tokens.css       primitive + semantic + the light pair. Colour through roles, geometry direct
    base.css         reset, type ground, the one focus ring, two layout utilities
    index.css        THE stylesheet a screen links: tokens, base, components by level, then patterns
    components/      one file per component (51)
    patterns/        fixed compositions on three or more grey screens (2): composition only, no colour
    one-off.css      blocks that stand on one screen, imported after the organisms
  kit/               THE SHOWCASE of the system
    overview.html    The hub: foundations, components by purpose, the stage table, backlog
    components.html  Every component in one table, by category, with its level
    <component>.html One page per component: Overview, Technical, History
    architecture.html color.html typography.html geometry.html icons.html   the foundations
    pixel-proof.html The Verification group: the before/after proof, the critique, the numbers
    _states.js       Draws a component page's state matrix from the product's own state rules
    _nav.js _page.css  the registry of pages and the stand's own chrome, with the theme switch
    docs/            tokens-audit.md, census.md, architecture.md, inventory.md, backlog.md, critique.md,
                     responsive.md, motion.md (Stage 11: census, moment inventory, character references, the register)
    screens/         State snapshots (hover, focus); proof/, the Stage 08 pixel-proof frames; patterns/, Stage 09 Step 1 (the 11 moved pages, and 6.3 under R1)
    shell.html       Frozen Stage 07 stand of the shell, on the system
    kit.html         Frozen Stage 07 smoke stand, on the system
  overview.html      The hub: screens by flow, the coverage map, and the way into the kit
  _nav.js            DESIGN_NAV, the colour-stage registry; renders the panel and the hub lists
  _panel.css         The chrome of the colour stage: the screen panel and the hub. Never product
  index.html         0.0 Home, the product home page in colour. The one indexed screen
  <screen>.html      Colour copies, same file names as wireframes/. Assembled from design/system/index.css
  screens/           Before and after pairs, two viewports, captured with Playwright
  visuals/           The image set and its prompt. Empty by decision: this product carries no photography
  concept/           How the language was found
    directions.html  Three layout directions of one brand
    concept.html     The stand of the chosen language
    docs/            concept.md, references.md
    assets/          Brand plates
scripts/shoot-states.js  Re-takes a component page's hover and focus snapshots (Playwright)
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

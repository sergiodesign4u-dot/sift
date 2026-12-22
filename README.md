# Sift

B2B SaaS that turns scattered customer feedback into clear, prioritized product decisions, each traceable back to the real user voices behind it.

- **Repository:** [github.com/sergiodesign4u-dot/sift](https://github.com/sergiodesign4u-dot/sift)
- **Product:** [the clickable product in colour](https://sergiodesign4u-dot.github.io/sift/design/index.html), starting at 0.0 Home
- **Design system:** [the showcase](https://sergiodesign4u-dot.github.io/sift/design/kit/overview.html), foundations, components and patterns on the stylesheet the product uses

Start with **[the handoff page](https://sergiodesign4u-dot.github.io/sift/handoff/handoff.html)**: the one page that explains the package, its boundary, and where every answer lives.

---

## How to run it

There is nothing to build or install. Open the product link above, or clone the repository and serve its root with any static server (the pages use relative paths and need no network beyond the server). The [project entry page](https://sergiodesign4u-dot.github.io/sift/) lists every stage of the work; the roadmap on each page is drawn from `/_nav.js`.

This is a clickable product, not an application: no data, no API, no router. Every screen and every state is its own static page in `design/`, named `<screen>-<state>.html`.

## The design system

The code is in [`design/system/`](design/system/): `tokens.css`, `base.css`, one file per component, the patterns, and `index.css`, the one stylesheet a screen links. Its rules are in [`design/system/CLAUDE.md`](design/system/CLAUDE.md). The showcase starts at [the system guide](design/kit/why.html); how the product answers width is on [Responsive](design/kit/responsive.html), how it moves on [Motion](design/kit/motion.html).

## Behaviour

What each flow does step by step, its states, edge cases and validation, every line with its source (a screen, a flow, or an IA node): [`handoff/docs/behaviour.md`](handoff/docs/behaviour.md).

## The map

Which components and microcopy keys stand in every zone of every screen, which tokens each component reads, and the reverse list of what moves if a token changes. Taken from the code by `scripts/handoff/map.js`: [`handoff/docs/map.md`](handoff/docs/map.md).

## Accessibility

What the product does for focus, contrast, width, text size and motion, where each item lives in the code, how to check it in a minute, and the open debts: [`handoff/docs/a11y.md`](handoff/docs/a11y.md). One command re-runs every check: `node scripts/handoff/a11y.js`.

## Handoff

The handoff page renders the three documents above together with the route through the repository, the theme, who decides, and what was left out on purpose: [`handoff/handoff.html`](handoff/handoff.html). What a reader with no history could not find, and what closed it: [`handoff/docs/onboarding-gaps.md`](handoff/docs/onboarding-gaps.md).

---

## Project Status

This table and the `done` flags in `/_nav.js` are the only two places status is written. `CLAUDE.md` holds rules, never status. A row is the status of a stage, written when that stage closed, so its numbers are those of its date; the current numbers are in the registries (`design/_nav.js`, `design/kit/_nav.js`) and on the pages. A feature added after the handoff gets no row here: it registers in `design/_nav.js` (the panel and the coverage map) and its decision goes to `docs/decisions.md`.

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
| Handoff | **In progress** (Stage 13, from 2026-12-15). Done: Steps 1 to 6 (the clean reader's audit, the behaviour spec, the map, the accessibility checklist, `handoff/handoff.html` with this README, the release: tag `v1.0` on `b03fff0`, a clean clone tested). Step 7 under way: `handoff/docs/one-shot.md` written and shown on the handoff page; exam run 1 on 8.3 Cookie consent gave 17 gaps, closed 2026-12-22 (10 in the documentation, 7 as backlog H13-15 to H13-21, the probe screen deleted; `handoff/docs/onboarding-gaps.md` section 4). Exam run 2 on 8.4 Toast gave 18 against a gate of fewer than 17, not passed: 13 closed in the documentation, 3 new backlog rows (H13-22 to H13-24), 2 known already, the probe deleted. Exam run 3 on the unmapped-column error of 3.2 gave 14 against fewer than 16, **passed**; the page is kept (`design/connect-csv-unmapped-error.html`). Step 7 is closed. Step 8 under way: the critique is taken and its findings fixed (`handoff/docs/onboarding-gaps.md` section 7). the `CLAUDE.md` Handoff section is written. **Next:** the backlog in full on `why.html` (H13-28), the stage checklist, the tag and the close |

---

## Route through the repository

| Folder | What is inside |
|---|---|
| [`research/`](research/) | Why the product exists: [`docs/research.md`](research/docs/research.md), the synthesis and single source of truth, with personas, jobs, both journeys and the strategy beside it |
| [`ia/`](ia/) | The information architecture: [`docs/flows.md`](ia/docs/flows.md), [`docs/sitemap.md`](ia/docs/sitemap.md) with the MVP and LATER cut, and one md per node in [`docs/pages/`](ia/docs/pages/). A new screen is written here first |
| [`wireframes/`](wireframes/) | History of the process: the grey prototype, frozen since Stage 05 and not a source of truth. It is why every screen exists twice; the colour copy in `design/` is the product, and no product page links into the grey (`scripts/rollout/gate.sh` checks it) |
| [`voice/`](voice/) | The voice and [`docs/microcopy.md`](voice/docs/microcopy.md), the one owner of every interface string |
| [`design/`](design/) | The product, flat in the folder, with [the hub](design/overview.html) of screens by flow; `system/` the code, `kit/` the showcase and its documents, `concept/` how the language was found |
| [`handoff/`](handoff/) | The handoff page and its four documents |
| [`docs/decisions.md`](docs/decisions.md) | What was decided, why, and what was rejected, stage by stage |
| [`scripts/`](scripts/) | The instruments: `rollout/` for acceptance and text checks, `handoff/` for the map, the accessibility run and the handoff page. The first lines of each script give its command |
| `CLAUDE.md`, `AGENTS.md` | The rules that load into an agent's session (Claude, and Codex as the critic) |
| [`DESIGN.md`](DESIGN.md) | The design language read out of the code: tokens in two levels, both themes |

# Motion - Sift

*Stage 11 (Animation). How the product moves, and why each movement exists. Motion lands on states
that already exist (Stage 08); it never creates one. Every movement does one of three jobs:
CONNECTION (where did this come from), STATUS (is it still working), RESPONSE (was my action taken).
A moment with none of the three is not here, and has no animation.*

*Visible place: `design/kit/motion.html`, the fourth child of the Design System group, built at
Step 2: every section of this file has a section there, with live examples of each token.*

*Internal document, English. No em dash anywhere in this file. This file is the source; where
`motion.html` or a component page disagrees with it, this file wins and the page is rebuilt.*

Sections, in the order the stage fills them:

1. The census: what moved before Stage 11 (Step 1)
2. The moment inventory (Step 1)
3. Character references, table C (Step 1)
4. The register of durations, curves and distances, and less motion (Step 2)
5. Components: motion on the states that exist (Step 3)
6. Tone, cross-document moves, the viewport point (Step 4)
7. Frame cost, and what the token override does not reach (Step 5)
8. Screen to moments, the slice for Stage 12 (Step 6)
9. Threads that move, and the browser of 0.0 (the owner, 2026-12-22)

Screens are named by their IA node, as in `wireframes/_nav.js`.

---

## 1. The census: what moved before Stage 11

Two halves, measured on 2026-11-27. **Source:** grep for `transition`, `animation`, `@keyframes`,
`scroll-behavior` and any `ms` / `s` value over four corpora. **Output:** Playwright computed style
(`transitionProperty`, `transitionDuration`, `transitionTimingFunction`, `animationName`,
`animationDuration`, `animationIterationCount`) on every element of all 25 colour pages and all 66
stand pages, at 360 (`clientWidth === 360`, confirmed) and at 1280, once normally and once with
`prefers-reduced-motion: reduce` emulated. 1950 moving element-states in the first pass.

### The numbers

| What | Count |
|---|---|
| Different durations | **3**: 150 ms (16 property slots), 120 ms (6), a 1.4 s infinite loop (1) |
| Different curves | **2**: the token `--ease` `cubic-bezier(0.22,1,0.36,1)`, and the browser default `ease` where a rule omitted the curve (3 slots) |
| Transitions on a layout property (width, height, top, left, margin, padding) | **0** |
| `transition: all` written | **0** |
| Transitions on `transform` or `opacity` | **0**. All 14 transitions animate paint: colour, background, border colour |
| Transitions on `box-shadow` or `filter` | **0** |
| Elements still moving under reduce | **0 of 1950**, only because of the safety net in `base.css` (below) |
| Elements obeying a token override | **0**: no motion token exists yet |
| Motion in `design/*.html` screens | **0** rules, 0 `<style>` blocks. Nothing to cut |
| Motion in the stand (`design/kit/*.html`, `_page.css`, `design/_panel.css`) | **0** rules |
| Motion in `wireframes/` | **0** rules. Frozen, read only |

### Source, line by line

| file:line | What moves | Property | Duration | Curve | Verdict |
|---|---|---|---|---|---|
| `tokens.css:223` | the one curve | - | - | `--ease` 0.22,1,0.36,1 | stays; the base of the curve set at Step 2 |
| `base.css:17` | anchor jumps | `scroll-behavior: smooth` | browser | browser | stays: it carries the eye from a citation chip to its evidence on 4.0 (moment C4); already `auto` under reduce |
| `base.css:72-78` | **the safety net, placed first** (Stage 08): `*, *::before, *::after { transition: none !important; animation: none !important }` under reduce | all | - | - | comes out at Step 2, replaced by the token override; may return LAST at Step 5, only after the reduce audit passes without it |
| `button.css:38`, `:87` | Button hover and press; icon button | background-color, border-color, color; color | 150 | `--ease` | literal to token |
| `input.css:25` | Input hover and focus | border-color | 150 | `--ease` | literal to token |
| `checkbox.css:23` | Checkbox hover and checked | background-color, border-color | 150 | `--ease` | literal to token |
| `chip.css:29` | Chip hover and on | color, border-color, background-color | 150 | `--ease` | literal to token |
| `citation.css:36` | Citation hover | background-color, color | 150 | `--ease` | literal to token |
| `theme-card.css:40`, `:49` | row hover; drill arrow | `background` shorthand; color | **120**; 150 | `--ease` | literal to token; shorthand to `background-color` |
| `cardrow.css:16` | row hover | background-color | **120** | `--ease` | literal to token |
| `snippet.css:21` | row hover | `background` | **120** | `--ease` | literal to token; shorthand |
| `source-row.css:32` | row hover | `background` | **120** | `--ease` | literal to token; shorthand |
| `brief-row.css:26` | row hover | `background` | **120** | `--ease` | literal to token; shorthand |
| `account-shell.css:22` | nav link hover | color; `background` | 150; **120** | **`ease`**; `--ease` | two durations and two curves on one element |
| `app-header.css:45` | tab hover | color, background | 150, 150 | **`ease`** (omitted) | curve drift; literal to token |
| `skeleton.css:22`, `:27` | the shimmer loop | `background-position` (paint) | 1.4 s, infinite | `--ease`: an ease-out on a loop, so the cycle is uneven | STATUS stays; property and curve decided at Step 5; static under reduce |
| `/_nav.css:78`, `:142`, `:174` | the roadmap sidebar | color, background | 150 | `ease` | prototype chrome, not product; outside the product's motion rules |

### Output, grouped by role

The same job carries two numbers. This is the drift a file-by-file read does not show.

| Role | Components | Duration | Curve | Verdict |
|---|---|---|---|---|
| RESPONSE, hover tint of a control | Button, Chip, Citation, Checkbox, App header tab | 150 | `--ease`; the header tab `ease` | **drift**: one job, 120 and 150, two curves |
| RESPONSE, hover tint of a row | Theme card, Snippet, Source row, Brief row, List row link, Account nav (background) | 120 | `--ease` | (the same drift as the row above) |
| RESPONSE, hover ink of text | Icon button, Theme drill, Account nav (color), Chip, Citation | 150 | `--ease`; the account nav `ease` | curve drift on one element |
| RESPONSE, field border | Input, textarea, select | 150 | `--ease` | consistent |
| STATUS, loop | Skeleton bar on 2.2, 4.2, 6.3 and their kit pages | 1.4 s, infinite | `--ease` | uneven cycle, paint property |
| none: the state exists, the transition does not | Inline text link, Breadcrumb, Legal TOC, Legal document links | 0 | - | **a component nobody named**: four declared hovers with no transition |

---

## 2. The moment inventory

Two corpora, because the three jobs come from different places. **B1**, the screen corpus (the 37
grey screens in `wireframes/` plus `ia/docs/flows.md`), gives CONNECTION and STATUS: events on the
path. **B2**, the state register (all 51 components and 2 patterns of `inventory.md`, each state
checked against its css), gives RESPONSE: a flow map never names the hover of a button. The level
column is what Step 3 sorts by. "Dur." is the duration the job asks for, not a number.

### B1. In-document moments

| # | Screen | Event | Job | Owner | Level | Dur. | State |
|---|---|---|---|---|---|---|---|
| C1 | 2.0 | a theme is checked: the selection bar appears, the head action leaves | CONNECTION | Selection bar, triggered in Screen shell | 2 + 3 | base | exists: `.app:has(.theme .check:checked) .selbar`, display none to flex |
| C2 | 2.0, narrow | the compact "Filter" button opens a filter panel | CONNECTION | Toolbar (compact) | 2 | slow | the state exists since 2026-12-23 (A11-1): a dialog. It opens at once, as the dialogs of 3.6 and 7.2 do; a movement for it is the owner's decision |
| C3 | 2.0, 4.0 | "Load 6 more themes": rows arrive below | CONNECTION | the "Load more" foot, a candidate pattern | pattern | base | **STATE NEEDED**: appended rows, a busy foot (A11-2) |
| C4 | 4.0, 4.1 | a citation chip lands on its evidence row on the same page | CONNECTION | Citation, Evidence snippet as target | 1 + 2 | base | partial: the scroll exists (`scroll-behavior: smooth`), the "arrived" form of the row does not (A11-3) |
| C5 | 6.1, 6.2 | "Generate share link" opens the 6.3 dialog over the brief | CONNECTION | Dialog | 3 | slow | **STATE NEEDED**: the dialog over its underlay; today 6.3 is its own page (A11-4) |
| C6 | 6.1, 6.2 | "Add themes" opens a theme picker | CONNECTION | none in the register | - | slow | **STATE NEEDED**: the picker in any form (A11-5) |
| C7 | 6.2 | a thin theme placed high: the warning band appears | CONNECTION | Notice band | 2 | base | partial: the after exists, the before does not (A11-6) |
| C8 | 3.6 | "Disconnect Intercom" opens its confirm | CONNECTION | Dialog | 3 | base | the state exists since `v2.2` (A11-7 closed): a modal dialog. It opens at once; a movement for it is the owner's decision |
| C9 | 7.2 | "Delete account" asks to confirm | CONNECTION | Dialog | 3 | base | the state exists since `v2.2` (A11-8 closed): a modal dialog. It opens at once; a movement for it is the owner's decision |
| C10 | 8.4 | an action took effect: the toast rises from the bottom edge, and leaves the same way | CONNECTION | Toast | 2 | base | exists since 2026-12-22, the values of C1: `--dur-base`, `--ease-enter` in, `--ease-exit` out, `--move-md` |
| S1 | 2.2 | skeleton cards while 3,750 items are clustered, far above 300 ms | STATUS | Skeleton card and bar | 2 + 1 | loop | exists |
| S2 | 2.2 | the phase strip: done, current, upcoming | STATUS | Phase strip | 2 | base | exists (per-step states). **No motion** (Step 6, the owner's decision): each step is drawn as its own document and arrives with it (fork A); a live advance inside one document is a state that does not exist, A11-13 |
| S3 | 4.2 | skeletons while 42 items and their citations open | STATUS | Skeleton card and bar | 2 + 1 | loop | exists |
| S4 | 6.3 | "Generating share link" gives way to the live link | STATUS | Dialog, generating form | 3 | base | exists, as two pages |
| S5 | 3.0, 3.5 | the Intercom row "Syncing", resolving to "Sync failed" | STATUS | Source row, Status tag, Notice band | 2 | base | partial: syncing and failed exist, "Synced" is not drawn (A11-12) |
| S6 | 3.6 | "Re-import from Intercom" runs | STATUS | Button, busy | 1 | base | **STATE NEEDED** (A11-9) |
| S7 | 3.3 | waiting for the Intercom approval window | STATUS | Button, busy, or a waiting block | 1 | base | **STATE NEEDED** (A11-9) |
| S8 | 3.2 | uploading and parsing 840 rows | STATUS | the file drop, one-off | one-off | base | **STATE NEEDED**: uploading (A11-10) |
| S9 | 7.2 | "Export data" prepares the download; its length is `[?]` | STATUS | Button, busy | 1 | base | **STATE NEEDED** (A11-9) |

"Copy quote" to "Quote copied" was found on the screens too; it is R3 under Button below, because
its done form already exists in the system (`kit/button.html:143`, Stage 09).

Rejected, with the reason: the theme quote unclamp (no expand control, the whole row is a link); a
dialog scrim (no underlay anywhere); a toast (none existed; built 2026-12-22 as C10); the
FAQ on 0.0 (a static list); "Disable link" on 6.3 (no state or confirm drawn, an open question);
remove and reorder in the composer (no job; dragging is A11-11); chip toggles and CSV mapping
(an instant recompute; the chip's `on` is its own RESPONSE); the sort control (a plain label); the
seat meter fill (decoration); scroll reveal or hero motion on 0.0 (no job); the tab switch and the
37.5rem swap (below).

### B1. Moves between documents

Every screen is its own html document, so an ordinary `transition` reaches none of these. 26 moves
in the five flows; a job is nameable on 9. The fork (do not animate, `@view-transition`, or a flow
of its own) is Step 4. Theme loading and theme error carry no node number of their own in the
wireframe registry; they are named by file.

| # | From | To | Flow | Job if it could move |
|---|---|---|---|---|
| X1 | 2.0, a row | 4.0 | 0, 2 | CONNECTION: the row becomes the theme header |
| X2 | 4.0, a snippet | 5.0 | 0, 2, 3 | CONNECTION: the snippet becomes the raw item |
| X3 | 5.0, "Back to theme" | 4.0 | 0, 2 | CONNECTION, reverse |
| X4 | 3.0 and 3.5, "Manage" | 3.6, and back | 1 | CONNECTION: the row becomes its detail |
| X5 | 6.1, "Generate share link" | 6.3 generating | 0, 4 | CONNECTION (the same moment as C5) |
| X6 | 6.3 generating | 6.3 generated | 0, 4 | STATUS resolving (S4) |
| X7 | 3.2 "Import", 3.3 and 2.3 "Try again" | 2.2 | 1, 2 | STATUS begins |
| X8 | 2.2 | 2.0, 2.3 or 2.1 | 0, 1 | STATUS resolves; no link in the grey, by flow only |
| X9 | `theme-error` "Try again" to `theme-loading`; `theme-loading` to 4.0 or `theme-error`; 3.5 "Try again" to 3.0 | | 1, 2 | STATUS begins or resolves |
| X10 to X26 | the shell tabs; 0.0 to auth and the app; 1.0 and 1.1 into the app; 6.0 and 6.1 back and forth; 6.1 and 6.3 to 6.4; 2.1 to 3.4; 3.0 to 3.2 and 3.3; 2.3 to its older version; 1.2 to itself; 404, 500, maintenance; log out | | | none named |

### B1. The viewport point

The 37.5rem shell swap moves the sections between the header and the bottom tabs. No surface exists
on wide that is missing on narrow: no right panel, no split view; the account rail and the legal
TOC each have a stacked form. The default holds: **no motion on the point**.

### B2. The state register: RESPONSE, every component

| Level | Component | Declared states (css) | Moment | Moves today | Verdict |
|---|---|---|---|---|---|
| 1 | Button | hover, active, focus (global), disabled, done form | R1 hover, R2 press, R3 "Copy" to "Quote copied" | 150 | RESPONSE x3 |
| 1 | Input | hover, focus-visible, error, disabled | R4 hover, R5 focus border | 150 | RESPONSE x2 |
| 1 | Checkbox | hover, checked, disabled | R6 hover, R7 check | 150 | RESPONSE x2 |
| 1 | Filter chip | hover, on, disabled | R8 hover, R9 on | 150 | RESPONSE x2 |
| 1 | Citation marker | hover (the linked form) | R10 hover | 150 | RESPONSE |
| 1 | Inline text link | hover | R11 hover | **0** | RESPONSE, a gap |
| 1 | List row link | hover | R12 hover | 120 | RESPONSE |
| 1 | Skeleton bar | the shimmer | (S1, S3) | 1.4 s loop | STATUS |
| 1 | Drag handle | the cursor only | dragging | 0 | **STATE NEEDED** (A11-11) |
| 1 | Avatar | focus-visible; hover deliberately empty | - | 0 | does not move: the focus ring is the global one |
| 1 | Field label, Confidence, Status tag, Rank, Icon slot, Scope line, Group heading | none, not interactive | - | 0 | do not move (7) |
| 2 | Theme card | hover, selected, drill hover | R13 row hover, R14 select | 120, 150 | RESPONSE x2, and the C1 trigger |
| 2 | Evidence snippet | hover | R15 hover | 120 | RESPONSE, and the C4 target |
| 2 | Source row | hover, failed | R16 hover | 120 | RESPONSE, and S5 |
| 2 | Saved brief row | row hover, title hover | R17 hover | 120 | RESPONSE |
| 2 | Breadcrumb | hover | R18 hover | **0** | RESPONSE, a gap |
| 2 | Legal TOC | hover | R19 hover | **0** | RESPONSE, a gap |
| 2 | Selection bar, Notice band, Phase strip, Skeleton card, Toolbar | hidden or present; tones; per step; none; compact | C1, C7, S2, S1 and S3, C2 | 0, loop | owners of B1 moments, no RESPONSE of their own |
| 2 | Composer brief row | dragging `[?]` | drag | 0 | **STATE NEEDED** (A11-11) |
| 2 | Screen head | the action hides with the selection | (C1) | 0 | part of C1 |
| 2 | Provenance list, Raw item, Source card, Account row, Form field, Action bar, Auth card, Tier card, Step card | none of their own | - | 0 | do not move (9); the form field's error line arrives with a new document |
| 3 | App header | tab hover, current | R20 tab hover | 150, `ease` | RESPONSE |
| 3 | Account shell | nav hover, current | R21 nav hover | 150 and 120, two curves | RESPONSE |
| 3 | Legal document | crumb and related links hover | R22 hover | **0** | RESPONSE, a gap |
| 3 | Dialog | the generating form | (S4, C5) | 0 | owner of B1 moments |
| 3 | Screen shell | the selection trigger | (C1) | 0 | owner of C1 |
| 3 | Form | submitting `[?]` | submit | 0 | **STATE NEEDED**: Button busy (A11-9) |
| 3 | Bottom tabs, App footer, Public bar, Empty or error state, Public document, Marketing shell | current only, or none | - | 0 | do not move (6): a tap leaves the document |
| pattern | Grouped list, Filtered list | none of their own | - | 0 | no transition of their own (2): a chip re-filters in place with no named job |
| base | the focus ring | `:focus-visible`, global | R23 focus | instant | RESPONSE; stays instant, which is "not slower than fast" |

### The estimate

| Count | Number |
|---|---|
| Moments | **41**: CONNECTION 9, STATUS 9, RESPONSE 23 |
| By corpus | B1 18, B2 23 |
| By owner | components 36 (C1's trigger sits in Screen shell, itself a component), base 1 (the focus ring), one-off 2 (C8, S8), candidate pattern 1 (C3), no owner 1 (C6); registered patterns 0 |
| STATE NEEDED | **12** moments plus **3 partial** (C4, C7, S5), asking for **12 states**: rows A11-1 to A11-12 (plus A11-13, the live phase step, added at Step 6) in `backlog.md` (the owner's decision, 2026-11-28: none is drawn at this stage) |
| Atoms, 17 | 9 with a row (7 move today, Inline link is a gap, Drag is STATE NEEDED); 8 do not move, each with its reason |
| Molecules, 22 | 13 with a row; 9 do not move |
| Organisms, 12 | 6 with a row; 6 do not move |
| Patterns, 2 | 0 with a row, said aloud: neither has a transition of its own |
| Per component | at most 3 (Button). Nothing reads as decoration |
| The slow duration | every appearance of a large element (C2, C5, C6) is STATE NEEDED. With those states unbuilt, no existing moment reads a slow duration: Step 2 closes with two durations, not three, unless the owner decides otherwise |

---

## 3. Character references, table C

At most three moments, each already named in the inventory, and only where the job does not settle
the character. A reference gives the curve, the amplitude, the direction and the order of
appearance; **never the duration** (it is derived from the job and the census) and never a new row
in the inventory.

**Sources, 2026-11-28.** motionsites (MCP) was unavailable: the free plan had used 3 of 3 prompts
through the integration. The owner's decision, 2026-11-28: work on the live benchmark alone. The
benchmark is the one `research/docs/research.md` names (section 5, `benchmark.md`): Perplexity and
Amplitude. Perplexity's public pages were opened in Playwright and measured; Amplitude's product is
behind a login and its public pages are a marketing site, a different product context, so nothing
was taken from them.

| Moment | Job | Source | What is taken | What it gives the job | Tone (`voice.md`) |
|---|---|---|---|---|---|
| S1, S3: the skeleton loop | STATUS | perplexity.ai, a public Discover article while it loads (`/discover/top/...`), computed style and `@keyframes` | the loop on a **linear** curve; the sweep moved by `transform: translate` on a track, not by `background-position`; under reduce the page runs **0** animations (measured) | an even cycle reads as "still working" with no hitch at the turn; `transform` keeps the loop off the paint of every bar | Loading: "a wait stays silent (a skeleton)". A low, even sweep with no bounce agrees. Not taken: its 1200 ms |
| C4: a citation lands on its evidence | CONNECTION | perplexity.ai, the same article: hovering an inline citation chip opens its source preview (`scaleAndFadeIn`), plus the `slide...AndFadeIn` family on the page | arrival as **opacity 0 to 1 plus a small amplitude**: scale 0.95 to 1, or a 5px offset toward the source; a strong ease-out entry, `cubic-bezier(0.16,1,0.3,1)`, which does not overshoot | the evidence arrives from the claim that named it, small enough to read as "this one", not as travel. It is the benchmark's own trust mechanism (inline citation, `benchmark.md:153`). It feeds the enter curve and `--move-sm` at Step 2; the arrived form itself waits for A11-3 | Calm, not loud: a 5% scale, no spring. Agrees. Not taken: its 150 ms |
| C1: the selection bar appears | CONNECTION | none | nothing | the public pages of both benchmarks have no multi-select and no bar that answers a selection; the character comes from the job at Step 4 (the bar rises from the edge it lives on, a short distance) | - |

Two moments, not three, and that is the answer: C1 has no public source. Measured and not used:
the Perplexity and Amplitude home pages (many durations, `transition: all` on Amplitude), because
they were not one of the named moments.

---

## 4. The register of durations, curves and distances, and less motion

Written to `design/system/tokens.css` at Step 2 (2026-11-28), on the PRIMITIVE level, beside the
geometry, with an origin comment on each. **No theme pair**: the light pair is a property of the
semantic level, that is of colour; a duration, a curve and a distance do not change with the
theme, like a width at Stage 10. Shown live on `motion.html#durations`, `#curves`, `#distances`.

### Durations: four, two for controls and two for threads

| Token | Value | Job | Why this number | Read by |
|---|---|---|---|---|
| `--dur-fast` | 120ms | RESPONSE | The census found one job on two numbers, 150 (16 slots, the controls) and 120 (6 slots, the rows). One job, one number, the lower: a response slower than about 150 ms no longer reads as an answer, and 150 sits on that line with no room for the press | R1 to R22, Step 3 |
| `--dur-base` | 240ms | a change inside a component | Twice the fast step, so the two jobs read as different side by side, and under the ~300 ms past which a wait deserves a STATUS of its own. Table C supplies no duration, by rule | C1 (the bar, and the head action waiting for it); since 2026-12-22 also the toast, the names of the drawing on 0.0 (T1), the FAQ of 0.0 (E6) and the fades of a view transition (T8). C7 and S5 wait for their states (A11-6, A11-12); S2 and S4 arrive with their documents (fork A) |
| `--dur-flow` | 700ms | threads: lines running to where they were sent, a theme opening | section 9 | T7, T8, T10 (section 9) |
| `--dur-gather` | 1400ms | threads: lines finding their themes, a drawing uncovered along its length | section 9 | T1, T2, T11 (section 9) |
| `--dur-slow` | **not introduced** | the appearance of a large element | Every such appearance (C2, C5, C6) is STATE NEEDED (A11-1, A11-4, A11-5); no existing moment reads it, and a token nobody reads fails the idle check | born with the first of those states |

The skeleton's 1.4 s is the period of a loop, not a step of this ladder: under reduce a loop is not
shortened (1 ms flickers), it stops. Decided at Step 5: the period is `--loop-period` 1.4s, a token
off the ladder, not redefined under reduce; the curve linear (Step 4), the property `transform`.

### Curves: four, no spring (three for a change of state, one for a loop)

| Token | Value | Where | Origin |
|---|---|---|---|
| `--ease-standard` | `cubic-bezier(0.22,1,0.36,1)` | most transitions, every RESPONSE | the census's one curve, the former `--ease` (technical decision, Stage 07); the 14 census transitions read it since Step 3, and no row asked to change it |
| `--ease-enter` | `cubic-bezier(0.16,1,0.3,1)` | an arrival | **table C, row C4** (perplexity.ai, measured). Read by C1 at Step 4, by C4 with A11-3 |
| `--ease-exit` | `cubic-bezier(0.7,0,0.84,0)` | a departure | the mirror of the enter curve, derived by symmetry, no reference. Read by C1 leaving, Step 4 |
| `--ease-loop` | `linear` | a loop only, never a transition | **the fourth curve, the owner's decision at Step 4** (2026-12-01), from the tone check: loading is "an even repeat" in `voice.md`, and the ease-out loop ran fast, crawled and jumped back at every cycle. Read by the skeleton loop (S1, S3) |
| ~~`--ease`~~ | ~~`var(--ease-standard)`~~ | - | **removed at Step 3, round 3** (2026-12-01). A temporary alias from Step 2: the name the 14 census transitions read until Step 3 moved them; its last reader was `account-shell.css`. `design/concept/*.html` declare their own `--ease` and never read the system |

### Distances: one

| Token | Value | Origin | Read by |
|---|---|---|---|
| `--move-sm` | **not declared** (was 0.25rem, 4px) | **table C, row C4**: a 5px offset or a 5% scale toward the source, set on the 4px step of the spacing scale | nobody: C4 and C7 wait for their states (A11-3, A11-6). Taken out at Step 6 (the owner's decision, 2026-12-02), born with the first of them |
| `--move-md` | 0.75rem (12px) | the selection bar rising from its edge (C1): about a fifth of its own height (56px at 1280, 110px in two rows at 360, measured) | C1, Step 4 |

**The anchor scroll (C4) has the browser's duration and curve, on purpose.** `scroll-behavior:
smooth` takes no duration and no curve, so no token can set them; the jump to the evidence is the
browser's, and under reduce it is `auto` (section 7). Its "arrived" form, the part a token would
move, is A11-3.

### Less motion

One mechanism: `@media (prefers-reduced-motion: reduce)` right after the `:root` block of
`tokens.css` redefines `--dur-fast`, `--dur-base`, `--dur-gather` and `--dur-flow` to 1ms and `--move-md` to 0px (`--move-sm` until Step 6).
Every rule that reads them obeys by itself, the components of Stage 12 included. 1ms, not 0, so
that `transitionend` still fires; 0px, so that an element still arrives, in place: **less motion
never cancels a state**. The curves stay: a curve on 1ms moves nothing.

Why `@media` works here and did not with `var()` at Stage 10: there a query was ASKED about the
value of a custom property, and a query is evaluated before custom properties exist; here the
query asks the system setting, and inside it a custom property is REDEFINED, which is ordinary
cascade.

**The safety net came out.** The Stage 08 rule in `base.css`, `*, *::before, *::after
{ transition: none !important; animation: none !important }` under reduce, is gone. Step 5 audits
without it and decides whether it returns, last. The page `motion.html#reduce` carries a switch that
redefines the same tokens through a class on the root; the real check is the browser's emulation,
at Step 5.

---

## 5. Components: motion on the states that exist

Step 3. Motion lands on a state Stage 08 already declared, in the component's own file, next to
the state; the component is passed once, its css and its page's **Motion** sub-point together.
Every transition reads `--dur-fast` and `--ease-standard`, names its properties (never `all`),
and stands on the base selector, so the return to rest fades too. The focus ring (`outline`) is in
no transition list: it appears at once (R23). Rounds go up the ladder, each opened by a roll-call of
the full level from `inventory.md` and closed by N = M + K.

### Round 1, atoms: 17 = 8 move + 9 do not

| Atom | States in its css | Moments | What moves, on which state | Verdict |
|---|---|---|---|---|
| Button | hover, active, disabled, done form | R1, R2, R3 | hover and press: `background-color`, `border-color`, `color` (icon button: `color`). No scale on the press: it reads as a return. R3, the done form, is content and swaps at once: a fade would leave the label unreadable | moves |
| Input | hover, disabled | R4 | hover: `border-color`. **Correction of the inventory:** R5 "focus border" does not exist; the border does not change on focus, the global ring does, at once (R23). The error is not painted by `input.css` and arrives with its document | moves |
| Checkbox | hover, checked, disabled | R6, R7 | hover: `border-color`; check: `background-color`, `border-color`, and the tick by `opacity` 0 to 1, **new**: the tick is drawn at rest and hidden, so it fades with the fill instead of popping at the first frame | moves |
| Filter chip | hover, on, disabled | R8, R9 | `color`, `border-color`, `background-color`, and the count's `color`, **new**: it snapped on "on" while the chip faded | moves |
| Citation marker | hover (linked form) | R10 | `background-color`, `color`. The static index is a mark | moves |
| Inline text link | hover | R11 | text action: `color`. The plain link is underlined at rest since Stage 12 Step 5 (R12-7) and does not change on hover; the muted form was removed then (census list 3). Was 0 before the stage | moves |
| List row link | hover | R12 | `background-color`; was 120 ms | moved; left the system on 2026-12-23 |
| Skeleton bar | the loop | S1, S3 | STATUS: the curve moved off the `--ease` alias to `--ease-standard`, the same curve; period and curve are Step 5; still under reduce since Step 2 | moves |
| Drag handle | the cursor only | none | a cursor does not animate; the dragging state is A11-11 in the backlog | does not move: no animatable state |
| Avatar | focus-visible | none | the ring is global and at once; the hover is empty on purpose | does not move: no state of its own to animate |
| Field label, Confidence, Status tag, Rank, Icon slot, Scope line, Group heading | none | none | | do not move (7): not interactive |

New motion in this round: two, both on `opacity` or `color`, each evening out a response that
already existed (the checkbox tick, the chip count). Nothing was removed: every census transition
on an atom had a row with a job. Measured by computed style at 360 and 1280, normally and under
emulated reduce, on the eight atom pages and `motion.html#components`.

### Round 2, molecules: 22 = 6 move + 16 do not

A molecule moves only where it has a state of its own. Where the state belongs to an atom inside
it (a checkbox, a chip, a button), the atom already moves and the molecule adds nothing.

| Molecule | States in its css | Moments | What moves, on which state | Verdict |
|---|---|---|---|---|
| Theme card | row hover, selected, drill hover | R13, R14 | hover: `background-color` (was 120 ms) and the drill's `color` (was 150 ms). Select: the strip, `box-shadow` transparent to `--bg-action`, **new**, by the owner's decision on a paint property (2026-11-30): it fades in with the checkbox inside it, one row per click, and the product has no select-all. At rest the strip is drawn transparent, so only its colour changes and nothing grows | moves |
| Evidence snippet | hover | R15 | `background-color`, was 120 ms. Arriving from a citation (C4) is the anchor scroll in `base.css` | moves |
| Source row | hover | R16 | `background-color`, was 120 ms. The sync in progress (S5) is Step 4 | moves |
| Saved brief row | row hover, title hover | R17 | the row's `background-color`, was 120 ms. The title's underline appears at once, like the plain link's | moves |
| Breadcrumb | hover | R18 | the link's `color`, **new**: it changed at once, a gap of the census | moves |
| Legal TOC | hover | R19 | the link's `color`, **new**: it changed at once, a gap of the census | moves |
| Selection bar | hidden or present, the shell's trigger | C1 | its arrival is a CONNECTION | not in Step 3: no interactive state of its own; Step 4 |
| Screen head | the action hides while the bar is up | part of C1 | | not in Step 3: Step 4, with C1 |
| Notice band | three tones, not interactive | C7 | its arrival (A11-6) | not in Step 3: Step 4 |
| Phase strip | upcoming, current, done; not interactive | S2 | the step change is a STATUS | not in Step 3: Step 4 |
| Toolbar | none of its own, the chips keep theirs | C2 | the open filter is a dialog since 2026-12-23 (A11-1), without motion | does not move: no state of its own |
| Composer row | none of its own | drag | the dragging state does not exist (A11-11) | does not move: no state of its own |
| Account row | checked, which is the checkbox's | none | the atom moves itself | does not move: no state of its own |
| Form field | the error line | none | the error arrives with its document | does not move: no interactive state |
| Skeleton card | none | S1, S3 | the shimmer is the bar atom's | does not move: no state of its own |
| Raw item, Source card, Action bar, Auth card, Tier card, Step card | none | none | their links and buttons keep their own | do not move (6): not interactive |
| Provenance list | none | none | | did not move (1); left the system on 2026-12-23 |

New motion in this round: three. Two close gaps of the census (breadcrumb and legal TOC links,
on `color`, the answer the muted link atom already gives), and one is the selected strip, the only
paint property in the round, approved by the owner by name. Five census transitions on four molecules moved from a
literal onto the token, and `background` in a transition list became `background-color`: the
shorthand named every background longhand, and only the colour changes. Measured by computed style
at 360 and 1280, normally and under emulated reduce, on the six molecule pages and
`motion.html#components`.

### Round 3, organisms: 12 = 3 move + 9 do not

| Organism | States in its css | Moments | What moves, on which state | Verdict |
|---|---|---|---|---|
| App header | tab hover, current, from 37.5rem | R20 | hover: the tab's `color`; it was 150 ms on the browser's default curve. `background` left the list: it changes only on the current tab, which arrives with its document | moves |
| Account shell | nav hover, current | R21 | hover: `color` and `background-color` together; they were 150 ms on the browser's curve and 120 ms on the `--ease` alias. The current item's accent rule arrives with its document. The alias's last reader: the alias left `tokens.css` in this round | moves |
| Legal document | crumb link hover, related link hover | R22 | the crumb link's `color`, **new**, the breadcrumb's answer; the related links underline at once, like the plain link | moves |
| Screen shell | the C1 trigger | C1 | its motion is a CONNECTION | not in Step 3: no interactive state of its own; Step 4 |
| Dialog | the generating form | S4, C5 | a STATUS and a CONNECTION | not in Step 3: Step 4 |
| Form | submitting `[?]` | submit | a busy button does not exist (A11-9) | does not move: no state |
| Bottom tabs | current only, no hover | none | the current tab arrives with its document | does not move: no interactive state |
| App footer, Public bar, Empty or error state, Public document, Marketing shell | none | none | their buttons and links keep their own | do not move (5): not interactive |

New motion in this round: one, the crumb link of the legal document, a gap of the census. The two
last census literals moved onto the token, and with them two drifts: one element on two numbers and
two curves (the account nav), and a transition on the browser's default curve (the header tab).

### Patterns: 2 = 0 move + 2 do not

The roll-call the pack puts before any css of Step 3, taken last here and recorded as such: the
moment inventory is sorted by event and names no pattern by construction.

| Pattern | States in its css | Moments | Verdict |
|---|---|---|---|
| Grouped list | none: `patterns/grouped-list.css` places a heading over a body and declares no state | none | does not move: no state of its own. Its rows, cards and empty state move by their own rows above |
| Filtered list | none: `patterns/filtered-list.css` places a toolbar over its list | C2, the open filter, is a dialog since 2026-12-23 (A11-1), without motion | does not move: no state of its own. A chip re-filters the list in place, an instant recompute with no job (rejected in section 2, B1); the chip's `on` is its own RESPONSE, R9 |

So Step 4, part B (the transitions of compositions) starts empty, and says so: the one candidate
with a CONNECTION, the list and its "Load more" foot (C3), is not a pattern yet and its state is
A11-2.

### Step 3 closed: 53 = 17 move + 36 do not

| Level | N | Move | Do not move |
|---|---|---|---|
| Atoms | 17 | 8 | 9 |
| Molecules | 22 | 6 | 16 |
| Organisms | 12 | 3 | 9 |
| Patterns | 2 | 0 | 2 |
| **All** | **53** | **17** | **36** |

Every transition in the system reads `var(--dur-fast) var(--ease-standard)` with its properties by
name: 20 declarations, 0 `all`, 0 literal durations; the one literal left is the skeleton loop's
1.4 s period, which is Step 5. Paint properties only (colour, ground, line), plus one `opacity` (the
checkbox tick) and one `box-shadow` approved by the owner by name (the selected strip). Nothing
travels. Six components are deferred to Step 4 by their job (Selection bar, Screen head, Notice
band, Phase strip, Screen shell, Dialog).
Measured by computed style at 360 and 1280, normally and under emulated reduce, on the 17 pages
that move and on `motion.html#components`.

---

## 6. Tone, cross-document moves, the viewport point

Step 4. Three decisions first, because they decide how much of the tone check is motion at all.

### Between screens: A, no motion between documents

The owner's decision (2026-12-01, on the recommendation). Every screen is its own html document,
and a navigation unloads the page with its styles, so no `transition` reaches X1 to X26 (section 2).
The three results were:

| Result | What it gives | Why taken or not |
|---|---|---|
| **A. No motion between documents** | the CONNECTION work stays inside a document: C1 (the selection bar), C4 (a citation landing on its evidence), C7 (the band) | **taken**: zero code, zero risk, and no promise that silently does not hold |
| B. `@view-transition { navigation: auto }` in `base.css` | by itself a cross-fade of the whole page on every navigation, the three tabs included | not taken: a cross-fade says nothing about where a thing came from, so it does not do the CONNECTION job of X1 or X2; that needs a `view-transition-name` on both ends of each pair, which is work in components, and it adds a beat to every click in a product whose emotion is calm. It also cannot run on the `file://` stand |
| C. One flow of its own (X1, X2: list to theme to item) | the row becoming the theme header | not taken: the price of B plus a pair of names per move, for the one flow; it can come back as a decision of its own if a stakeholder walk asks for it |

So a screen state that is its own document (an empty, an error, a loading, a success page) arrives
with its document and does not move. The states that change INSIDE a document are the motion of
this step.

### The viewport point: no motion

The 37.5rem shell swap moves the sections between the header and the bottom tabs while a person
drags the window edge and is not reading. No surface exists wide that is missing narrow (section
2, "The viewport point"). The default holds: no motion on the point.

### The tone check, state by state

Part A. Each screen state against its line of microcopy, in the four values of the tone: duration,
curve, amplitude, direction. The lines are the ones on the colour screens (`design/*.html`), which
`microcopy.md` holds.

| State | Screens and their line | Duration | Curve | Amplitude | Direction | Against the tone |
|---|---|---|---|---|---|---|
| Empty | 2.1 "Nothing to synthesize yet", 3.1 "No sources connected", 6.5 "No briefs yet" | none | none | 0 | none | holds: a calm arrival, no rise from below; it arrives with its document |
| Error | 2.3 "Synthesis failed ... no feedback was lost", the theme error "Could not load this theme", the sync error band on 3.x | none | none | 0 | none | holds: short and no spring, by a margin |
| Guard notices | 4.1 "Thin evidence", 5.1 "scrubbed beyond display", 6.2 the low-signal band | none | none | 0 | none | holds. The band arriving inside the document (C7) is not drawn: A11-6 |
| Success | 6.3 "The link is live" | none | none | 0 | none | holds: name the fact, no celebration |
| Success in a document | R3, "Copy quote" to "Quote copied" | at once | none | 0 | none | **a mismatch with the pack's orientation (success: base and soft), kept by the owner's decision**: a fade leaves the label unreadable for its length, and `voice.md` asks to name the fact, which an instant swap does |
| Loading | 2.2 "Reading 3,750 feedback items from 2 sources ... the work carries on", 4.2 "Opening the items and their citations", the skeletons | a 1.4 s loop | `--ease-loop`, linear | the highlight across the bar | left to right | **a mismatch, fixed in the motion**: on `--ease-standard` the highlight ran fast, crawled, then jumped back, against "an even repeat". The text was right, so the motion changed |
| Selection, C1 | 2.0 "1 theme selected", Build brief | `--dur-base` | `--ease-enter` in, `--ease-exit` out | `--move-md` (12px) and the fade | up from the edge the bar lives on | **new**, a CONNECTION: the bar comes from where it stands; the head action leaves at once |

Two mismatches, both decided by the owner on 2026-12-01 ("как рекомендуешь"): the loop's curve
was fixed (a fourth curve, `--ease-loop`), and "Quote copied" stays instant. Neither changed a line
of `microcopy.md`, so `voice.html` is not rebuilt.

C1 is the first motion in the product that travels. The bar's hidden pose and its transition list
are in `selbar.css`; its shown pose, enter curve and starting pose (`@starting-style`) are on the
trigger in `screen-shell.css`. The starting pose has to sit under the trigger's own selector: it
cascades like any rule, and written in `selbar.css` with a weaker selector it was outranked by the
shown pose and the bar arrived at once (measured, then moved). `display` leaves as a discrete
transition, so the bar finishes its fade before it leaves the layout. Under less motion the bar
appears and leaves at once: the state stays, the travel goes. A browser without `@starting-style`
shows the bar at once, as it did before the stage.

### C1 leaving: the head action waits for the bar (Step 6)

Found by the Stage 12 reader. When the selection is cleared the bar leaves over `--dur-base` on
`--ease-exit`; the head action used to come back at once, so two primary actions stood together
for 240 ms. Now it takes its place back at once and its ink only when the bar has gone: an
`@starting-style` hidden pose and a delayed `visibility` in `screen-shell.css`, scoped to a
checkbox in focus or under the pointer so the head action never waits on page load. Measured: 0
frames with both, at 360 and 1280, plain and under reduce (where the wait is 1ms).

### S2 and S4: no motion, their states are documents

Found open by the Stage 12 reader at Step 6 and closed by the owner's decision (2026-12-02). S2,
the phase strip's step change, and S4, "Generating share link" giving way to the link, are drawn as
separate documents (2.1 to 2.3; 6.3 in two pages), so each state arrives with its page under fork
A and nothing moves. A step that advances live inside one document is a state nobody has drawn:
backlog A11-13. The STATUS job on 2.2 is done by the skeleton loop (S1).

### Patterns, part B: empty

Patterns: 2 = 0 + 2 (section 5). Neither declares a state, so no composition gets a transition in
its own file; the motion lies on its components. The one composition with a CONNECTION, the list
and its "Load more" foot (C3), is a candidate and its state is A11-2.

---

## 7. Frame cost, and what the token override does not reach

### Frame cost: every animated property in the system

On each frame of a movement the browser may lay out (where every box is), paint (the pixels that
changed) and composite (put the layers together). `width`, `height`, `top`, `left`, `right`,
`bottom`, `margin` and `padding` cost all three on every frame. A colour, a ground or a shadow
costs paint and composite. `transform` and `opacity` cost composite only, on the compositor's own
thread, so they keep moving while the page's script is busy. Counted in `design/system/` on
2026-12-31, one row per property in a transition list. Lines moved by script are sections 9 and 10.

| Property | Declarations | Where | Frame cost | Decision |
|---|---|---|---|---|
| `transform`, `opacity` | 3 + 6 | brief panel C1, toast, checkbox tick, names on 0.0, lines while tracing, the icon of a FAQ question; `transform` also in the two loops of `@keyframes` (skeleton sheen, the frame of 0.0 on the scroll, T6) | composite only | the rule |
| `display`, `content-visibility`, discrete; `visibility` | 2 + 1; 1 | brief panel and toast; FAQ answer; the head action of 2.0 | none: not interpolated, each only switches at its moment | keep |
| `color`, `background-color`, `border-color`, `text-decoration-color` | 12 + 11 + 7 + 1 | every RESPONSE: buttons, chip and its count, citation chip, input, checkbox box, the rows, links, navigation, the head action | paint, no layout; one element at a time, the one under the pointer, for 120 ms | **kept**, the owner's decision (2026-12-01): one element at a time, no layout; an overlay layer on 15 components buys nothing measured |
| `box-shadow` | 1 | App header tabs, the line under a tab | paint: a hard line, no blur, on the one tab under the pointer | keep |
| `height` | 1 | FAQ of 0.0, the answer that opens (`one-off.css`, `.mk-faq details::details-content`), E6 | layout on every frame: what stands below moves | kept for one answer at a click, on 0.0 only |
| `clip-path` | 2 | drawings of 0.0 as they are uncovered (`marketing-shell.css`, `[data-draw]`, T2); the bundle in the brief panel of 2.0 (`selbar.css`, `.brieftray-picks .bundle`, T7) | paint of the clipped box, no layout | keep: once per drawing, or once per tick |
| `background-position` | **0** (1 until Step 5) | was the skeleton bar | paint of every bar on every frame | **moved to `transform`**, below |
| `width`, `top`, `left`, `right`, `bottom`, `margin`, `padding` | **0** | - | layout | none to move |
| `transition: all` | **0** | - | - | none to replace |
| `will-change` | **0** | - | - | none standing |

**Expensive to cheap, was and is.**

| Where | Was | Is | Same look |
|---|---|---|---|
| Skeleton bar, the loop (`skeleton.css`) | the bar's own gradient, `background-size: 200%`, moved by `background-position` 200% to -200% in 1.4 s: every bar repainted every frame | the bar is one still tone (`--bg-surface`); the gradient sits on `.skel::after`, six bars wide from four bars to the left (`left: -400%; width: 600%`, tiles of `100% / 3`, so each tile is two bars, where the old tiles sat), moved by `transform: translateX(calc(400% / 6))` in 1.4 s, four bars, as before | **yes**, by pixels: frames paused at six points of the loop (0 to 1167 ms), both themes, 360 px, on 2.2 loading and the kit page: largest channel difference 4 of 255 (edge smoothing of the gradient); every element's box on 8 of the 9 pages that carry a bar (all but this motion page), at 360 and 1280: unchanged, but for 0.02 px in the width of a few text boxes on two pages, the same jitter as between two runs |

The kit's motion page carries one deliberate `left` transition: the frame cost demo, the expensive
lane beside the cheap one. It is prototype chrome, not the system, and a grep for layout
transitions at Step 6 names it as that.

**The period is a token: `--loop-period` 1.4s** (the owner's decision, 2026-12-01). It is the period of
a loop, not a step of the duration ladder (section 4), and under reduce the loop is replaced, not
shortened, so the reduce block does not redefine it. Read by `skeleton.css` only; no duration is
written as a literal in a component any more.

### What the token override does not reach

Declared at Step 2, so the idle check binds it. Two rows were closed at Step 2, because taking the
net out would otherwise have left them moving under reduce; the sweep below found one more.

| What | Why the override does not reach it | Closed by | Status |
|---|---|---|---|
| the skeleton loop (S1, S3) | a `@keyframes` loop on 1ms turns a sweep into flicker | `skeleton.css`: under reduce `.skel::after { animation: none; display: none }`: the sheen layer goes, the bar stays in one even tone | closed, Step 2; the even tone since Step 5 (until then the still bar kept half a gradient) |
| the anchor scroll (C4) | `scroll-behavior` has no duration | `base.css`: `html { scroll-behavior: auto }` under reduce | closed, Step 2 |
| the 14 census transitions | a literal duration (150 or 120 ms) in the component file | Step 3 moves each onto `--dur-fast` | **closed, Step 3**: all 14 on `--dur-fast`, 7 in round 1 (the atoms: Button 2, Input, Checkbox, Chip, Citation, List row link), 5 in round 2 (Theme card 2, Snippet, Source row, Brief row), 2 in round 3 (Account shell, App header) |
| a move between documents | no transition reaches a navigation | the fork at Step 4 | A: none exists |
| the roadmap sidebar, prototype chrome (`/_nav.css`) | three colour fades written as 150 ms in the file; not the product, reads no token | `/_nav.css`: `.nav-top, .nav-link, .nav-section > a { transition: none }` under reduce | **closed, Step 5**: the only rows of the sweep above 1ms |

**Product rows: 4, all closed. Chrome rows: 1, closed.** **No safety net on `*`, by the owner's decision
(2026-12-01):** the sweep is green without it, and the net as written (1ms on every animation)
would turn a future loop into flicker and hide a literal from the check. Code that arrives at
Stage 12 is caught by this sweep and by grep, not silenced.

### The proof: the sweep with the system setting emulated

All 92 pages (`design/*.html` and `design/kit/*.html`), each loaded twice in Playwright, plainly and
with `prefers-reduced-motion: reduce` emulated, at 360 px (measured: `clientWidth` 360 on every
page) and at 1280. Every element and its `::before` and `::after`, by computed style
(`transitionDuration`, `animationName`, `animationDuration`, `animationIterationCount`), grouped by
element; the largest value over all pages. 2026-12-01. The sign: under reduce, `1ms` or no motion
passes, anything above 1ms is a defect. **Defects: 0** (3 before the sidebar rule, all chrome).
Durations do not change with width: the 360 and 1280 columns are equal on every row, so one is shown.

| Element | What moves | Pages | Plain | Under reduce |
|---|---|---|---|---|
| `acct-nav-link` | color, background-color | 5 | 120ms | 1ms |
| `breadcrumb a` | color | 10 | 120ms | 1ms |
| `brief-row` | background-color | 5 | 120ms | 1ms |
| `btn` | background-color, border-color, color | 35 | 120ms | 1ms |
| `btn--bare` | background-color, border-color, color | 4 | 120ms | 1ms |
| `btn--ghost` | background-color, border-color, color | 33 | 120ms | 1ms |
| `btn--icon` | color | 6 | 120ms | 1ms |
| `cardrow` | background-color | 3 | 120ms | 1ms |
| `check` | background-color, border-color | 13 | 120ms | 1ms |
| `check::after` | opacity | 13 | 120ms | 1ms |
| `chip` | color, border-color, background-color | 10 | 120ms | 1ms |
| `chip-count` | color | 9 | 120ms | 1ms |
| `citechip` | background-color, color | 5 | 120ms | 1ms |
| `input` | border-color | 10 | 120ms | 1ms |
| `legal-crumb a` (removed at Stage 12 Step 1, B-10: 9.x wears `.breadcrumb`) | color | 2 | 120ms | 1ms |
| `legal-toc a` | color | 3 | 120ms | 1ms |
| `link--action` | color | 5 | 120ms | 1ms |
| `link--muted` (removed at Stage 12 Step 5, census list 3: worn by no page) | color | 4 | 120ms | 1ms |
| `navtabs a` | color | 26 | 120ms | 1ms |
| `navtabs a.active` | color | 24 | 120ms | 1ms |
| `selbar` | opacity, transform, display | 5 | 240ms | 1ms |
| `skel::after` | animation shimmer, infinite | 9 | 1400ms | none (no motion) |
| `snippet` | background-color | 8 | 120ms | 1ms |
| `src-row` | background-color | 5 | 120ms | 1ms |
| `theme` | background-color, box-shadow | 8 | 120ms | 1ms |
| `theme-drill` | color | 7 | 120ms | 1ms |
| `mo-bar` (chrome) | opacity, transform, visibility | 1 | 240ms | 1ms |
| `mo-dot` (chrome) | transform | 1 | 1440ms | 1ms |
| `mo-dot` (chrome) | left | 1 | 1440ms | 1ms |
| `mo-tile` (chrome) | background-color, color | 1 | 120ms | 1ms |
| `nav-link` (chrome) | color, background | 2 | 150ms | none (no motion) |
| `nav-section a` (chrome) | color | 2 | 150ms | none (no motion) |
| `nav-top` (chrome) | color, background | 2 | 150ms | none (no motion) |

**Less motion does not cancel a state.** Checked under reduce at 360 and 1280: on 2.0 the selection
bar appears when a theme is checked (`display: flex`, opacity 1, 110 px tall at 360, 56 at 1280) and
goes when it is cleared; the checkbox tick is there (opacity 1); on 2.2 loading every bar is there,
10 px, in `--bg-surface`, with no sheen; on 4.0 the citation chip still lands on its evidence
(`#e1` in view). Nothing that arrives plainly fails to arrive under reduce.

---

## 8. Screen to moments, the slice for Stage 12

*A record of Stage 11 Step 6 (2026-12-02), before v1.0: the pages and the moments of that day. What moves now is in sections 4, 7, 9 and 10.*

The inventory above is sorted by event; Stage 12 asks by screen. This slice is built mechanically,
not written: every page of the product registry (`wireframes/_nav.js`, 17 screens, 37 pages, grey
ones included, since those are the ones Stage 12 assembles) was read for the components that stand
on it (the colour page in `design/` where it exists, the grey page in `wireframes/` otherwise, the
sidebar left out), each moving component brings its moments (section 2, B2; the verdicts of
section 5), and the screen's own moments come from B1. 2026-12-02.

**On every page, and so not repeated in the rows:**
- R23, the focus ring: instant, never in a transition list (`base.css`).
- Leaving the page moves nothing: every move between documents is fork A (section 6).
- The viewport point (37.5rem) moves nothing.
- A RESPONSE is a colour, a ground or a line (paint), on `--dur-fast` 120ms and `--ease-standard`,
  declared in the component's own file. The screen writes none of it.
- **Forbidden in a screen file:** `transition`, `animation`, `@keyframes`, `@starting-style`,
  `@view-transition`, a `style=` or `<style>` carrying motion, and motion by script (Web
  Animations, a class toggled to start a movement). Motion lives in a token, a component or a
  pattern (`design/system/CLAUDE.md`, `architecture.md`, "Contributing to the system").
- Under less motion every duration is 1ms and the distance 0px; a loop is replaced by its still
  state. Nothing that arrives fails to arrive (section 7).
- What a screen needs and the system lacks is a backlog row, never a movement written on the page.

| Node | Page | Grey or colour | Moves on this page | Named, but does not move here | Under less motion |
|---|---|---|---|---|---|
| 0.0 | `index.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button | - | every transition 1ms |
| 1.1 | `auth.html` | grey | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R4 Input | - | every transition 1ms |
| 1.0 | `auth-signup.html` | grey | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R4 Input | - | every transition 1ms |
| 1.2 | `auth-reset.html` | grey | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R4 Input | - | every transition 1ms |
| 2.0 | `synthesis.html` | colour | **C1** CONNECTION: the selection bar rises `--move-md` over `--dur-base` on `--ease-enter`, leaves on `--ease-exit`; the head action leaves at once and returns when the bar has gone<br>RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R4 Input; R6, R7 Checkbox; R8, R9 Filter chip; R11 Inline link; R13, R14 Theme card; R20 App header tabs, from 37.5rem | C2 (the compact filter): a dialog since 2026-12-23, without motion; C3 ("Load more" rows): waits A11-2 | every transition 1ms; the bar appears and goes in place |
| 2.1 | `synthesis-empty.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R20 App header tabs, from 37.5rem | - | every transition 1ms |
| 2.2 | `synthesis-loading.html` | colour | **S1** STATUS: the skeleton sheen, `--loop-period` 1.4s on `--ease-loop`, by `transform`<br>RESPONSE on `--dur-fast` and `--ease-standard`: R20 App header tabs, from 37.5rem | S2 (the phase step): arrives with its document (A11-13) | every transition 1ms; the loop is off, the bars stay in one tone |
| 2.3 | `synthesis-error.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R20 App header tabs, from 37.5rem | - | every transition 1ms |
| 3.0 | `sources.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R16 Source row; R20 App header tabs, from 37.5rem | S5 ("Syncing" resolving): waits A11-12 | every transition 1ms |
| 3.4 | `sources-empty.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R20 App header tabs, from 37.5rem | - | every transition 1ms |
| 3.2 | `connect-csv.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R4 Input; R6, R7 Checkbox; R18 Breadcrumb; R20 App header tabs, from 37.5rem | S8 (uploading and parsing): waits A11-10 | every transition 1ms |
| 3.3 | `connect-intercom.html` | grey | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R18 Breadcrumb; R20 App header tabs, from 37.5rem | S7 (the approval wait): waits A11-9 | every transition 1ms |
| 3.5 | `sources-sync-error.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R16 Source row; R20 App header tabs, from 37.5rem | S5 ("Syncing" resolving to "Sync failed"): waits A11-12 | every transition 1ms |
| 3.6 | `sources-manage.html` | grey | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R18 Breadcrumb; R20 App header tabs, from 37.5rem | C8 (the disconnect confirm): the dialog opens at once; S6 ("Re-import" busy): waits A11-9 | every transition 1ms |
| 4.0 | `theme.html` | colour | **C4** CONNECTION: the citation chip's anchor scroll, the browser's own duration<br>RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R8, R9 Filter chip; R10 Citation marker, linked; R15 Evidence snippet; R18 Breadcrumb; R20 App header tabs, from 37.5rem | C4 arrival form: A11-3; C3 ("Load more" rows): waits A11-2 | every transition 1ms; the scroll jumps (`auto`) |
| 4.1 | `theme-low-signal.html` | colour | **C4** CONNECTION: the citation chip's anchor scroll, the browser's own duration<br>RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R8, R9 Filter chip; R10 Citation marker, linked; R15 Evidence snippet; R18 Breadcrumb; R20 App header tabs, from 37.5rem | C4 arrival form: A11-3 | every transition 1ms; the scroll jumps (`auto`) |
| 4.2 | `theme-loading.html` | colour | **S3** STATUS: the skeleton sheen, `--loop-period` 1.4s on `--ease-loop`, by `transform`<br>RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R18 Breadcrumb; R20 App header tabs, from 37.5rem | - | every transition 1ms; the loop is off, the bars stay in one tone |
| 4.0 error | `theme-error.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R18 Breadcrumb; R20 App header tabs, from 37.5rem | - | every transition 1ms |
| 5.0 | `evidence.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R15 Evidence snippet; R18 Breadcrumb; R20 App header tabs, from 37.5rem | - | every transition 1ms |
| 5.1 | `evidence-redacted.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R18 Breadcrumb; R20 App header tabs, from 37.5rem | - | every transition 1ms |
| 6.0 | `briefs.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R17 Saved brief row; R20 App header tabs, from 37.5rem | - | every transition 1ms |
| 6.5 | `briefs-empty.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R20 App header tabs, from 37.5rem | - | every transition 1ms |
| 6.1 | `build-brief.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R4 Input; R20 App header tabs, from 37.5rem | C5 (the share dialog over the brief): waits A11-4 (today 6.3 is its own page); C6 (the theme picker): waits A11-5 | every transition 1ms |
| 6.2 | `build-brief-thin-warning.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R4 Input; R20 App header tabs, from 37.5rem | C5 (the share dialog): waits A11-4; C6 (the theme picker): waits A11-5; C7 (the warning band arriving): waits A11-6 (the after is drawn) | every transition 1ms |
| 6.3 | `share-link.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R4 Input; R20 App header tabs, from 37.5rem | - | every transition 1ms |
| 6.3 generating | `share-link-loading.html` | colour | **STATUS** STATUS: the skeleton sheen, `--loop-period` 1.4s on `--ease-loop`, by `transform`<br>RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R20 App header tabs, from 37.5rem | S4 ("Generating" gives way to the link): arrives with its document | every transition 1ms; the loop is off, the bars stay in one tone |
| 6.4 | `shared-brief.html` | colour | **nothing moves**: a public read-only document; its bar and links are static (Public bar, Public document: do not move). The focus ring only | - | nothing to reduce |
| 7.0 | `account.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R20 App header tabs, from 37.5rem | - | every transition 1ms |
| 7.1 | `account-plan.html` | grey | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R20 App header tabs, from 37.5rem; R21 Account nav | - | every transition 1ms |
| 7.2 | `account-data.html` | colour | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R4 Input; R6, R7 Checkbox; R11 Inline link; R20 App header tabs, from 37.5rem; R21 Account nav | C9 ("Delete account" confirm): the dialog opens at once; S9 ("Export data" busy): waits A11-9 | every transition 1ms |
| 7.3 | `account-profile.html` | grey | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R4 Input; R20 App header tabs, from 37.5rem; R21 Account nav | - | every transition 1ms |
| 8.0 | `404.html` | grey | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button; R20 App header tabs, from 37.5rem | - | every transition 1ms |
| 8.1 | `500.html` | grey | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button | - | every transition 1ms |
| 8.2 | `maintenance.html` | grey | RESPONSE on `--dur-fast` and `--ease-standard`: R1, R2 Button | - | every transition 1ms |
| 9.0 | `privacy.html` | grey | RESPONSE on `--dur-fast` and `--ease-standard`: R19 Legal TOC; R22 Legal document links | - | every transition 1ms |
| 9.1 | `terms.html` | grey | RESPONSE on `--dur-fast` and `--ease-standard`: R19 Legal TOC; R22 Legal document links | - | every transition 1ms |
| 9.2 | `security.html` | grey | RESPONSE on `--dur-fast` and `--ease-standard`: R19 Legal TOC; R22 Legal document links | - | every transition 1ms |

**Counted:** 37 pages; 36 carry at least one RESPONSE, 1 moves nothing (6.4, the public brief); C1
lives on 1 (2.0); the skeleton loop on 3 (2.2, 4.2 theme loading, 6.3 generating); the anchor
scroll on 2 (4.0, 4.1); 13 moments wait for a state, named on 11 pages, every one a backlog row
(A11-1 to A11-12); S2 and S4 arrive with their documents (a live S2 is A11-13).


---

## 9. Threads that move, and the browser of 0.0

The owner asked for it on 2026-12-22: motion on the landing page, and threads a pointer can pull. It overrides two lines
above: "scroll reveal or hero motion on 0.0 (no job)" in section 2, and the two durations of section 4, which now lists all four. The line it does not
override: text and cards still do not fade in on scroll. Only a thread moves, and the one frame that holds the product.

| # | Where | Event | Job | How | Less motion |
|---|---|---|---|---|---|
| T1 | 0.0 and 1.x, `.weave` | first seen: loose lines run into their themes, and each name comes with its last line (on a phone 1.x has a band above the card, with no names) | CONNECTION: it is what Sift does | the path of each line, by `threads.js`, over `--dur-gather`; names by `opacity`, `--dur-base` | the lines stand gathered from the start |
| T2 | 0.0, `[data-draw]`: the three problems, the steps, the brief, the plans | first seen: the drawing is uncovered from left to right | CONNECTION: where a line comes from | `clip-path` over `--dur-gather`, `--ease-standard`. The class that covers it is added by the script, so without it nothing is hidden | never covered |
| T3 | every drawing of threads except a bundle | the pointer crosses a line: it follows, slips off at 20 to 44 px and swings to rest within 0.95 s | RESPONSE | the path of the lines that move and no other; no frame is asked for at rest | off |
| T4 | 1.x | a character is typed: three lines beside the field swing | RESPONSE | as T3 | off |
| T5 | 0.0 and 1.x, a theme name under the pointer or focus | its lines stay, the rest dim | CONNECTION, as in the thread map | `opacity`, `--dur-fast` | 1ms |
| T6 | 0.0, `.mk-frame` | the browser rises to the page while it scrolls into view | CONNECTION | `transform` on a scroll timeline (`animation-timeline: view()`); a browser without it shows the frame flat | flat |
| T7 | 2.0, a theme is ticked or cleared | its lines run from the row into the brief and on inside it; cleared, they withdraw to the row, and the others close up | CONNECTION: the choice and where it went | the path of each line, by `threads.js`, over `--dur-flow`; the bundle in the panel by `clip-path` | at once |
| T8 | 2.0 to 4.0 and back, a theme opens | the name, the number and the lines of the row travel to the head of its page, and back to the row | CONNECTION | a view transition between pages: groups over `--dur-flow`, fades over `--dur-base` | a plain step |
| T9 | 2.2, `data-art="ball"` | the ball of yarn turns and shrinks by the share of the work done, and its lines run to their themes | STATUS | paths, by `threads.js`, on every frame while the work goes on and the ball is in view | a still ball at its share |
| T10 | 0.0, the reader's own feedback | a line is added: its thread runs to its theme, and the number of the theme answers | CONNECTION | as T7 | at once |
| T11 | 4.0, `data-grow` on a map | first seen: the lines run from the sources to the total one after another, and the number counts them as they arrive; half a second later the lines run from each claim to its evidence | CONNECTION | the path of each line over `--dur-gather`; the total keeps its width. Come from 2.0, the head has its lines already (T8) and only the second map runs | every line and the whole number at once |

**T8 and the fork of Part B1.** Stage 11 did not take `@view-transition` because a cross-fade of the whole page says nothing
about where a thing came from, on every click. That holds: `threads.js` calls off every transition but this one. It runs only
when the name in the row is the name at the head of the page, so in the prototype, which has one theme page, for the first
theme and for the low signal one.

**The swing is physics and not a token:** its reach, rate and decay are numbers in `threads.js`, because no other element
could read them. **The spelling of T3:** a line is taken where the pointer crosses it, not where it is near, so a pointer at
rest moves nothing; a line in hand stays bent until the pointer goes on, as a string does. On a touch screen a sideways drag pulls the lines and a vertical one scrolls (`touch-action: pan-y`).

| Token | Value | Job | Read by |
|---|---|---|---|
| `--dur-flow` | 700ms, 1ms under reduce | lines running to where they were sent, a theme opening | T7, T8, T10 |
| `--dur-gather` | 1400ms, 1ms under reduce | lines finding their themes, a drawing uncovered along its length | T1, T2 |

## 10. The entrance of the landing page (the owner, 2026-12-22)

The owner asked for GSAP on 0.0: text and blocks that come in. It is the one page that sells and is not worked in, so it is the one
page where a movement may exist for the first impression alone. This is an exception to "a movement exists only for a job", it holds
for `design/_motion.js` only, and no screen of the application may use it or load GSAP.

| # | Where | What moves | Values | Under less motion |
|---|---|---|---|---|
| E1 | the H1 and every H2 | each line rises out of its own edge | 115% of the line, 1.15s and 1s, 0.09s between lines, `power4.out` | in place |
| E2 | the text and buttons under a heading | rise and fade in | 20 to 24px, 0.8s, `power3.out` | in place |
| E3 | rows, tiers, promises, questions, links, the board | the same, one after another | 36px, 0.8s, 0.08s between | in place |
| E4 | the three steps | fade in one by one, with no travel: their threads are measured from where the cards stand | 1s, 0.35s between | in place |
| E5 | the pink band and the brief in it | the band opens to the edges, the brief straightens, both by the scroll | 5% and 48px to 0; 90px and 3 degrees to 0 | in place |
| E6 | a question of the FAQ | the answer opens by its height | `--dur-base`, css, where the browser has `::details-content` | at once |

- Each runs once and never on the way back. A heading is put back whole when it has risen, so a new width breaks it anew.
- The hero waits for its entrance (`data-enter="wait"`, set by `_theme.js`), and at most two seconds: a file that did not load
  never leaves an empty page.
- These values are not tokens: nothing else may read them.
- The library is 126 KB before compression, three files in `design/vendor/gsap/`. Its licence, https://gsap.com/standard-license, permits
  use on any website and forbids it in tools that build animations visually in competition with Webflow. Sift is not one.

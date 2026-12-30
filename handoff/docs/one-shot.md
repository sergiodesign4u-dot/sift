# How to add a feature to Sift - the one-shot prompt

*Stage 13, Step 7. A prompt to copy whole into a new session (Claude, or another agent) when a
feature is added to the product after the handoff. Replace the two placeholders in angle brackets
on its first lines; change nothing else. Its visible place: `handoff/handoff.html`, section "How to
add a feature".*

*Internal document, English. No em dash anywhere in this file.*

```
TASK: add <FEATURE> to the Sift product. Its IA node: <X.Y, and the file ia/docs/pages/<node>.md>.

WHAT SIFT IS. A clickable product, not an application: no data, no API, no router, no state.
Every screen is static html in design/ showing the canonical data, and every state of a screen is
its own file. Read README.md and handoff/handoff.html first (the route, the boundary of the
package, the theme, who decides). Read every file from disk; anything already in your context is
an earlier snapshot and not a source.
This task is one step of CLAUDE.md, "How we work": build, check, hand back the five lists and wait for the
owner; nothing is committed. No critique is part of it: when one is run over your result, it uses two
instruments, Claude and Codex.
The checks need Node and the npm package playwright with its Chromium; if they are missing, say so in list 4.

THE RULE, IN TWO STEPS. (1) Nothing is invented in a screen file: a screen is assembled from what
the system already has. (2) What the system lacks appears in the SYSTEM first, as a full set, and
only then is placed on the screen. The system is meant to grow; it grows in design/system/, never
in a screen.

WHERE EACH THING COMES FROM
- Structure, states, SEO: the IA node ia/docs/pages/<node>.md. Its States section is the set of
  pages you build, every one of them, not only empty, error, loading and success. One md may cover
  several nodes, and yours may have no States section of its own: then the states are the captions
  of its mockup in ia/<node>.html, and you say so in your report. Kinds or states named only in the
  node's prose count as named: build each one whose event the repository gives (what happened, on
  which screen), and put the others in list 5. Named nowhere in the node, the feature or its states:
  stop, a new screen is written in IA first (CLAUDE.md, "Wireframes are
  history and stay grey"), and that is the owner's step, not yours. A state that exists only with data or memory (a
  stored choice shown again) is not drawn: see handoff/docs/behaviour.md, "How to read this file";
  name it in the roll call as not drawn, with the reason. A global component (a toast, a banner) is
  "not a page" for the product, but here it is shown on one: a copy of the screen where its event
  happens (handoff/docs/behaviour.md and ia/docs/flows.md name it), with the component on it, under
  the component's own key and file name; no document names that screen: list 5. A node some document
  still calls outside, or "after the handoff", is built now: this task is the decision to build it.
  ia/docs/sitemap.md says whether
  the node is MVP or LATER; ia/docs/flows.md says where it sits in a flow.
- Behaviour: handoff/docs/behaviour.md. When an error appears, what counts as valid, what an empty
  list shows: from there. A line under "Not decided", or marked [?], is not built by common sense;
  it is a question at the end of your report.
- Neighbours: handoff/docs/map.md, section 4. Find the screens of the same type and see which
  components and which microcopy keys stand in each of their zones. Build like them.
- Text: the tone of voice/docs/voice.md (four principles, the forbidden list). Every interface
  string lives in voice/docs/microcopy.md: read its introduction, sections A and B, and the
  section of your neighbour screens. A string that already exists is reused, never retyped
  differently. A new string is added there first, as a row of the table of your screen's section
  (Screen | Zone | Line | Type), and then placed on the screen word for word. The types are in its
  "Legend". Where an IA mockup and microcopy.md word the same line differently, microcopy.md wins.
- Markup: the components and patterns of design/system/. For each one you place, read its page
  design/kit/<component>.html: "When to use" and "Limits" decide whether it is the right one, and
  its markup is the markup you write. If the Limits refuse the case you have, that is not a licence
  to place it anyway: look for the component that allows it, and if none does, put the case in list
  5 of your report. An on and off choice is a checkbox: radio and toggle do not exist in this
  product (design/kit/docs/inventory.md), also where an IA mockup draws a toggle. The shell (app header, bottom tabs, footers, the icon sprite)
  comes from design/kit/shell.html, and on public pages also design/kit/site-footer.html and
  design/kit/public-bar.html.
  The hidden name of an icon-only button is a .vh text inside it, as design/kit/button.html shows.
  Said, not only shown: a glyph carries aria-hidden="true"; the current tab or link carries
  aria-current="page", the current step aria-current="step"; a chip carries aria-pressed,
  and a chip that opens a dialog carries aria-haspopup="dialog" instead.
  Announcing: a notice of an error carries role="alert"; a line that names a wait, or answers what
  the person just did, carries role="status"; everything else carries no role
  (design/kit/notice.html, "Limits"). A control the message speaks of carries aria-invalid="true" and
  aria-describedby with the id of the message, also where the message is a notice and not .field-err.
  An action that is unavailable is <button class="btn" type="button" disabled>, never a link.
  A component is missing: you DRAFT it, as the five things of
  design/kit/docs/architecture.md, "A component: five things": its css with its states in
  design/system/components/<name>.css; its page design/kit/<name>.html; its entry in
  design/kit/_nav.js in the group of its level; its @import in the group of its level in
  design/system/index.css, never at the end; its row in design/kit/docs/inventory.md with its
  level. Only then does it go on the screen. A draft is not yet the system: it stays uncommitted and
  comes first in list 5, with every choice of look you made, and it and its screen ship only when the
  owner says "keep" (CLAUDE.md, "Contributing to the system"). A block that stands on one screen only
  is drafted the same way, in design/system/one-off.css with no page; its second use makes it a component.
  A component that exists but does not reach your place: widening its rule to one more place, with
  no new look, is yours to make, in its css and on its page (the table that states the rule, and a
  row in "Changes"), and it is reported in list 3. A new look, variant or value is the owner's
  "keep": it is not drafted, it goes to list 5.
- Values: colour, spacing, type, radius and motion from design/system/tokens.css. Colour is read
  through a semantic role, never a primitive. A token is missing: it enters tokens.css first, a
  colour role at once in BOTH themes (:root, light, and [data-theme="dark"]), and only then is read
  through var(). architecture.md, "A value", and "How a role is named".
- Usage rules: design/kit/docs/architecture.md, "Usage rules" (how many of a component on one
  screen, next to what, where never).
- Width: design/kit/docs/responsive.md. The rule from design/system/CLAUDE.md, word for word:
  "Adaptation lives in a token, a component (`@container`, its place declared by the placer), a pattern or the shell (`@media`, the one point 37.5rem); `@media` in a screen file is forbidden."
- Motion: design/kit/docs/motion.md. The rule from design/system/CLAUDE.md, word for word:
  "Motion lives in a token, a component or a pattern, on a state that exists and for one of three jobs; in a screen file `transition`, `animation`, `@keyframes` and motion by script are forbidden, and a new duration is the owner's decision."

THE FILE AND ITS REGISTRATION (without this the screen exists only on disk)
- The file lies FLAT in design/: <screen>.html for the base state, <screen>-<state>.html for each
  other state, one file per state.
- Its head and the frame of the prototype panel are copied word for word from a neighbour screen
  of the same type (design/evidence.html is the reference): charset, viewport, robots and title
  from the IA node (a node that gives none takes the form of its neighbours in the same cluster,
  and your report says so), the links system/index.css and _panel.css, the script _theme.js in the head,
  the wrapper .ds-shell > <aside id="ds-panel" data-node="X.Y" data-state="<state key>"> plus
  .ds-stage > .ds-canvas, and <script src="_nav.js"></script> before </body>. No font link: the
  typefaces arrive through system/index.css.
- After </head>, a comment: the node, the name, and what you decided. No em dash in it, and none of
  the words the self-check below greps for.
- Register the screen in design/_nav.js, window.DESIGN_NAV, in its cluster:
  { key: 'X.Y', label: '...', file: '<screen>.html', state: 'colour', states: [ { key: 'base',
  label: '...', file: '<screen>.html', grey: false }, ... ] }. `grey: false` says there is no grey page;
  a page that stands on another screen also gets over: '<that screen>.html'. If the node already stands there as
  state: 'out', that entry is the one you replace. The hub design/overview.html draws its flows and
  its coverage map from this registry, so the screen appears there by itself.
- Names nobody gives you: the file is <screen>-<state>.html with the state in the IA's own word, the
  key is that word, the label is short, and the title is the base title plus ", <state>". Where the
  neighbours disagree on titles, name the state.
- Links inside the page point at design/ file names, never into wireframes/.

THE RECORD (before the checks below: they come out clean only after it. A fix made after a check: run
the scripts here again)
- python3 scripts/kit/sync.py, after every change of a component, a token or the set of screens. It writes
  "Where it stands" and "Tokens it reads" on the component pages, `uses` in design/kit/_nav.js, the places in
  design/kit/docs/inventory.md and design/kit/overview.html, and "Reads" and "Stands on" in the css. Never
  edit those counts by hand. A new component first needs its line in WEARS at the top of the script: the class
  a page must carry to wear it. A line that starts with "!" in its output is a defect to close.
- node scripts/handoff/map.js rewrites handoff/docs/map.md, and python3 scripts/handoff/page.py
  rebuilds handoff/handoff.html from it. Without them the map does not know your screen.
- The totals of handoff/handoff.html (components, pages, screens) are hand-written: correct them.
- What your page made untrue: the row of handoff/docs/behaviour.md that said it has no page, the list
  of roles in handoff/docs/a11y.md if you placed one, and the backlog row it closes or half closes
  (say which half). Counts with a date on them (the runs of a11y.md, "of the 40 pages" on a kit page
  whose component you did not place) stay: they were true on that date.
- docs/decisions.md: one section for the feature, what was decided, why, what was rejected. No row
  in the README status table and no flag in /_nav.js: those are per stage.

FORBIDDEN IN A SCREEN FILE: @media, transition, animation, @keyframes (and @starting-style,
@view-transition, motion by script), a <style> tag, a style attribute, a hex value, a number in px
or a font name outside an inline svg, a class the system does not define. The panel wrapper
classes ds-shell, ds-stage and ds-canvas are allowed.

CHECK YOUR OWN WORK (from the repository root)
- All checks in one command, at the end, after THE RECORD: bash scripts/check.sh. The single ones, while you work:
- The contract gate, every page you made: bash scripts/rollout/gate.sh <file>.html ...
  A clean page prints 0 0 0 0 0 [] [].
- The browser, every page at 360 and 1280, dark and light (overflow, targets, contrast):
  node scripts/rollout/accept.js <file>.html ...
- Every string on the page against microcopy.md: node scripts/rollout/textcheck.js <file>.html ...
- The registry against the disk and the coverage map: node scripts/rollout/cover.js
- Accessibility of what YOU added, the instruments of handoff/docs/a11y.md (contrast of pairs in
  both themes, a Tab walk, text at 200%, emulated reduced motion, names, targets):
  node scripts/handoff/a11y.js <file>.html ...
  It ends with an error when anything fails. A failure is fixed, or, if it lies outside your work,
  written down in your report. A disabled control is exempt from contrast: a11y.js lists it as exempt, and accept.js may list it: say so, change nothing.
- A component or token you added: its page in design/kit/ opens with no error in the console, and
  node scripts/rollout/accept.js and node scripts/handoff/a11y.js run on kit/<name>.html find nothing
  that the same run on kit/notice.html does not find too (the stand's own panel and tables fail
  there). gate.sh and textcheck.js are for product screens only.

HAND BACK, five lists:
1. the files you made or changed;
2. the roll call: pages N, of them states K, against the States section of the node;
3. what you added to the system (component, token, one-off), each with its five or two places, and
   every existing component whose rule you widened;
4. every place you stumbled or had to guess, with the document that should have answered it.
   A silent guess hides a defect of the documentation; a question costs less than a guess;
5. what waits for the owner: first the drafts that need a "keep", then what is missing and you did
   NOT invent: a component, a state, a string, a number, a decision. Each missing thing is also a row
   in design/kit/docs/backlog.md, with the next free ID, a level and a priority.
```

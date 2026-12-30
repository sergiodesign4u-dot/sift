# Behaviour - Sift handoff

*Stage 13, Step 2. What the static screens do not show: when each state appears, what counts as
valid, what an empty list shows, where success leads. Everything else is read through the link.
Its visible place: `handoff/handoff.html`, section "Behaviour" (Step 5).*

*Internal document, English. No em dash anywhere in this file.*

## How to read this file

- **The source of the spec is the colour product, `design/*.html`.** A row names one of four
  sources, and a row with none is not written here but goes to "Not decided" at the end:
  **screen** (the state exists in the markup of the named file), **flow** (the transition exists in
  `ia/docs/flows.md`), **node** (a requirement of `ia/docs/pages/<node>.md`), **grey, screen in the
  backlog** (only for a step whose screen was never built in colour).
- **The spec links, it does not copy.** A string is a key into `voice/docs/microcopy.md`, written
  `mc §<section> <screen> · <zone>` (for example `mc §3 CSV (3.2) · Notice` is the row whose first
  two cells are "CSV (3.2)" and "Notice" in section 3). A look is a component and its variant, with
  its page in `design/kit/`. A number is the name of a token.
- **The package boundary.** This is a clickable prototype: no data, no API, no router, no script
  beyond the theme switch, the panel, the threads (`design/system/threads.js`) and eight small ones: `_auth.js`, `_dialog.js`, `_frame.js`, `_loading.js`, `_motion.js`, `_plans.js`, `_sample.js` and `_try.js`, each described below or beside its state. A state is a file of its own, and a transition is a link
  between two files. Where the product would decide at run time (a request returns, a timer ends),
  the spec names the decision and the file of each outcome; the prototype shows each outcome as a
  page and links them the way the person would travel.
- **A control is named by its label in quotes, beside its key.** The quote says which control is meant;
  the wording belongs to `microcopy.md`, and where the two differ, `microcopy.md` is right.
- **"Button" is the component, not the element.** A control that leads to another page is a link in
  the markup (`a.btn`), and that is correct; one that acts in place is a `button`.
- **A state that needs data is not drawn.** What exists only because the product remembers
  something (a stored cookie choice shown again on 8.3, a form reopened with the person's own
  values) has no file: the node describes it, the build makes it, and a page that drew it would
  invent the data.
- **A control whose effect needs a script is drawn and does nothing.** Close on a message, Copy, a
  checkbox: the prototype shows the control, its name and its states, and the build gives it its
  effect. If the effect is another page, it is a link to that page.

## Flow 1: Bring the signal in (first-run activation)

`ia/docs/flows.md`, Flow 1. From an empty workspace to a first synthesis on the PM's own data. Two
branches, CSV and Intercom, meet at the same loading and the same success.

### Steps

| # | Screen, action, screen | Source |
|---|---|---|
| 1.1 | First run: 2.1 Synthesis empty (`synthesis-empty.html`): the card "Start with one source" carries the one primary action "Import a CSV" (`mc §2 Empty (2.1) · Card`), to 3.2, and a ghost button "Connect Intercom", to 3.3 | screen `synthesis-empty.html`; node `synthesis.md` States, 2.1 |
| 1.2 | 3.4 Sources, none connected (`sources-empty.html`), reached by the Sources tab: the CSV row carries the one primary action "Import a file" and leads to 3.2; the Intercom row's "Connect" is a ghost button and leads to 3.3 | screen `sources-empty.html`; node `sources.md` States, 3.4 |
| 1.3a | CSV branch: 3.2, step 1 (`connect-csv-upload.html`), "Choose a file"; the prototype goes on to `connect-csv-ready.html`, the person passes `connect-csv.html` first: map columns, review; "Import N items" (button, primary; `mc §3 CSV (3.2) · Action bar`) leads to 2.2. The action bar (component `actionbar`, form `actionbar--hold`) stays at the bottom edge | screens `connect-csv-upload.html`, `connect-csv-ready.html`; flow (Upload, Map, Ingesting) |
| 1.3b | Intercom branch: 3.3 (`connect-intercom.html`), "Continue to Intercom" opens Intercom's own window; on success the flow goes to 2.2. The prototype has no such window and goes to 2.2 at once | screen `connect-intercom.html`; flow (OAuth, Auth, Ingesting); node `sources.md` 3.3 |
| 1.4 | 2.2 Synthesizing (`synthesis-loading.html`): ingest and scrub, cluster, rank | screen `synthesis-loading.html`; flow (Ingesting) |
| 1.5 | Usable feedback found: 2.0 Synthesis, populated (`synthesis.html`). The job is closed | flow (Enough yes, Synth); screen `synthesis.html` |
| 1.6 | Back: "Back to sources" (button, ghost) on 3.2 and 3.3 returns to 3.0 without importing | screen `connect-csv.html`, `connect-intercom.html` |

### States on each step

| Step | State | What the person sees and can do | Source |
|---|---|---|---|
| 2.1 | empty, first run | the three columns of 2.0 with nothing in them: the card with the first source, outlined places (component `slot`) for the themes and the brief, lines between them; no scope line and no steps | screen `synthesis-empty.html` |
| 3.4 | empty, none connected | the choice of the first source: two rows (component `source-card`, form `src-card--wide`) and an outlined place for the feedback; no Connected group | screen `sources-empty.html`; node `sources.md` States |
| 3.4 | a source that cannot connect yet | one line under the choice says that Zendesk is not connectable yet, with the CSV way round (`mc §3 Empty (3.4) · Note`) | screen `sources-empty.html`; node `sources.md` block 4 |
| 3.2 | choose a file | the drop zone, one button, and the outlined place that names the next step (`mc §3 CSV (3.2) · Drop`) | screen `connect-csv-upload.html`; node `sources.md` States |
| 3.2 | file chosen | the file line names the file, its rows and columns (`mc §3 CSV (3.2) · File`); "Choose a different file" (link, ghost) goes back to step 1 | screen `connect-csv.html` |
| 3.2 | mapping | one row per column of the file: its sample, a Sift field (component `input`, dense select), an Import switch (component `checkbox`). A contact column maps to "Contact (scrubbed)" | screen `connect-csv.html`; node `sources.md` 3.2 |
| 3.2 | a column set to import with no field | a warning (component `notice`, warn; announced, `role="status"`) names the column and the two ways out (`mc §3 CSV (3.2) · Notice`); the action bar counts what still needs a field (`mc §3 CSV (3.2) · Action bar`) | screen `connect-csv.html` |
| 3.2 | review | what will be imported: items, columns, which columns are off and what that means for contact data, what is scrubbed (`mc §3 CSV (3.2) · Review`) | screen `connect-csv.html` |
| 3.2 | unmapped-column error | no column with Import on is set as "Feedback text" (D-2, D-11): an error (component `notice`, error; announced, `role="alert"`) takes the place of the warning and says what to choose (`mc §3 CSV (3.2) · Notice (unmapped-column error)`); the column that is on and has no field carries the error line under its select (`mc §3 CSV (3.2) · Field error (unmapped-column error)`); the select it speaks of is invalid and tied to it (`aria-invalid`, `aria-describedby`); the item count is 0 and "Import N items" is unavailable. It goes when a column gets the field: the way back is the mapping, not the upload | screen `connect-csv-unmapped-error.html`; node `sources.md` States; flow (MapErr, Map) |
| 3.2 | ready to import | every column with Import on has its field, "Feedback text" among them: no notice, a note in the action bar that every imported column has a field (`mc §3 CSV (3.2) · Action bar (ready to import)`), the step strip on "Review and import", "Import N items" available (D-1) and leading to 2.2 | screen `connect-csv-ready.html`; node `sources.md` States; flow (Map yes, Ingesting) |
| 3.3 | authorize | what Sift will be allowed to do, as a list (`mc §3 Intercom (3.3) · Scopes`), before Intercom's window opens | screen `connect-intercom.html` |
| 3.3 | auth failed | an error (component `notice`, error; announced, `role="alert"`) stands inside the authorize card and says nothing was connected and what to check (`mc §3 Intercom (3.3), auth failed · Notice`); "Try again" (button, primary) and "Back to sources" | screen `connect-intercom-error.html`; flow (AuthErr, OAuth) |
| 3.3 | sync loading | the first sync after authorization | node `sources.md` 3.3. **No page:** the prototype goes from 3.3 to 2.2; backlog R12-26 |
| 2.2 | loading | the scope line names what is being read and says the person may leave (`mc §2 Loading (2.2) · Scope`, announced, `role="status"`); the strip marks the finished step and the two to come (`mc §2 Loading (2.2) · Steps`). The ball of yarn unwinds by the share of the work done (`data-done`, 0 to 1), which the build takes from the server; at the end 2.0 opens by itself. In the prototype that runs after an import, a connection or "Try again"; opened from the panel the screen stops at 0.6 | screen `synthesis-loading.html`; `design/_loading.js`; node `synthesis.md` States |
| 3.6 | disconnect | "Disconnect Intercom" (button, outlined, danger) opens a dialog that says what stays; "Cancel" has the focus, Escape and a press outside close it. "Disconnect" ends the connection and opens 3.0 without Intercom. **Not drawn:** the prototype only closes the dialog | screen `sources-manage.html`; `mc §3 Manage (3.6) · Dialog` |
| 3.6 | manage a CSV import | the same page for a file: no sync to stop, so "Import a file" goes to 3.2 and "Remove CSV import" asks once more in the dialog; the items and the citations stay. In the prototype `design/_sample.js` puts these words in place of the Intercom ones at `sources-manage.html?source=csv` | screen `sources-manage.html`; node `sources.md` 3.6 |
| 7.2 | delete account | "Delete account" (button, outlined, danger) opens a dialog that says what goes; "Keep account" has the focus, Escape and a press outside close it. The prototype only closes the dialog (`mc §7 Data (7.2) · Dialog`) | screen `account-data.html` |
| 2.0 | filter open | "Source: all", "Last 30 days" and "Confidence: all", or the one "Filter" under a 39rem place (component `chip`, opens a dialog), open the same dialog. It holds three groups, one value on in each, every value with its count (`mc §2 Synthesis · Filter dialog`). The list changes only on "Show N themes", whose number follows the choice; Escape and a press outside leave it as it was; "Clear filters" returns source and confidence to all and leaves no range on, so the whole workspace counts. **Not drawn:** in the prototype the values do not answer a press, and every way out only closes the dialog | screen `synthesis.html`; node `synthesis.md` States, Filter open |
| 2.0 | the scope strip | not interactive; its widths are counts of items (`viewBox` is the whole workspace), so a filter redraws it with the numbers and the key (`mc §2 Synthesis · Scope, key`) | screen `synthesis.html` |
| after 2.2 | nothing usable found (0 items left after scrubbing, D-4) | empty: loosen the filters or add a source, back to Sources | flow (Enough no, Empty, Sources). **No page in colour or grey:** backlog R12-26 |
| after 2.2 | no usable feedback anywhere | the one true dead end of the flow: nothing to synthesize yet | flow (NoData); node `sources.md` States ("lives in Flow 1, not on a screen") |
| after 2.2 | the run fails | 2.3: the last complete synthesis stays readable and is linked; the failure is stated with what was not lost (`mc §2 Error (2.3) · Scope`, `· State`); "Try again" (button, primary) back to 2.2, "Go to Sources" (button, ghost) | screen `synthesis-error.html` |

### Edge cases

| Case | Behaviour | Source |
|---|---|---|
| The PM cannot get an admin to authorize Intercom before knowing the product works | CSV is the path that waits on no one, so the primary action stands on the CSV card, Intercom is secondary | node `sources.md` States, 3.4 (D3) |
| A file carries contact columns | the column can be left out entirely (its Import off), and the review says no contact data is read; mapped, it is "Contact (scrubbed)" | screen `connect-csv.html`; `mc §3 Empty (3.4) · Card` |
| Personal details inside the feedback text | removed before anything is stored, said on the review and on every screen of the flow | screen `connect-csv.html` (`mc §3 CSV (3.2) · Review`); node `sources.md` Purpose |
| The person leaves 2.2 before it finishes | allowed; the run carries on | screen `synthesis-loading.html` (`mc §2 Loading (2.2) · Scope`) |
| A second source is added later | the themes recount | screen `sources-empty.html` (`mc §3 Empty (3.4) · Head`); node `sources.md` |
| One failed run | not terminal: the previous synthesis stays readable and the run can be repeated from the same corpus | screen `synthesis-error.html` |

### Validation

| Form | Rule | Source |
|---|---|---|
| CSV mapping (3.2) | every column set to import needs a Sift field. An optional column without one raises the warning and is counted in the action bar; no column set as "Feedback text" raises the error in its place, and the action bar names that field | screens `connect-csv.html`, `connect-csv-unmapped-error.html`; the owner, 2026-12-22 (D-11) |
| CSV mapping (3.2) | every column control has a label (the select and the switch, each named after the column) | node `sources.md` SEO and accessibility; screen `connect-csv.html` (`mc §3 CSV (3.2) · Field labels`) |
| CSV mapping (3.2) | "Import N items" is unavailable while a column set to import has no field, or while no column is set as "Feedback text"; it becomes available when neither is true. Drawn as a disabled button | the owner, 2026-12-15 and 2026-12-22 (D-1, D-11 below) |
| CSV mapping (3.2) | an import is valid with "Feedback text" mapped; every other field is optional | the owner, 2026-12-15 (D-2) |
| CSV file (3.2) | the accepted file type, size, row limit and encoding, and a file over the plan's monthly limit | `[?]` open for the build (D-3) |
| Intercom (3.3) | access is confirmed by Intercom, not by a form in Sift | screen `connect-intercom.html`; flow (Auth) |

## Flow 0: Main job, synthesis to a defensible call

`ia/docs/flows.md`, Flow 0. The spine the other four flows hang from: it is described here by its
steps and its decisions, and each stretch that another flow details points there instead of
repeating it.

### Steps

| # | Screen, action, screen | Source |
|---|---|---|
| 0.1 | 2.0 Synthesis (`synthesis.html`): is a synthesis ready for this cycle? No (first run or stale): Flow 1. Yes: the ranked themes | flow (Open, Ready); screen `synthesis.html` |
| 0.2 | The ranked list: theme cards (component `theme-card`) ranked by signal rank, each with its count ("42 items"), one line for each item, and, on thin evidence, the "low signal" badge (component `confidence`); the whole card opens 4.0 | screen `synthesis.html`; node `synthesis.md` Theme card, Behavior |
| 0.3 | Filters (component `chip`, in the `toolbar`): source, recency, confidence, each with its count (`mc §2 Synthesis · Toolbar`); they narrow the ranking in place and the scope line restates itself (`mc §2 Synthesis · Scope`). The recency default is the last 30 days | screen `synthesis.html`; node `synthesis.md` Filter / sort control, Scope line (the owner, 2026-12-15) |
| 0.4 | "Load 6 more themes" (button, bare; `mc §2 Synthesis · List foot`): the rest of the ranking under the same denominator | screen `synthesis.html`; node `synthesis.md` block 6 |
| 0.5 | Spot-check a theme: 4.0, then 5.0. Detailed in Flow 2 | flow (Drill, Raw, Trust) |
| 0.6 | Select themes (component `checkbox` on each card): the brief panel (`.brieftray`, component `selbar`) names each picked theme, its lines run into the panel, and the sum and "Build brief" follow (`mc §2 Synthesis · Brief panel`; one action, D-9). On a wide screen the panel is always there and with nothing picked it says what to do; on a narrow one it is a bar at the bottom, only while something is picked. On a real first open nothing is picked: the prototype opens with theme 1 so the lines can be seen | screen `synthesis.html` with `design/system/threads.js`; node `synthesis.md` block 7 |
| 0.7 | Build and share the brief: 6.1, 6.3, 6.4. Detailed in Flow 4 | flow (Prioritize, Brief, Share, Shared) |
| 0.8 | In the session: the call stands, or it is pushed back and defended live. Detailed in Flow 3 | flow (Session, Challenge, Defend) |

### States and decisions

| Step | State or decision | Behaviour | Source |
|---|---|---|---|
| 2.0 | populated | the scope line names themes, items in range, the corpus and the sources, and when it was synthesized | screen `synthesis.html` |
| 2.0 | filtered to nothing | a recover-by-loosening message, not a dead end | node `synthesis.md` Filter / sort control, Behavior. **No page:** backlog R12-26 |
| 2.0 | theme strong enough to trust? | thin themes carry "low signal" (n below 10, D-6) and are still shown and still selectable | flow (Strong, Thin); screen `synthesis.html`; the owner (D-6) |
| 2.0 | one theme fails the spot-check | discard it and pick another: back to the ranked list | flow (Discard, Themes) |
| 2.0 | the trail is systematically broken | the dead end of the whole product: the synthesis is not trusted, the PM falls back to reading by hand | flow (Dead) |
| 2.0 | where a priority is kept | in the order of the themes in the brief, nowhere else; the brief panel has no action for it | the owner, 2026-12-15 (D-9) |

## Flow 2: Trust the synthesis (confidence and spot-check)

`ia/docs/flows.md`, Flow 2. From a theme that catches attention to calibrated trust, without
re-reading the raw data.

### Steps

| # | Screen, action, screen | Source |
|---|---|---|
| 2.1 | 4.0 Theme detail (`theme.html`): the label, the scope line with the count per source, first and latest feedback and the rank (`mc §4 Theme · Scope`), the claims (component `claim`), each with the citations it rests on; pointing at a claim or tabbing to its citation keeps its lines and fades the rest | screen `theme.html` |
| 2.2 | Strong or low signal? Low: 4.1 (`theme-low-signal.html`), the badge and a notice that names the weakness (component `notice`; `mc §4 Low-signal (4.1) · Notice`); treat it as a lead, act on the trusted themes | screen `theme-low-signal.html`; flow (Conf, Low, Decide) |
| 2.3 | The evidence list: snippets (component `snippet`) grouped by source, each opens 5.0; a source with no item draws no empty group, one line says that it has none (`mc §4 Low-signal (4.1) · List note`) | screen `theme.html`, `theme-low-signal.html` |
| 2.4 | 5.0 Evidence source (`evidence.html`): the raw item in context, its provenance (`.src-stats--band`), "Copy quote" (button, primary) and "Back to theme" | screen `evidence.html` |
| 2.5 | Do the quotes match the label? Yes: the theme is real, act on it. One theme off: back to 4.0, check another. Systematically broken: the dead end of Flow 0 | flow (Match, Verified, DiscardT, Broken) |

### States, edge cases

| Step | State | Behaviour | Source |
|---|---|---|---|
| 4.0 | loading | the scope line keeps the count and says the items are opening (`mc §4 Loading (4.0) · Scope`, announced); the groups stand with their counts and no items | screen `theme-loading.html` |
| 4.0 | error | the count still holds, the items did not load; "unverified: the point of this screen is that you can check it"; "Try again" back to loading, "Back to Synthesis" (`mc §4 Error (4.0) · State`) | screen `theme-error.html` |
| 4.0 | more items | "Load N more items" (button, bare; `mc §4 Theme · List foot`); on 4.1 all items are on screen and the list says so | screen `theme.html`, `theme-low-signal.html` |
| 4.0 | under a recency window | 4.0 counts its items in the window it was opened from and names the window in its scope line; "first seen" stays a fact about the theme (`mc §4 Theme · Scope`) | the owner, 2026-12-15 (D-8) |
| 5.0 | copy | "Copy quote" copies the quote with its citation; the button reads "Quote copied", then returns, and the status region says it (`mc §5 Evidence · Action, done`, `· Status`). **Not drawn:** the prototype has no script | screen `evidence.html` (the status region exists); `mc §5` |
| 5.1 | the raw item cannot be shown | scrubbed beyond display (GDPR): Sift says so rather than show a broken quote; the citation is flagged as unresolved and the theme stands on its other evidence; "Back to theme" | screen `evidence-redacted.html` |
| 3.5 | a source unavailable | the citations to items already stored still open; what pauses is new feedback; the failed source carries its own status and the likely cause, and the message above the list holds the one "Try again" (button, primary) | screen `sources-sync-error.html` (`mc §3 Sync-error (3.5) · Notice`); flow (Avail, SrcErr) |

## Flow 3: Defend live under challenge

`ia/docs/flows.md`, Flow 3. In the room, the call is challenged by an anecdote. A live, in-room
flow: no loading state (flow, States).

| # | Step | Behaviour | Source |
|---|---|---|---|
| 3.1 | The brief is open, or Sift is at hand | pull the theme live: 6.4 (`shared-brief.html`) for anyone in the room, or 4.0 and 5.0 for the PM: the count and the verbatim quotes on the spot | flow (HasBrief, Pull, Show); screen `shared-brief.html`, `theme.html`, `evidence.html` |
| 3.2 | Evidence holds | the call stands; the job is closed | flow (Grounded) |
| 3.3 | The challenge is a genuine new signal | it is noted for the next import (Flow 1); single-item capture in the meeting is fast-follow, not MVP, so there is no screen for it | flow (Capture, Reframe) and its note |
| 3.4 | Neither the brief nor Sift at hand | the As-Is failure, kept in the flow on purpose: the defence against it is a brief made before the session (Flow 4) | flow (Scramble) |

## Flow 4: Share the brief before the session

`ia/docs/flows.md`, Flow 4. The PM builds and shares; the stakeholder reads with no login.

### Steps

| # | Screen, action, screen | Source |
|---|---|---|
| 4.1 | Into 6.1 from 2.0 ("Build brief" in the brief panel), from 4.0 ("Add to brief"), or from 6.0 ("Build brief"; on 6.5 empty, "Build your first brief") | screen `synthesis.html`, `theme.html`, `briefs.html`, `briefs-empty.html` |
| 4.2 | 6.1 Build (`build-brief.html`): the title with a draft marker; the themes ticked on 2.0, by signal; the order IS the recommended priority (`mc §6 Build (6.1), Thin-warning (6.2) · Toolbar`); "Add themes", remove one (button, icon); "Why this order" in the PM's words, kept apart from the evidence (component `field`, textarea) | screen `build-brief.html`; node `briefs.md` 6.1 |
| 4.3 | The action bar (component `selbar`, variant `static`): the count of themes and items behind them, "Save draft" (to 6.0), "Preview" (6.4 as the stakeholder will see it), "Generate share link" (button, primary) | screen `build-brief.html` (`mc §6 Build (6.1), Thin-warning (6.2) · Action bar`); node `briefs.md` 6.1 f |
| 4.4 | Generating: 6.3 loading (`share-link-loading.html`), announced (`mc §6 Share-link loading · Dialog`), with nothing to press; when the link is ready 6.3 opens by itself. In the prototype that runs after 6.1 and 6.2 (`design/_loading.js`) | screen `share-link-loading.html`; flow (Gen) |
| 4.5 | 6.3 The link is live (`share-link.html`, component `dialog`): the link in a read-only field, "Copy", who made it and whether it was opened; "Disable link", "Done" (to 6.0), "See what they see" (button, primary, to 6.4) | screen `share-link.html` |
| 4.6 | 6.4 Shared brief (`shared-brief.html`), public, no login, noindex: the priority list, the PM's rationale, each theme with its quotes and their sources beside the claim, the sources and the method | screen `shared-brief.html`; node `briefs.md` 6.4 |

### States, edge cases

| Step | State | Behaviour | Source |
|---|---|---|---|
| 6.0 | populated | two groups, Shared and Drafts; a shared brief offers "Manage link" (6.3 again, so a live link can be disabled at any time) and "Open", a draft "Continue"; an old link stays readable after the themes move on (`mc §6 Briefs (6.0) · Scope`) | screen `briefs.html`; node `briefs.md` |
| 6.5 | empty | the count of themes to build from; the three strongest themes, the card "Your first brief" with the one action "Build your first brief", and an outlined place for what the stakeholders open | screen `briefs-empty.html` |
| 6.1 | a thin theme in the brief | one line above the list names every thin theme with its count and says that it is a lead and not a pattern (`mc §6 Build (6.1) · Notice`) | screen `build-brief.html?themes=1,6`, `design/_sample.js`; the owner, 2026-12-31 |
| 6.2 | a thin theme ranked above stronger ones | a notice names the theme, its position and its weakness; nothing is removed and the order stays the PM's; the theme keeps "low signal" in the shared brief; the action bar counts the thin themes | screen `build-brief-thin-warning.html` (`mc §6 Thin-warning (6.2) · Notice`); node `briefs.md` 6.2; flow (ThinWarn) |
| 6.3 | copy the link | "Copy", then "Link copied" in the button and the status region (`mc §6 Share-link (6.3) · Dialog, done`). **Not drawn:** no script | `mc §6` (the row names it) |
| 6.3 | the dialog itself | it takes focus and keeps it, Escape closes it, and focus returns to "Generate share link". **Not drawn:** no script | `design/kit/dialog.html`, Properties |
| 6.3 | disable the link | it stops working for everyone (`mc §6 Share-link (6.3) · Dialog`) | screen `share-link.html` |
| 6.4 | the stakeholder never opens it | not a dead end: the PM defends live in the session, Flow 3 | flow (Fallback) |

## Outside the flows: 8.3 Cookie consent

| Screen | State or case | Behaviour | Source |
|---|---|---|---|
| 8.3 | first visit to a public page | the strip (component `consent`) lies at the bottom, the page behind stays usable; no analytics cookie is set before an answer; there is no close button | screen `cookie-consent.html`; node `system.md` 8.3 |
| 8.3 | "Accept all" or "Reject all" | the answer is stored and the strip leaves; the app inherits it. **Not drawn:** no script, both links open 0.0 | node `system.md` 8.3; `design/kit/consent.html`, "For the build" |
| 8.3 | "Choose cookies" | the settings: Strictly necessary "Always on", Analytics off; "Reject all" or "Save choices" (`mc §8 Cookie consent (8.3) · Settings`) | screen `cookie-consent-manage.html` |
| 8.3 | reopened by "Cookie settings" in the full site footer | the settings with the stored choice; focus moves in and returns on closing. **Not drawn:** it needs stored data | node `system.md` 8.3, States |

## Outside the flows: 8.4 Toast

| Screen | State or case | Behaviour | Source |
|---|---|---|---|
| 8.4 | an action took effect | one line, announced (`role="status"`), at the bottom right, above the bottom tabs on a phone; it never takes focus | node `system.md` 8.4 |
| 8.4 | the events | a source is connected, over 2.2; the share link is copied, over 6.3 (`mc §8 Toast (8.4)`). An error is never a toast | the owner, 2026-12-22 |
| 8.4 | leaving | after 6 seconds, or by "Close"; the count stops under the pointer and the focus. **Not drawn:** no script | the owner, 2026-12-22 |
| 8.4 | a second toast | it replaces the first | the owner, 2026-12-22 |

## Roll call of the flows

`ia/docs/flows.md` holds 5 flows.

| Flow | Verdict |
|---|---|
| Flow 0, Main job: synthesis to a defensible call | **described**, by its steps and decisions; its stretches point to Flows 1 to 4 |
| Flow 1, Bring the signal in | **described** |
| Flow 2, Trust the synthesis | **described** |
| Flow 3, Defend live under challenge | **described**; two of its steps have no screen by the flow itself (in-room, fast-follow) |
| Flow 4, Share the brief before the session | **described** |

**Flows 5 = described 5 + deliberately not 0.**

Screens outside the five flows, described by their node and not by a flow: 1.x Auth, 3.6 Manage,
7.x Account, 8.x System, 9.x Legal, 0.0 Home. Their behaviour is their node's States section and
their screen files; Step 2 covers the flows, as the pack asks.

0.0 has one behaviour of its own since 2026-12-22: the plan calculator (`design/_plans.js`). Up to 4 seats is Starter, 5 to 20
is Growth, above 20 is Enterprise; one person with up to 250 items a month is Free. The plan that fits is marked and takes
the filled button. Without the script the page opens on 5 people and the calculator is hidden.
The product on 0.0 stands in a browser (`design/_frame.js`): the address names the screen open inside, "Open full size" opens
that screen, and "Start over" appears once the reader has left the first one. The brand leads to 0.0 for a guest and to 2.0
in the app (`ia/docs/pages/navigation.md`).
1.x does two things in place (`design/_auth.js`): "Show" and "Hide" on every password, set back to hidden on submit; and the
line under an email that is not a full address, on submit, gone as soon as it is one. **For the build:** an empty field also
stops the form; the prototype lets it through so the pages can be clicked.
The reader's own feedback on 0.0 (`design/_try.js`): "Add", Enter, a pasted text of several lines or a press on an example makes a
note, and a thread runs from it to the theme whose words it holds. Nothing is sent or kept. The board holds 9 notes and the oldest
leaves; the cross removes one, and the focus goes to the next. An empty field gets its error line, an item no theme fits goes to
"No theme yet", and an email address or a phone number is replaced by "[email]" or "[phone]"; a date, a range of years, an IP address, a version,
an amount and the number of an order stay.
The entrance of 0.0 (`design/_motion.js`, GSAP 3.15.1 from `design/vendor/gsap/`): headings rise by line, blocks follow once as they come
into view, the pink band opens to the edges. Under less motion, or without the files, everything stands in its place.
1.2 goes step by step (node `auth.md`): step 1 asks for the email and takes no empty field; step 2 names that address, sends the link
again on request and has no way on, because the way on is in the inbox; the link opens step 3, which wants 8 characters and the same
password twice; then 1.1 opens with "Your password is changed." and the email in its field. A link older than 30 minutes opens step 1
with the reason. Step 2 says the same whether the account exists or not. The dark strip under step 2 is the prototype's inbox, not the product.
The two thread maps of 4.0 (`data-grow`) draw themselves the first time they are seen: the sources run into the total, which counts
up to its number, then the claims run to their evidence (`motion.md` section 9, T11).
A theme pressed in 2.0 opens into the head of 4.0, and back (`motion.md` section 9, T8); a browser without view transitions opens
the page as before.
A theme, a quote or a source opens as itself: the address says which one was pressed (`theme.html?theme=2`, `evidence.html?theme=2&item=3`,
`sources-manage.html?source=csv`) and `design/_sample.js` puts its data into the page that is drawn once. **For the build:** the server does
this, and that file is only a sample of the shape of the data. The brief carries its themes the
same way, `?themes=2,6`, from the ticks of 2.0 through 6.1 and 6.3 to 6.4. Limits of the prototype: the title of a new brief is the example's, its
reason starts empty, a theme removed or moved on 6.1 is not carried on, and "Build brief" with nothing ticked opens the example with three themes.
A first import of 840 items (3.2) leads to a 2.2 that reads the whole example, 3,750 items from 2 sources; in the product it reads what was imported.
4.0 failed (`theme-error.html`): "Try again" goes through the loading state and opens the theme (`design/_loading.js`).
"Log out" pressed inside the browser drawn on 0.0 returns that browser to its first screen (`design/_frame.js`).
7.3: "Save changes" keeps nothing in the prototype, so a new name is gone on the next page; the build stores it.
Threads can be pulled with the pointer on every drawing; it changes no data (`design/kit/docs/motion.md` section 9).

## Decided by the owner (2026-12-15), formerly "not decided"

| # | Question | Decision | Where it shows |
|---|---|---|---|
| D-1 | Is "Import N items" blocked while a column set to import has no field? | Yes: unavailable while the count is above 0 | Flow 1, Validation; drawn since 2026-12-22 |
| D-2 | Which fields are required for an import? | "Feedback text" only | Flow 1, Validation |
| D-3 | Accepted files; a file over the plan's monthly limit | `[?]`, open for the build | Flow 1, Validation |
| D-4 | When does "nothing usable found" fire? | 0 items left after scrubbing | Flow 1, States |
| D-5 | How the person learns that 2.2 finished, when they left | `[?]`, open: the toast 8.4 has two events (2026-12-22) and this is not one of them | Flow 1 |
| D-6 | The threshold of "low signal" | n below 10, an MVP assumption read from the mock (badge on 6 and 4, none on 14); thresholds stay v2 (D2) | Flows 0 and 2 |
| D-7 | The formula of "signal rank" | `[?]`, a product decision, not a design one | Flow 0 |
| D-8 | 4.0 under the 30-day window | 4.0 inherits the window it was opened from and names it in its scope line; "first seen" stays a fact about the theme | Flow 2; drawn since 2026-12-22 |
| D-9 | What "Set priority" on the selection bar of 2.0 does, and where a priority is kept | The priority is kept in one place, the order of the themes in the brief (6.1); "Set priority" leaves the selection bar, so the bar carries one action, "Build brief" | Flow 0; the button left the colour 2.0 on 2026-12-22 (H13-6) |
| D-10 | What the fields keep after a sign-in error (1.1) | The email stays in its field, the password is cleared | 1.x, outside the five flows; drawn on the 1.1 error and the SSO error since 2026-12-22 (H13-7) |
| D-11 | When is a missing field on 3.2 a warning, and when an error? (the owner, 2026-12-22) | A warning when the column is optional: map it or turn its Import off. An error when no column is set as "Feedback text". "Import N items" is unavailable in both | Flow 1, Validation |

## Not decided

Three rows wait for the build: D-3, D-5 and D-7, each marked `[?]` above. Every other row with no source was answered by the
owner on 2026-12-15 (D-1 to D-10) and 2026-12-22 (D-11).

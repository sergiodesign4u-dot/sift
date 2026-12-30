# Sift: material for a case or a post

## 1. How to use this file

This is the base, not the finished case. A portfolio page, a Behance project or a post is written in its own
project, by that project's rules, and takes its facts from here.

- **Read in this order:** this file, then only the sources named in the row you need.
- **Copy a number only with its source.** A number that is not here is measured in the repository, not remembered.
- **Say what is an example.** The company Northwind, its people, its customers' quotes and its counts (2,904 items,
  42 items in a theme) are invented for the screens. The research quotes are real and public.
- **Never write** that Sift has users, revenue or tested results. It has none. See section 8.

A request that works from another folder: "Read `../Sift/case/docs/case.md` and prepare [the portfolio case, the post
about the handoff]. Follow the rules of this project for the form, take facts only from there and its sources."

## 2. In short

| What | Fact | Source |
|---|---|---|
| Product | B2B SaaS: turns scattered customer feedback into ranked themes and a brief a product manager can defend | [README](../../README.md) |
| For whom | The Overloaded PM, segment A | [personas](../../research/docs/personas.md) |
| Kind of work | A design project by one designer with AI agents, from research to a coded design system and handoff. No backend, no client | [README](../../README.md) |
| Time | 12 June to 31 December 2026, commits on 31 different days | `git log` |
| State | `v2.5`: 22 screens on 51 pages, light and dark, from 360px | [README](../../README.md), tag `v2.5` |
| System | 58 components, 120 primitive tokens, 44 colour roles | [the showcase](../../design/kit/overview.html), `scripts/kit/sync.py` |

**One sentence:** everyone collects feedback; Sift helps you defend the decision made from it.

## 3. The story in six turns

1. **The problem moved.** The research started at "feedback is scattered" and ended at the meeting. The journey today
   falls to its lowest point, minus five, when the PM is challenged and the evidence loses to the loudest person.
   Source: [cjm-as-is](../../research/docs/cjm-as-is.md), "Emotional Curve".
2. **The first belief was wrong.** "PMs will trust an AI synthesis" was refuted by the desk research. What survived is conditional: they
   may trust one they can open and check. Source: [research](../../research/docs/research.md), [live-research](../../research/docs/live-research.md) F1 and F4.
3. **So proof became the product.** Every theme shows how many items stand behind it, every claim opens its quotes, and
   thin evidence is called thin. Source: D1 to D3 in [decisions](../../docs/decisions.md).
4. **The first colour version was finished and dull.** All 22 screens were in colour at `v1.1`, and the designer still saw "recoloured wireframes". New
   values on the old composition were tried on all 46 pages and read the same. Source: [decisions](../../docs/decisions.md), "The redesign: Threads 2".
5. **The idea became the picture.** One line is one piece of feedback. Forty-two lines make a thick bundle and four a thin one, so the
   strength of a theme is seen before the number is read. The lines run from the source to the theme to the brief. Same source.
6. **The proof came back to its place.** An audit after the redesign found counts that disagreed, main actions below the first screen, and a design system
   that still described the old look. In `v2.3` the shared brief holds each quote beside the claim it supports. Source: [the audit](../../design/concept/audit.html),
   [the audit of the system](../../design/concept/audit-system.html), decisions "The proof beside the claim".

## 4. Three angles

**A is chosen for the case** (23 December 2026). B and C stay free for posts.

| Angle | The first thought | Best for | What it leaves out |
|---|---|---|---|
| **A. The proof is the interface** (chosen) | A summary is a claim. The design work was to make it possible to open | The portfolio case and Behance: it joins the research, the picture of lines and the brief | Most of the process |
| B. Finished, then drawn again | 46 pages were done, and they were dull. Better colours did not help, a new idea did | A post or an article about taste and the cost of a restart | Why the product exists |
| C. A stranger builds the next screen | Three clean AI readers tried to add a feature from the documents alone: 17, 18 and 14 gaps | A post for design engineers about handoff | The product itself |

## 5. Decisions worth telling

| Decision | Rejected | What it cost | Source |
|---|---|---|---|
| Show the count and a "low signal" mark, not a confidence score | One score: it hides what a sceptic checks | A busier row | D2 in [decisions](../../docs/decisions.md) |
| One line is one item up to 60, then one shared step for the whole screen | A step per bundle: two bundles could not be compared | A note under the drawing | decisions, "The redesign" |
| A theme keeps its colour whatever its rank | Colour by rank: it would change under the reader | Six colours that must always stand beside a name | decisions, "The redesign" |
| Three navigation entries | Five | Settings are one step further | [navigation](../../ia/docs/pages/navigation.md) |
| The password reset goes step by step, the new password only from the link | All fields on one page: it looked as if anyone could set one | Three pages for one task | decisions, "The reset goes step by step" |
| Each quote beside its claim in the shared brief; a quote with no source is gone | A list of citations at the end, which said everything twice | One good quote lost | decisions, "The proof beside the claim" |
| The logo is a grey ball with four coloured threads coming out | A ball all in colour: no before and after | A simpler form for small sizes | decisions, "The logo" |

## 6. Numbers

| Number | What it is | Source |
|---|---|---|
| 25 quotes, 12 public pages | Real quotes from product people (product managers, and people beside them) under the journey today. One more line comes from a PM blog | [cjm-as-is](../../research/docs/cjm-as-is.md), "Coverage and honesty summary" |
| 8 claims tested, 6 confirmed, 2 unresolved | The live check of the research. "Confirmed" means by public sources, not by product managers who used Sift | [live-research](../../research/docs/live-research.md), "Stat Line" |
| minus 5 to plus 4 | The last phase of the journey, today and as designed. The second figure is a target, not a result | [cjm-to-be](../../research/docs/cjm-to-be.md) |
| 46, 49, 51 pages | `v2.0`, `v2.1`, `v2.2` and later | git tags |
| 17, 18, 14 gaps | What three clean readers could not find in the handoff. The second run failed its own gate | [onboarding-gaps](../../handoff/docs/onboarding-gaps.md), sections 4 to 6 |
| 102 findings in three audits | The whole project, 29 to 31 December 2026. 35 (33 repaired), 34 (31 repaired), 33 (32 repaired, one is an open question about the Free plan) | [first](../../design/concept/audit-project.html), [second](../../design/concept/audit-project-2.html), [third](../../design/concept/audit-project-3.html) |
| 796 presses on 51 pages, none to a grey page | Every link pressed on a desktop and a phone after the repairs. 792 opened the right address, 4 were covered by a message until it is closed | [the audit of the project](../../design/concept/audit-project.html) |
| 3,304 to 2,525 px | Height of the shared brief at 1440, before and after the citations moved | Measured on 23 December 2026 |

Prices, limits and conversion figures in the project are hypotheses. Use them only with that word.

## 7. Material by stage

One row is enough for one post: the thought, where the facts are, what to show.

| Stage | A thought to build on | Facts | Show |
|---|---|---|---|
| Research | The tools solve collecting, nobody solves defending | [research](../../research/docs/research.md) | [page](../../research/research.html) |
| Personas and jobs | Three people, and only one is the first release | [personas](../../research/docs/personas.md), [jtbd](../../research/docs/jtbd.md) | [page](../../research/jtbd.html) |
| Journey | The floor is the meeting, not the tagging | [cjm-as-is](../../research/docs/cjm-as-is.md) | [page](../../research/cjm-as-is.html) |
| Architecture | The list of themes is the home, the quote is two taps away | [sitemap](../../ia/docs/sitemap.md) | [page](../../ia/sitemap.html) |
| Wireframes | Every state is a page of its own | [conventions](../../wireframes/docs/conventions.md) | [page](../../wireframes/overview.html) |
| Voice | "Earn the claim, do not assert it" | [voice](../../voice/docs/voice.md) | [page](../../voice/voice.html) |
| Concept | Directions drawn on two screens before the rest | [decisions](../../docs/decisions.md) | [page](../../design/concept/directions.html) |
| Tokens and components | Two levels of tokens, and a component reads colour only by its role | [architecture](../../design/kit/docs/architecture.md) | [page](../../design/kit/overview.html) |
| Responsive | One width point for the page; everything else answers to its own place | [responsive](../../design/kit/docs/responsive.md) | [page](../../design/kit/responsive.html) |
| Animation | A movement needs a job: connection, status or response | [motion](../../design/kit/docs/motion.md) | [Theme](../../design/theme.html), reload it |
| Rollout | What a screen lacks enters the system first | [rollout](../../design/kit/docs/rollout.md) | [all screens](../../design/overview.html) |
| Handoff | The examiner is a reader who was never in the room | [onboarding-gaps](../../handoff/docs/onboarding-gaps.md) | [page](../../handoff/handoff.html) |
| Redesign | New colours on the old composition changed nothing | [decisions](../../docs/decisions.md), "The redesign: Threads 2" | [before and after](../../design/concept/redesign.html) |
| Audit | The code of the system was right, its description was not | [decisions](../../docs/decisions.md), "The showcase says what the system is" | [page](../../design/concept/audit-system.html) |
| Links | Four of six themes opened the wrong page, and no check had pressed them | [decisions](../../docs/decisions.md), "The audit of the whole project" | [page](../../design/concept/audit-project.html) |

**Moments for video,** each on the live site: the landing page gathers its lines; a tick in Synthesis sends lines into the brief; the theme page
draws itself; the ball unwinds while a CSV is sorted (`connect-csv-ready.html`, "Import 840 items"); the reader's own feedback on the board of the landing page.

## 8. What must stay honest

- **No users have seen it.** No interviews with product managers, no usability test, no analytics. The main bet, that proof buys trust, is open.
- **No working product.** The screens are static pages. Files, Intercom, email and deletion are shown, not done.
- **The filters are drawn.** The dialog opens, but a value pressed in it changes nothing.
- **The board on the landing page sorts by words,** not by AI, and says so.
- **Not checked:** a real iPhone (only its simulator, on `v2.2`), threads pulled by a finger, a screen reader.
- **Most of the example feedback is in no theme.** Of 2,904 items at least 2,767 are in none of the 12 themes. The numbers are invented and were left as they are. If asked: a theme is made only of items that name the same problem, and Sift says how many it left out ("2,791 in smaller themes or alone") rather than force them in. What a real share would be is not known.
- **AI agents wrote code, documents and checks** by the designer's decisions. A case that leaves this out is not true.

## 9. What changed since the summer

Any older text about Sift says these things. They are no longer so.

| Then | Now |
|---|---|
| "8 of 12 stages", "visual layer in progress" | All stages are done, plus a full redesign |
| A grey prototype of 17 screens and 38 pages is what can be shown | 22 screens on 51 pages in colour; the grey one is history |
| Dark by default, one cyan accent, a mono typeface (`v1.1` and the first concept) | Light by default, six thread colours, Funnel Display and Funnel Sans |
| Starter for 1 to 3 seats | Starter for up to 4 seats (hypothesis) |
| Counts written as `n=42` | "42 items" |

## 10. Pictures

In `case/shots/`: 2,000 px wide, without the prototype panel; the phone is 1,170 px. Films and other sizes are recorded in the project that needs them, from the live pages.

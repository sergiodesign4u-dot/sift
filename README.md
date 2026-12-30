# Sift

Customers tell you what is wrong with your product all the time: in support tickets, on sales calls, in reviews and interviews. Then someone asks why a feature is on the roadmap, and you have ten seconds to find the proof.

Sift is a design for a tool that helps with that moment. It groups scattered feedback into ranked themes, shows how many pieces of feedback stand behind each one, and keeps every claim linked to the quote it came from. If only four of them ask for something, Sift says so.

**[Open the clickable product](https://sergiodesign4u-dot.github.io/sift/design/index.html)** · [Design system](https://sergiodesign4u-dot.github.io/sift/design/kit/overview.html) · [How it was made, stage by stage](https://sergiodesign4u-dot.github.io/sift/)

![The Synthesis screen: lines run from Intercom and CSV to four ranked themes, and from the chosen theme to the brief](docs/product.png)

Each line on this screen is one piece of feedback. Forty-two lines make a thick bundle and four make a thin one, so you see how strong a theme is before you read the number.

## What this is, and what it is not

Sift is a product design project by Serhii Shevchenko, taken from research to a design system and a handoff for developers. You can click through all 22 screens, with their empty, loading and error states, on a phone or a desktop, in a light or a dark theme.

There is no working app behind it. The screens are static pages, and the companies, quotes and numbers on them are examples. The research rests on public sources, such as competitor sites, reviews and Reddit threads. Interviews with product managers have not happened yet.

## Take a two-minute tour

1. [Synthesis](https://sergiodesign4u-dot.github.io/sift/design/synthesis.html): the ranked list of what customers need.
2. [A theme](https://sergiodesign4u-dot.github.io/sift/design/theme.html): the quotes behind one line of that list.
3. [Building a brief](https://sergiodesign4u-dot.github.io/sift/design/build-brief.html): you pick the themes and put them in order.
4. [The shared brief](https://sergiodesign4u-dot.github.io/sift/design/shared-brief.html): what your team opens from the link, with no login.

The panel on the left of each screen belongs to the prototype. Use it to jump between screens and states.

## Run it on your computer

You have nothing to build or install. Clone the repository and start any static server in its root:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

The checks need Node and Playwright (`npm install -g playwright && npx playwright install chromium`): run them all with `bash scripts/check.sh`.

## Find your way around

| Folder | What you will find |
|---|---|
| [`research/`](research/) | Who the product is for and why. Start with [`research.md`](research/docs/research.md) |
| [`ia/`](ia/) | The map of screens and user flows |
| [`wireframes/`](wireframes/) | The early grey drafts, kept as history |
| [`voice/`](voice/) | How Sift talks, and [every line of interface text](voice/docs/microcopy.md) |
| [`design/`](design/) | The product screens. The code of the design system is in [`system/`](design/system/), its showcase in [`kit/`](design/kit/) |
| [`handoff/`](handoff/) | Everything a developer needs |
| [`case/`](case/) | Facts, story and pictures for a case study or a post |
| [`docs/decisions.md`](docs/decisions.md) | What was decided, why, and what was turned down |
| [`scripts/`](scripts/) | The checks that keep the screens and the documents in step |

## If you are going to build it

Start with the **[handoff page](https://sergiodesign4u-dot.github.io/sift/handoff/handoff.html)**. It has the details in one place:

- [Behaviour](handoff/docs/behaviour.md): what happens at each step, including the errors and edge cases.
- [Map](handoff/docs/map.md): which components and texts stand on which screen.
- [Accessibility](handoff/docs/a11y.md): what is covered, how to check it, what is left to do.
- [Adding a feature](handoff/docs/one-shot.md): a ready prompt for an AI agent.

A few rules for working in this repository are in [`CLAUDE.md`](CLAUDE.md) and [`AGENTS.md`](AGENTS.md), and the visual language is described in [`DESIGN.md`](DESIGN.md).

## Project status

| Stage | Status | Result |
|---|---|---|
| Foundation Research | Done | Competitors, strategy and the main product decisions |
| User Research | Done | Three personas and their jobs |
| Customer journey | Done | The journey today, and the one Sift aims for |
| Information Architecture | Done | The screen map, the flows and a page of requirements for each screen |
| Wireframes | Done | Grey drafts of the product |
| Voice | Done | Writing principles and the interface texts |
| Concept | Done | The visual direction |
| UI + Visual | Done | The first screens in colour |
| Tokens + Components | Done | Design tokens and the component library |
| Design System | Done | Patterns, usage rules and a guide |
| Responsive | Done | Layouts from 360px up |
| Animation | Done | Motion rules, with a reduced-motion version |
| Rollout | Done | The rest of the product in colour |
| Handoff | Done | The developer package, released as `v1.0` |
| Visual redesign | Done | A new look for every screen, released as `v2.0`, with motion and a logo in `v2.1`, an audit with its fixes in `v2.2`, the design system brought in line in `v2.3`, and three audits of the whole project in `v2.4` and `v2.5` |

The latest release is `v2.5`: 22 screens on 51 pages. Small open items are in the [backlog](design/kit/docs/backlog.md), and the full report of each stage is in [`docs/decisions.md`](docs/decisions.md).

- **`v2.5`** repairs what two more audits found: a live link can be switched off at any time, the brief carries the themes you ticked, a thin theme is called thin before and after sharing, the landing page hides phone numbers better, and the main action of three more screens stands on the first screen of a phone.
- **`v2.4`** is an [audit of the whole project](https://sergiodesign4u-dot.github.io/sift/design/concept/audit-project.html): 35 findings, 33 repaired, one kept as it is by decision, one left for the build. No link of the product opens a grey draft, and every theme, quote and source opens its own page. The shared brief counts the last 30 days, and text at 200% can be read on a phone. Synthesis also draws how many items stand behind its themes, its filters open in one dialog, and the [case material](case/docs/case.md) is ready.
- **`v2.3`** brings the pages of the design system in line with the product (58 components, their places and token tables are written by `scripts/kit/sync.py`), puts every quote of the shared brief beside its claim with its source, and lines up the theme cards on a phone.
- **`v2.2`** is an audit of all pages and its fixes: the main action stands on the first screen of the empty states, choosing a CSV file and connecting Intercom have their own steps, the numbers agree from screen to screen, messages and facts take less room, and deleting or disconnecting asks first.
- **`v2.1`** adds a logo, threads that can be pulled, a landing page that moves and has a board to try with your own feedback, lines that run from a chosen theme into the brief, a theme page that draws itself, a loading screen where a ball of yarn unwinds, and a password reset that goes step by step.
- **`v2.0`** gave every screen a new look. The look before it is kept under the tag `v1.1`.

Still open, as of 31 December 2026:

- The portfolio case is next. It is written in the portfolio project from `case/docs/case.md`; its angle is chosen: the proof is the interface. A post about the redesign can follow.
- The filters are drawn, not working: a press on a value in the dialog changes nothing, as with the other filters of the prototype.
- The [backlog](design/kit/docs/backlog.md) has 33 open rows and 7 half closed (31 December).
- No product manager has tested Sift, so the main bet, that proof buys trust, is open.
- The prices on the landing page are a guess until someone tests them with customers.
- "Contact sales" leads to sign-up, because there is no contact page yet.
- Nobody has tried the screens with a screen reader or by hand on a real iPhone. The iPhone simulator was used on `v2.2`. On 30 December all 51 pages were opened in the engine of Safari, and the 21 changed ones again after the repairs, with no error; whole flows were not walked there.
- Whole flows were not walked by keyboard alone. The accessibility script (`scripts/handoff/a11y.js`) passed on all 51 pages on 31 December.
- The extra quotes for the second, third, fourth and sixth theme (`design/_sample.js`) are written examples. Read them over before the case is shown.
- A brief opens with the themes you ticked, but its title is the example's and a theme removed or moved there is not carried on. A new name in Profile is not saved. Both wait for a real build.
- A [second audit](https://sergiodesign4u-dot.github.io/sift/design/concept/audit-project-2.html) on 30 December found 34 things: 31 are repaired, one is kept as it is by decision, two went to the backlog.
- A [third audit](https://sergiodesign4u-dot.github.io/sift/design/concept/audit-project-3.html) on 31 December found 33 things: 32 are repaired, one is an open question. On the Free plan nobody can see a quote, and a quote is the moment Sift is meant to prove itself.

How the redesign went, from three directions to the release, is on its [plan page](https://sergiodesign4u-dot.github.io/sift/design/concept/redesign-plan.html).

## Licence

© 2026 Serhii Shevchenko. All rights reserved. You are welcome to read this repository, run it on your computer and quote it with a link. Using it in a product, publishing it or showing it as your own work needs my written permission: see [`LICENSE`](LICENSE).

The typefaces, GSAP and the research screenshots belong to their owners: see [`THIRD-PARTY-NOTICES.txt`](THIRD-PARTY-NOTICES.txt).

# IA Node 0.0 - Home (marketing landing) - Sift

*Page. Group: pages. The exemplar page for the Detail Layer (Step 4): it sets the bar every other page follows. Source of truth for ia/home.html. Follows ia/docs/pages/_template.md.*
*No em dash. Analysis is English; the A-E ready copy is product copy (English, US / EU market) and wireframes carry it verbatim.*

## Page

- **Page:** Home (marketing landing) · **Type:** page · **Node:** 0.0
- **Purpose:** turn a first-time visitor into a trial. LATER: return a logged-in PM to the main job in one clear step.
- **Serves:** Acquisition (AARRR); the guest visitor, and the returning PM.
- **URL / slug:** `/` · **Breadcrumbs:** none (root). **Index:** indexed.

## Content blocks (priority, mobile-first)

Block order is reasoned from the 360px view first, then promoted to desktop. Since Stage 12 Step 6
(2026-12-15) this list is the composition the page carries: the grey and the colour 0.0 were rebuilt
on the block bank (`ia/docs/blocks.md` Type 1) in August 2026, and three of their blocks had no line
here, an IA defect fixed upstream. The number in brackets is the block bank row.

1. **Hero (first screen)** (row 1). H1 value proposition, one-line subhead, primary CTA Start free, secondary See the app (to 2.0), and a note under them ("Free plan, no card required. Start with a CSV export or connect Intercom."). LATER: it carries the state-dependent personal strip (below). Beside or under the text stands the drawing: loose lines, one for each feedback item, gather into six named themes, each a link to its own theme. The header carries Product, Pricing, Log in and Start free. The eyebrow of v1.1 is gone (redesign, 2026-12-22).
   **1a. The live product** (new, 2026-12-22). H2, one sentence, and the 2.0 screen itself in a frame, on example data: ticking a theme sends its lines into the brief. It shows the claim of block 1 before the page explains it.
   **1b. The reader's own feedback** (new, 2026-12-22; made again the same day). H2, two sentences and one board: a field for one piece of feedback, three examples to add with one press, the notes on the left, the six themes on the right and a thread from each note to its theme. It turns a claim into something tried in ten seconds, and the answer comes with every line, not after a form. It sorts by words, in the page, and says so; nothing is sent. An item no theme fits goes to "No theme yet" and is not forced into one. A note can be removed. At most 9 notes, the oldest leaves. Emails and phone numbers are scrubbed. Without the script the block is not shown.
2. **The problem** (row 2). H2, a paragraph in the persona's own scene (cjm-as-is Phase 6), and three columns: Scattered, Unciteable, Undated.
3. **How it works, 3 steps** (row 3). Connect a source, see ranked themes with confidence, trace every claim to evidence. Mirrors the main flow (Flow 0). Each step shows its object: one item, one theme with its count by source, one brief.
4. **A real shared brief, linked live** (row 5). The public 6.4 page as the example, with Open an example brief and See the app; the referral artifact shown, not described.
5. **Trust commitments** (row 6). Transparency, Traceability, PII scrubbed by default. The Traceability card carries the differentiator (theme, to evidence items and their count, to the verbatim quote), so it has no block of its own.
6. **Pricing** (row 7). Free, Starter, Growth, Enterprise: for each plan who it is for, the price, one button under the price, and what it adds to the plan before. The honest note that names, limits and prices are hypotheses stays. Under the plans a calculator: feedback items a month and people who need a seat give the plan that fits and its price; that plan is marked "Fits 5 people", never "most popular". Contact sales goes to 1.0 until a contact page exists.
7. **FAQ** (row 8). Four objections: how a theme is judged strong, personal details, a wrong theme, who sees a shared brief. The questions open and close.
8. **More about how Sift handles your data** (row 9). Internal links to the indexed pages that exist: 9.0, 9.2, 9.1, and the example brief 6.4.
9. **Footer** (marketing context, node 0.2), the full site footer; the final CTA (row 10) is its Start free link, not a block of its own.

## Components (from the library, referenced not re-specified)

- **Navigation** (0.1), the guest variant. LATER: the logged-in one.
- **Footer** (0.2), marketing context.
- The product is shown, not drawn again: block 1a frames the 2.0 screen, so the theme card and the confidence indicator (canonical, owned by 2.0) are the real ones.

## States

- **Guest** (default): primary CTA is Start free, secondary is See the app; Log in stands in the header.
- **Logged-in**, LATER, not built (the owner, 2026-12-29): the personal strip greets the PM and swaps the hero CTA to Go to Synthesis (to 2.0); the visitor does not re-read the pitch.
- No empty / loading / error states here (static marketing page). A slow-network state degrades to plain text and the same CTAs.

## Filters / facets

None (not a listing page).

## Primary CTA

- Guest: **Start free** (to 1.0 Sign up).
- Logged-in (LATER): **Go to Synthesis** (to 2.0).

## Adaptive

- **Mobile (360px):** single column; the hero CTAs above the fold; the problem cards, the 3 steps, the trust cards, the four tiers, the FAQ and the data links each stack.
- **Desktop:** the hero text stands on the left with the drawing behind and to its right from 68rem of its own width, and above the drawing under that; the steps and the problem columns 3 up, the four plans in one row. Width answers live in the system (`responsive.md` Part B, row 0.0 Home).

## SEO block (A-E)

### A. Meta tags (ready copy)

- **title** (50 chars): `Sift - Turn customer feedback into clear decisions`
- **description** (147 chars): `Sift turns scattered customer feedback into ranked, evidence-backed themes. Every roadmap call traces to the real user quote behind it. Start free.`
- **canonical:** `https://sift.app/`
- **hreflang:** en (default), en-GB. [Domain is a placeholder [?] until chosen.]
- **robots:** `index, follow`
- **Open Graph / Twitter:** og:title and twitter:title as the H1; og:description as the meta description; og:image a branded card (produced at the concept stage); og:type website.

### B. Heading structure (one H1, then H2 in block order)

Synced back from the page at Stage 12 Step 6 (2026-12-15, `design/kit/docs/rollout.md` Q-44): the
page was rebuilt on the block bank (`ia/docs/blocks.md` Type 1) in August 2026 and is the newer
edition. Block numbers below are the block bank rows the page traces to.

- **H1:** Turn scattered customer feedback into decisions you can defend.
- **H2:** Follow a thread to the decision (block 1a, the live product)
- **H2:** Try it on your own feedback (block 1b)
- **H2:** The evidence is there. It just never makes it into the room. (row 2, problem)
- **H2:** How Sift works (row 3)
- **H2:** Read a real one before you sign up (row 5, the live example brief)
- **H2:** Built to be trusted, not taken on faith (row 6, trust; carries the differentiator as its Traceability card)
- **H2:** Start with one thread. Add your team later. (row 7, pricing)
- **H2:** Questions people ask before they trust this (row 8, FAQ)
- **H2:** More about how Sift handles your data (row 9, internal linking)
- No H2 for the final CTA: it stands in the footer band (row 10). The earlier H2s "Every theme traces
  to the quote behind it" and "Start with your own feedback" have no block of their own on the page.

### C. Ready SEO text (real copy, not a placeholder)

- **Hero subhead:** Sift reads your support tickets, sales calls, reviews, and interviews, and gives you a ranked, evidence-backed picture of what customers need most, with every claim traceable to the quote behind it.
- **Live product:** This is the product on example data. Tick a theme and its evidence runs into the brief.
- **Your own feedback:** Write what a customer told you and see where it goes. This demo sorts by words, here in your browser, and sends nothing. Sift itself groups feedback by meaning.
- **Problem:** Feedback sits in four tools. You read for two days, build the deck, and someone says "but my biggest account told me the opposite" and the room turns. You know they are one account. You cannot show it in the next ten seconds.
- **How it works:** Three steps from scattered signal to a call you can stand behind. It mirrors the path you take inside the app. (The three step bodies are interface strings, `voice/docs/microcopy.md` section 0.)
- **Differentiator** (the trust block's Traceability card): Theme, to evidence items and their count, to the verbatim quote. Every priority traces to the real user voice behind it, so you can defend the call under challenge.
- **Brief:** This is an evidence brief exactly as a stakeholder receives it: recommended priority, the count behind each theme, the customer quotes, and the citations. No login, nothing hidden.
- **Pricing:** Every line is a seat. Start free with a monthly feedback limit. Upgrade when you need full coverage and traceability. Plan names, limits, and prices are early hypotheses, not final. [Exact query volumes [?] until production.]

### D. Structured data

- `SoftwareApplication` (name Sift, applicationCategory BusinessApplication, offers with a free tier), plus `Organization` for the brand. `BreadcrumbList` not needed at the root.

### E. Optimization checklist

- Exactly one H1 (the hero).
- LCP is the hero heading and CTA, kept text-based for a fast first paint.
- All destinations are crawlable `<a>` (nav and footer are the two linking planes).
- canonical set; hreflang en / en-GB.
- Value copy is real text, never baked into an image.
- Core Web Vitals in mind: no layout shift from the hero, images lazy-loaded below the fold.

## Mockup notes (ia/home.html)

Black and white, wireframe level, desktop and mobile (360px). Shows the block order, the guest hero, the logged-in variant (LATER), and the traceability demo. The H1 and H2 labels in the wireframe are the ready copy above, so the wireframe stage renders them verbatim. Color, brand, and imagery arrive at the concept stage (06).

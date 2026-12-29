# IA Node 0.2 - Footer - Sift

*Global element. Group: global. The second plane of internal linking (after the header). Source of truth for ia/footer.html. Detail Layer, Step 3.*
*No em dash. Product UI labels are English. Mockups are wireframe level, black and white.*

## Purpose

*What is marked LATER was planned here and is not built (the owner, 2026-12-29).*

The footer carries trust and crawlable internal links. Like the navigation, it has two contexts by surface, not one footer everywhere:

- **Marketing footer** (full): on the public surface (0.0 Home, 9.x Legal). A brand line, two link columns and one legal line. LATER: the trust strip, two more columns and the SEO internal-link block. This is the second internal-linking plane and the place indexable pages benefit.
- **App footer** (minimal): inside the authed app (Synthesis, Sources, Briefs, Account). One line: "Sift workspace", where the feedback comes from and that PII is scrubbed, with links to Privacy (9.0) and Terms (9.1). LATER: Status. The pages for a failure, 8.1 and 8.2, carry the line with their own words and no links. The app is noindex, so it needs no SEO link block, and a dense footer would compete with the dense data work (Design Principle 2, calm under density).
- **Absent** on the public Shared brief (6.4): standalone, only a light copyright line, no site footer.

## Structure (marketing footer)

**Built** (0.0, 9.x): the brand with its line; Product: Start free (1.0), Log in (1.1); Legal: Privacy policy (9.0), Terms of
service (9.1), Security and GDPR (9.2), Cookie settings (8.3); the legal line with the sources, PII scrubbed by default, GDPR-ready
and EU data residency. The auth pages (1.x) carry the compact form: Sift, Privacy, Terms.

**The full plan,** with the parts that are LATER:

1. **Trust strip**, LATER (above the footer, recurring on every marketing page). Sift handles sensitive customer feedback with PII, so the recurring trust signal is about data safety, not shipping or returns: GDPR-ready, EU data residency, PII scrubbed by default, SOC 2 Type II (planned for year 1, certified in year 2: `research/docs/strategy.md`, section 7). Grounded in the compliance section of the brief, not invented.
2. **Link columns:**
   - **Product:** Start free, Log in. LATER: Synthesis (2.0), Sources (3.0), Briefs (6.0), Pricing (0.0 section).
   - **Resources**, LATER: Security and GDPR (9.2), Status [?] (external status page), Docs / Help [?] (support surface).
   - **Legal:** Privacy (9.0), Terms (9.1), Security and GDPR (9.2), Cookie settings (opens 8.3).
   - **Company** [?], LATER: About, Contact. Marketing-site surface, see the scope note below.
3. **SEO internal-link block**, LATER: the second crawlable-link plane. For a B2B tool this is modest (a small set of solution or use-case pages), not a marketplace long tail. Structure is fixed here; the exact link list is [?] pending keyword research, and it points at the marketing surface (see scope note). Links are real crawlable `<a>`, not script-driven.
4. **Bottom row:** the legal line. LATER: compliance badges (GDPR, SOC 2 planned) where honest, and social links.

## Scope note (honest boundary, not a silent gap)

Sift is mostly a private, authed tool. The indexed surface modeled in this IA is only the marketing Home (0.0) and the legal pages (9.x). A full marketing site (About, Careers, Blog, Docs, Help, Status, per-use-case landing pages) is a separate marketing-site concern and is deliberately OUT of this app-IA scope. The footer shows representative links to it, marked [?], so the wireframe is realistic, but only Home and Legal are modeled as nodes. This is a stated boundary so the Step 7 audit does not read it as an accidental unregistered direction. There is no marketplace-style city or category landing grid, because this product has none.

## Directions the footer promises, and their nodes

- Privacy -> 9.0 (exists). Terms -> 9.1 (exists). Security and GDPR -> 9.2 (exists). Cookie settings -> 8.3 (exists, opens the consent manager).
- Start free -> 1.0, Log in -> 1.1. LATER: product links -> existing app nodes (2.0, 3.0, 6.0), Pricing -> 0.0 marketing section.
- Status, Docs / Help, About, Contact, and the SEO block targets -> marketing surface, [?], out of scope per the note above. No new node is invented for them.

No new sitemap.md node is required by the footer: every modeled direction already exists, and the rest are an explicit out-of-scope boundary.

## State matrix

| Zone | Marketing, desktop | Marketing, mobile | App, desktop | App, mobile |
|---|---|---|---|---|
| Trust strip (LATER) | full (4 signals) | stacked | none (shown in-app elsewhere) | none |
| Link columns | Product and Legal. LATER: 4 columns | the same two, wrapped. LATER: accordions (collapsed, in DOM) | none | none |
| SEO link block (LATER) | full row | accordion (collapsed, in DOM) | none | none |
| Bottom row | the legal line. LATER: badges + social | the same, wraps | one line: workspace, Privacy, Terms. LATER: Status | the same, wraps |

Mobile note, LATER with the four columns: the link columns and the SEO block collapse into accordions. They are collapsed visually but present and crawlable in the DOM (never injected on expand), so the second internal-linking plane still works for crawlers on mobile.

## Anatomy

| Element | Behavior | Leads to |
|---|---|---|
| Trust strip item (LATER) | static, non-link (or to 9.2) | 9.2 Security and GDPR |
| Product: Start free / Log in | click | 1.0 / 1.1 |
| Product: Synthesis / Sources / Briefs (LATER) | click | 2.0 / 3.0 / 6.0 |
| Product: Pricing (LATER) | click | 0.0 (marketing section) |
| Legal: Privacy / Terms / Security | click | 9.0 / 9.1 / 9.2 |
| Legal: Cookie settings | click, opens the consent manager | 8.3 |
| App footer: Privacy / Terms | click | 9.0 / 9.1 |
| Resources: Status / Docs / Help (LATER) | click | marketing surface [?] |
| SEO block link (LATER) | click, crawlable | marketing surface [?] |
| Social / badges (LATER) | click | external |

## SEO and accessibility

- **No H1** (global component). Uses the `contentinfo` (footer) landmark.
- **Second internal-linking plane:** all footer links are crawlable `<a>`. LATER: on mobile the accordions keep the links in the DOM while collapsed.
- **Accordions** (LATER) are keyboard operable, with aria-expanded; targets at least 44px.
- **App footer** is minimal and inside a noindex surface, so it carries no schema and no SEO link block.
- **Cookie settings** reopens the consent manager (8.3) so a user can change consent at any time, an EU-law expectation.

## Mockup notes (ia/footer.html)

The mockups show the whole plan, the LATER parts included, each with its mark. Black and white, wireframe level. Desktop: the marketing footer (trust strip, four columns, SEO link row, bottom row) and the minimal app footer line. Mobile (360px): the marketing footer with the columns and SEO block as collapsed accordions, and the thin app footer. Color, brand, and real icons arrive at the concept stage (06).

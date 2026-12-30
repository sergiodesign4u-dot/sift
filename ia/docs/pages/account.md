# IA Node 7.0 - Account / settings (cluster) - Sift

*Page cluster. Group: pages. One shell with sections, not N pages: plan and limits, data and privacy, profile. Covers 7.0 to 7.3. No jtbd job (was ORPHAN P2), kept thin as a platform and compliance necessity. Source of truth for ia/account.html. Follows ia/docs/pages/_template.md. Detail Layer, Step 5.*
*No em dash. Analysis is English; product UI labels are English.*

## Page

- **Page:** Account / settings · **Type:** page shell with sections · **Nodes:** 7.0 (shell), 7.1, 7.2, 7.3 · **Index:** noindex (private app)
- **Purpose:** hold the plan and limits (conversion), the PII-scrub default and data controls (compliance), and the profile, at low prominence.
- **Serves:** no jtbd job; the business model (7.1) and compliance (7.2) live here. Kept thin under D1 (single-PM workspace).
- **URL / slug:** `/app/settings` with section anchors or sub-routes · **Breadcrumbs:** none (reached from the account corner).

## One shell, not N pages (reuse decision)

Account is a single shell with a section list that mirrors the account areas, not four separate pages. New sections slot into the same shell. This follows the template's private-multi-section-zone rule and keeps the surface calm and low-prominence.

## Nodes / sections

- **7.0 Shell:** who is logged in, with Log out, and three cards (Plan and limits, Data and privacy, Profile), each with its facts and one way in. The cards are the section list here; on 7.1 to 7.3 it is a rail beside the content, and on a phone one row above it with no "Account" link, because the tab at the bottom opens the same page (2026-12-31).
- **7.1 Plan and limits (billing):** current plan, the feedback-volume usage against the limit, and upgrade. **The free-to-paid conversion surface**: the PM hits the volume wall here, at a moment of real need (aarrr conversion hypothesis).
- **7.2 Data and privacy:** the PII-scrub default toggle (on by default), the data-residency note (the United States, the EU as an option), and export or delete of data (GDPR and CCPA). Delete asks once more in a dialog. Links to 9.2 Security and GDPR.
- **7.3 Profile / log out:** name, email, password, and log out (to 0.0), in a row of its own, away from Save changes.

## Content blocks (priority, mobile-first)

1. **App header** (Navigation 0.1); the account corner brought the PM here.
2. **Section list** (Plan and limits, Data and privacy, Profile).
3. **The active section content.**
4. **App footer** (0.2, minimal).

## Components

- **Navigation** (0.1), **Footer** (0.2, app minimal).
- No canonical component is owned here; this is a thin platform surface.

## States

- Free plan (shows the usage bar against 250 items a month and the upgrade path) versus paid (shows
  the plan, the seat meter and billing). Near-limit and over-limit are emphasis states on 7.1 (the
  conversion moment). **The canonical workspace is on a paid plan**, and that is not a detail: it has
  two sources, evidence drill-down and a public shared brief, and `strategy.md` makes all three paid.
  A prototype that demonstrates paid features on a free plan has to invent a limit to stay consistent,
  which is exactly what happened before this was resolved. The free plan is stated on 7.1 as the
  reference beside the current one, so the conversion surface still names what is being bought. Toggles on 7.2 have on and off. Nothing here is a dead-end.

## Primary CTA

- 7.1: Add seats (the conversion action), right under the plan it changes. 7.2: Save data settings, right under the one checkbox it saves (2026-12-29). 7.3: Save changes (the string `microcopy.md` owns; synced at Stage 12 Step 1, backlog B-30).

## Adaptive

- **Mobile (360px):** the section list becomes one row above the content, so the main action of 7.1 and 7.2 stands on the first screen; tapping a section opens its content full width; the usage bar stays legible.
- **Desktop:** the section list is a left rail beside the content.

## SEO and accessibility

- **noindex** (private app), `robots: noindex, follow`, no schema.
- The usage bar is not color-only (a number plus a label, "230 of 250 items this month"); toggles have labels and states; the destructive delete-data action has a confirm; targets at least 44px.
- Data export and delete are reachable by keyboard and clearly labeled (a compliance and trust expectation).

## Mockup notes (ia/account.html)

Black and white, wireframe level, desktop and mobile (360px). Shows the shell with the three sections: plan and limits with the seat meter at its limit (7.1), data and privacy with the PII-scrub toggle (7.2), and profile with log out (7.3). Color, brand, real data arrive at the concept stage (06).

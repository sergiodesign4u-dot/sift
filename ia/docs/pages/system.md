# IA Nodes 8.0 to 8.4 - System and global - Sift

*System pages and global components that belong to no cluster and are easy to forget: 404, 500, maintenance, cookie consent, and toasts. Covers 8.0 to 8.4. Source of truth for ia/system.html. Follows ia/docs/pages/_template.md. Detail Layer, Step 6.*
*No em dash. Analysis is English; product UI labels are English. Cookie rules grounded in EU law (gdpr.eu), not invented.*

## Nodes

- **8.0 404 not found** (page, group pages, HTTP 404 + noindex).
- **8.1 500 server error** (page, group pages).
- **8.2 Maintenance / 503** (page, group pages).
- **8.3 Cookie consent** (component / dialog, group global).
- **8.4 Toast / notification** (component, group global).

*Registered in _nav.js as one system node (8.0) whose file documents all five; 8.3 and 8.4 are global components living in this file.*

**A state is drawn, and the drawing counts nothing** (redesign, 2026-12-22): lines into the outlined places of what will come (2.1, 3.2 step 1, 3.3, 3.4, 6.5), lines being gathered while work goes on (2.2, 8.2), a cut bundle when something failed (2.3, 3.3, the error of 4.0, 8.0, 8.1). It is hidden from a screen reader, because the title says it.

## 8.0 - 404 not found

- **Full page,** not a bare message: it carries the header and footer, a short explanation, a search or quick links (Synthesis, Sources, Briefs, Home), and it is **never a dead-end** (never a soft-404 that returns 200).
- **HTTP status 404** and **noindex**. A wrong URL must return a real 404 so crawlers do not index it.
- Serves recovery: get the person back to a real destination in one click.

## 8.1 - 500 server error

- A **minimal, backend-independent template** (it must render even if the app is down): a short apology, a retry, and a contact or status link.
- Not indexed by design (transient). No schema.

## 8.2 - Maintenance / 503

- A minimal planned-downtime template, **HTTP 503 with a Retry-After** header so crawlers come back rather than treating the site as gone.
- A short message and, where known, an expected-back time.

## 8.3 - Cookie consent (grounded in EU law)

Sift serves the EU, so the banner follows GDPR and ePrivacy. Grounded in gdpr.eu:

- **Prior consent:** no non-essential cookies are set before the person consents. Only strictly necessary cookies run without consent, and their purpose is explained.
- **Refuse as easily as accept:** Accept all and Reject all are equally prominent, side by side. The design must not favor acceptance (no hidden or greyed reject), so no button of 8.3 is filled, in either state (usage rule R1).
- **Analytics is opt-in, off by default:** its control starts off; the person turns it on, it is never pre-checked.
- **Two categories:** Strictly necessary (always on, no toggle) and Analytics (off), each with a plain-language purpose. There is no Marketing category: 9.0 says "We do not use advertising cookies", and the banner may not ask consent for what Sift does not set (the owner, 2026-12-22). A new category starts with the text of 9.0.
- **Policy link:** a link to the Cookies section of the privacy policy (9.0, `#cookies`). There is no separate cookie policy page; the link reads "Privacy policy".
- **Consent is stored** and re-openable later from the footer (0.2, Cookie settings) so the person can change it any time.
- It is a **global component** (a banner, not a page), shown on first visit to the public surface; the private app inherits the same consent.

### States (8.3)

Taken from the captions of the mockup in `ia/system.html`.

- **Banner (first visit),** the base state: the explanation, Accept all and Reject all with equal prominence, Choose cookies, the policy link. Title: "Cookies on Sift".
- **Manage (opt-in off by default):** the two categories with their purposes, Strictly necessary always on, Analytics off; Reject all and Save choices. Title: "Cookie settings". The strings of both states live in `voice/docs/microcopy.md` section 8.
- **Reopened with a stored choice** (from the footer, Cookie settings): the manage state showing what the person chose. It needs the stored data, so the prototype has no page for it; the build makes it (`handoff/docs/behaviour.md`, "How to read this file").

## 8.4 - Toast / notification

- A transient message that says an action has taken effect, with **aria-live** (`role="status"`, polite) so it is announced to assistive tech.
- **Success only** (the owner, 2026-12-22). An error stays on the screen where it happened, as a notice or a state: a message that leaves cannot be the place to recover from. There is no information toast.
- **Two events:** a source is connected (Intercom authorized on 3.3, shown over 2.2), and the share link is copied (6.3). The lines live in `voice/docs/microcopy.md` section 8.
- **6 seconds, then it leaves.** The count stops while the pointer or the focus is on it. A close button takes it away at once.
- **One at a time:** a new toast replaces the one on screen.
- **It never takes focus.** When it is closed from the keyboard, focus goes back to where it was.
- No SEO impact; not a page. Never carries the only copy of critical information.
- A **global component** available across the app (the signed-in app only).

### States (8.4)

- **Source connected,** the base state, over 2.2.
- **Link copied,** over 6.3.
- Leaving after 6 seconds needs a script, so the prototype has no page for it; the build makes it.

## Adaptive

- **Mobile (360px):** 404 / 500 / 503 are single-column with a large tap target back to safety; the cookie banner is a bottom sheet with the two equal actions stacked or side by side; toasts appear bottom, above the tab bar.
- **Desktop:** the error pages center their content; the cookie banner is a bottom bar; toasts appear bottom-right.

## SEO and accessibility

- 8.0 returns **HTTP 404 + noindex**; 8.2 returns **HTTP 503 + Retry-After**; 8.1 is transient and not indexed. None is a soft-404.
- The cookie banner is keyboard operable, the two actions have equal prominence, toggles are labeled; the toast uses aria-live.
- Every recovery link and action is at least 44px.

## Mockup notes (ia/system.html)

Black and white, wireframe level, desktop and mobile (360px). Shows the 404 full page, the 500 and 503 minimal templates, the cookie banner with equal Accept and Reject plus the off-by-default Analytics toggle, and a toast. Color, brand, real icons arrive at the concept stage (06).

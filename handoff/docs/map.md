# Map - Sift handoff

*Stage 13, Step 3. What every colour page is assembled from: screen, zone, component, tokens, microcopy key; and the
reverse, token to pages. **Generated** by `node scripts/handoff/map.js` from the code: do not edit it by hand, change the
code and run the script again. Its visible place: `handoff/handoff.html`, sections "Map" and "What moves if a token
changes" (Step 5).*

*Internal document, English. No em dash anywhere in this file.*

## How to read this file

- **The chain is taken, not recalled.** Screen to component: the classes of the system worn inside `.app` of each page,
  read rendered. Component to tokens: the `var(--*)` of its css file, comments stripped. Zone to key: each visible text
  run of the page found in `voice/docs/microcopy.md`; the row it belongs to is the zone, and the innermost element around
  it that wears a class of the system is its component.
- **A key** is written `mc §<section> <screen> · <zone>`: the row of `voice/docs/microcopy.md` whose first two cells are
  that screen and that zone (section A has no screen column: `mc §A · <zone>`). `mc UGC list` is the list of user
  content and synthesis output that is never rewritten. A run of 0.0 owned by its IA node is keyed `ia/docs/pages/home.md`.
- **Tokens are one hop away, not repeated on each row:** a component reads the same tokens on every page, so section 3
  holds them once per component and section 5 inverts them to pages.
- **Writing a line for a screen that is not here yet:** how to write it is `voice/docs/voice.md` (the principles and the
  forbidden list); where it is kept is `voice/docs/microcopy.md` (a row in the screen's section; a shared line lives once).
- **A composed line** (fixed words and data in one run, such as a row meta): the fixed words are the row's and voice governs
  them; the data inside (a count, a name, a date, a title) is user content or synthesis output, `[UGC]`, never rewritten
  (the Legend of `microcopy.md`: voice governs the interface around user content, not the content inside it). A run that
  is only data (a count, a rank) has no row of its own and is counted in section 6, not listed as a zone.
- **Not tokens:** `--frame-inset` are custom properties a component declares and reads itself
  (`--frame-inset` is the page frame, declared by `screen-shell` on `.app`).

## 1. Roll call

Screens in `design/_nav.js`: **22 = in the map 22 (46 pages with their states) + deliberately not 0**.

| Screen | Why it is not in the map |
|---|---|

## 2. Global rows

The text of the shell lives in sections A and B of `microcopy.md`, which have no column of screens by construction: it
stands on every page that carries the shell. One row each, not one per page.

| Zone | Component | Pages | Keys |
|---|---|---|---|
| global | `app-header` | all 46 | `mc §A · App header`; `mc §A · App header nav` |
| global | `bottom-tabs` | 31: 404, account-data, account-plan, account-profile, account, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, evidence-redacted, evidence, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast | `mc §A · Bottom tabs` |
| global | `app-footer` | 33: 404, 500, account-data, account-plan, account-profile, account, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, evidence-redacted, evidence, maintenance, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast | `mc §3 Empty (3.4) · Footer`; `mc §A · App footer`; `mc §B 500 · Footer`; `mc §B Maintenance · Footer` |
| global | `site-footer` | 12: auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, cookie-consent-manage, cookie-consent, index, privacy, security, terms | `mc §B Auth (all, compact footer) · Footer`; `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer brand`; `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer column head`; `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer column links`; `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer legal row`; `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer links` |
| global | `public-bar` | 15: 500, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, cookie-consent-manage, cookie-consent, index, maintenance, privacy, security, shared-brief, terms | `mc §B 500 / Maintenance · Public bar`; `mc §B Auth (log in / sign up / reset and their states) · Public bar`; `mc §B Home · Public bar`; `mc §B Privacy (9.0) · Public bar`; `mc §B Security (9.2) · Public bar`; `mc §B Shared brief · Public bar`; `mc §B Terms (9.1) · Public bar` |
| global, outside the product | the stage panel (`ds-panel`), rendered by `design/_nav.js`, styled by `design/_panel.css` | all 46 | none: prototype chrome on `--pf-*`, never in the system and never in `microcopy.md` |

## 3. Component to tokens

Every file of `design/system/` a page wears, with the tokens it reads directly. Level: 1 atom, 2 molecule, 3 organism
(`design/kit/_nav.js`); "frame" is the page frame (`base.css`, `one-off.css`, `fonts.css`).

| Component | File | Level | Pages | Tokens read |
|---|---|---|--:|---|
| `account-row` | `design/system/components/account-row.css` | 2 | 3 | `--line-hairline` `--space-1` `--space-5` `--space-6` `--text-primary` `--text-secondary` `--type-sm` `--type-xs` `--weight-medium` |
| `account-shell` | `design/system/components/account-shell.css` | 3 | 4 | `--bg-action` `--bg-page` `--bg-surface` `--dur-fast` `--ease-standard` `--font-mono` `--line-hairline` `--radius-md` `--radius-sm` `--size-target` `--space-1` `--space-2` `--space-3` `--space-4` `--space-6` `--space-7` `--space-8` `--space-9` `--text-primary` `--text-secondary` `--tracking-caps` `--type-3xs` `--type-sm` `--type-xs` `--weight-medium` `--weight-strong` |
| `actionbar` | `design/system/components/actionbar.css` | 2 | 10 | `--space-4` `--space-8` `--text-secondary` `--type-xs` |
| `app-footer` | `design/system/components/app-footer.css` | 3 | 33 | `--bg-surface` `--font-mono` `--line-hairline` `--space-6` `--space-9` `--text-secondary` `--type-2xs` |
| `app-header` | `design/system/components/app-header.css` | 3 | 46 | `--bg-raised` `--bg-surface` `--dur-fast` `--ease-standard` `--layer-shell` `--line-hairline` `--radius-md` `--size-bar` `--size-target` `--space-3` `--space-5` `--space-6` `--space-8` `--text-accent` `--text-primary` `--text-secondary` `--type-sm` `--weight-strong` |
| `auth-card` | `design/system/components/auth-card.css` | 2 | 6 | `--bg-page` `--bg-surface` `--font-mono` `--leading-body` `--line-hairline` `--radius-lg` `--radius-md` `--space-1` `--space-10` `--space-3` `--space-4` `--space-6` `--space-7` `--space-8` `--text-primary` `--text-secondary` `--tracking-title` `--type-3xs` `--type-lg` `--type-xs` `--weight-medium` `--weight-strong` |
| `avatar` | `design/system/components/avatar.css` | 1 | 31 | `--bg-raised` `--line-control` `--line-hairline` `--radius-pill` |
| `bottom-tabs` | `design/system/components/bottom-tabs.css` | 3 | 31 | `--bg-surface` `--line-hairline` `--size-tabs` `--space-3` `--text-accent` `--text-secondary` `--type-3xs` |
| `breadcrumb` | `design/system/components/breadcrumb.css` | 2 | 14 | `--dur-fast` `--ease-standard` `--gutter-page` `--line-hairline` `--size-target` `--space-2` `--text-primary` `--text-secondary` |
| `brief-row` | `design/system/components/brief-row.css` | 2 | 1 | `--bg-hover` `--dur-fast` `--ease-standard` `--line-hairline` `--space-1` `--space-3` `--space-5` `--space-6` `--text-primary` `--text-secondary` `--type-base` `--weight-medium` |
| `button` | `design/system/components/button.css` | 1 | 40 | `--bg-action` `--bg-action-hover` `--bg-hover` `--dur-fast` `--ease-standard` `--line-control` `--line-hairline` `--line-hover` `--opacity-disabled` `--radius-md` `--size-target` `--space-3` `--space-7` `--space-9` `--text-on-action` `--text-primary` `--text-secondary` `--type-md` `--type-sm` `--type-xs` `--weight-medium` `--weight-regular` |
| `cardrow` | `design/system/components/cardrow.css` | 1 | 1 | `--bg-hover` `--dur-fast` `--ease-standard` `--line-hairline` `--space-1` `--space-3` `--text-primary` `--text-secondary` `--type-sm` `--type-xs` `--weight-medium` |
| `checkbox` | `design/system/components/checkbox.css` | 1 | 6 | `--bg-action` `--bg-raised` `--dur-fast` `--ease-standard` `--line-control` `--line-hover` `--opacity-disabled` `--radius-sm` `--size-check` `--text-on-action` |
| `chip` | `design/system/components/chip.css` | 1 | 3 | `--bg-raised` `--bg-surface` `--dur-fast` `--ease-standard` `--font-mono` `--line-control` `--line-hover` `--opacity-disabled` `--radius-md` `--size-target` `--space-2` `--space-5` `--text-primary` `--text-secondary` `--type-xs` |
| `citation` | `design/system/components/citation.css` | 1 | 5 | `--bg-action` `--bg-evidence` `--dur-fast` `--ease-standard` `--font-mono` `--line-evidence` `--radius-sm` `--size-check` `--space-1` `--space-2` `--text-evidence` `--text-on-action` |
| `composer-row` | `design/system/components/composer-row.css` | 2 | 2 | `--font-mono` `--line-hairline` `--space-2` `--space-3` `--space-5` `--text-primary` `--text-secondary` `--type-2xs` `--type-sm` `--weight-medium` |
| `confidence` | `design/system/components/confidence.css` | 1 | 13 | `--bg-warning` `--font-mono` `--line-warning` `--radius-sm` `--space-2` `--space-3` `--text-primary` `--text-warning` `--type-2xs` `--type-xs` |
| `consent` | `design/system/components/consent.css` | 3 | 2 | `--bg-raised` `--container-text` `--gutter-page` `--layer-shell` `--leading-body` `--line-hairline` `--space-3` `--space-4` `--space-7` `--space-9` `--text-primary` `--text-secondary` `--tracking-title` `--type-lg` `--type-xs` `--weight-strong` |
| `dialog` | `design/system/components/dialog.css` | 3 | 3 | `--bg-raised` `--leading-body` `--line-hairline` `--radius-lg` `--shadow-sheet` `--space-4` `--space-7` `--text-primary` `--text-secondary` `--tracking-title` `--type-lg` `--type-xs` `--weight-strong` |
| `drag` | `design/system/components/drag.css` | 1 | 2 | `--size-check` `--size-target` `--text-secondary` |
| `field-label` | `design/system/components/field-label.css` | 1 | 9 | `--dur-fast` `--ease-standard` `--size-target` `--space-2` `--space-5` `--text-primary` `--text-secondary` |
| `field` | `design/system/components/field.css` | 2 | 7 | `--space-2` `--space-6` `--text-danger` |
| `form` | `design/system/components/form.css` | 3 | 7 | `--container-text` `--space-8` |
| `group-heading` | `design/system/components/group-heading.css` | 1 | 16 | `--font-mono` `--space-4` `--text-secondary` `--tracking-caps` `--type-3xs` `--weight-medium` |
| `iconslot` | `design/system/components/iconslot.css` | 1 | 13 | `--bg-surface` `--line-hairline` `--radius-md` `--radius-pill` `--radius-sm` `--text-secondary` |
| `input` | `design/system/components/input.css` | 1 | 14 | `--bg-surface` `--dur-fast` `--ease-standard` `--font-mono` `--line-control` `--line-hover` `--opacity-disabled` `--radius-md` `--ring-offset-wide` `--size-target` `--space-2` `--space-4` `--space-5` `--text-primary` `--text-secondary` `--tracking-head` `--type-sm` `--type-xl` `--type-xs` `--weight-strong` |
| `legal-doc` | `design/system/components/legal-doc.css` | 3 | 3 | `--container-text` `--font-mono` `--leading-loose` `--leading-tight` `--line-hairline` `--size-target` `--space-12` `--space-2` `--space-3` `--space-4` `--space-5` `--space-6` `--space-7` `--space-8` `--space-9` `--text-primary` `--text-secondary` `--tracking-display` `--tracking-title` `--type-2xl` `--type-2xs` `--type-legal` `--type-lg` `--type-xs` `--weight-strong` |
| `legal-toc` | `design/system/components/legal-toc.css` | 2 | 3 | `--bg-surface` `--dur-fast` `--ease-standard` `--font-mono` `--line-hairline` `--radius-md` `--size-target` `--space-2` `--space-4` `--space-6` `--space-7` `--space-8` `--text-primary` `--text-secondary` `--tracking-caps` `--type-3xs` `--type-xs` `--weight-medium` |
| `link` | `design/system/components/link.css` | 1 | 10 | `--dur-fast` `--ease-standard` `--size-target` `--text-primary` `--text-secondary` |
| `marketing-shell` | `design/system/components/marketing-shell.css` | 3 | 6 | `--container-page` `--container-text` `--font-mono` `--leading-body` `--line-hairline` `--space-10` `--space-12` `--space-4` `--space-5` `--space-6` `--space-7` `--text-primary` `--text-secondary` `--tracking-head` `--type-2xs` `--type-3xl` `--type-lead` `--type-sm` `--type-xl` `--weight-strong` |
| `notice` | `design/system/components/notice.css` | 2 | 10 | `--bg-danger` `--bg-surface` `--bg-warning` `--container-text` `--leading-body` `--line-control` `--line-danger` `--line-hairline` `--line-warning-strong` `--radius-md` `--space-5` `--space-6` `--text-primary` `--text-secondary` `--type-xs` `--weight-medium` |
| `panel` | `design/system/components/panel.css` | 3 | 2 | `--bg-surface` `--container-text` `--line-control` `--radius-md` `--space-1` `--space-7` `--text-primary` `--type-base` `--type-xs` `--weight-strong` |
| `phase-strip` | `design/system/components/phase-strip.css` | 2 | 11 | `--bg-raised` `--font-mono` `--line-control` `--line-hairline` `--radius-pill` `--space-3` `--step-current-line` `--text-primary` `--text-secondary` `--type-3xs` |
| `provlist` | `design/system/components/provlist.css` | 2 | 4 | `--line-hairline` `--space-1` `--space-2` `--space-5` `--text-primary` `--text-secondary` `--weight-strong` |
| `public-bar` | `design/system/components/public-bar.css` | 3 | 15 | `--bg-surface` `--font-mono` `--line-hairline` `--size-bar` `--space-5` `--space-9` `--text-primary` `--text-secondary` `--type-2xs` |
| `public-doc` | `design/system/components/public-doc.css` | 3 | 15 | `--bg-surface` `--container-text` `--font-mono` `--gutter-page` `--leading-loose` `--leading-tight` `--line-hairline` `--radius-md` `--space-10` `--space-2` `--space-4` `--space-5` `--space-6` `--space-7` `--space-8` `--space-9` `--text-primary` `--text-secondary` `--tracking-caps` `--tracking-display` `--tracking-title` `--type-2xl` `--type-2xs` `--type-base` `--type-lg` `--type-md` `--type-sm` `--type-xs` `--weight-medium` `--weight-strong` |
| `rank` | `design/system/components/rank.css` | 1 | 4 | `--font-mono` `--text-secondary` |
| `rawitem` | `design/system/components/rawitem.css` | 2 | 2 | `--container-text` `--font-mono` `--leading-loose` `--line-strong` `--space-4` `--space-5` `--space-6` `--text-primary` `--text-secondary` `--type-2xs` `--type-md` |
| `scope` | `design/system/components/scope.css` | 1 | 14 | `--container-text` `--font-mono` `--leading-body` `--space-4` `--text-primary` `--text-secondary` `--type-xs` `--weight-medium` |
| `screen-head` | `design/system/components/screen-head.css` | 2 | 29 | `--line-hairline` `--space-1` `--space-4` `--space-6` `--space-7` `--text-secondary` `--tracking-head` `--type-sm` `--type-xl` `--type-xs` `--weight-strong` |
| `screen-shell` | `design/system/components/screen-shell.css` | 3 | 46 | `--bg-page` `--container-page` `--dur-base` `--dur-fast` `--ease-enter` `--ease-standard` `--gutter-page` `--move-md` `--space-6` `--space-9` `--text-primary` |
| `section-note` | `design/system/components/section-note.css` | 1 | 3 | `--container-text` `--space-4` `--text-secondary` `--type-xs` |
| `selbar` | `design/system/components/selbar.css` | 2 | 3 | `--bg-surface` `--dur-base` `--ease-exit` `--gutter-page` `--line-hairline` `--move-md` `--space-3` `--space-4` `--space-5` `--space-6` `--text-secondary` `--type-xs` |
| `site-footer` | `design/system/components/site-footer.css` | 3 | 12 | `--bg-surface` `--font-mono` `--font-ui` `--gutter-page` `--line-hairline` `--size-target` `--space-12` `--space-2` `--space-4` `--space-8` `--space-9` `--text-primary` `--text-secondary` `--type-2xs` `--type-3xs` `--type-xs` `--weight-medium` |
| `skeleton-card` | `design/system/components/skeleton-card.css` | 2 | 4 | `--bg-surface` `--line-hairline` `--radius-sm` `--space-2` `--space-3` `--space-6` |
| `skeleton` | `design/system/components/skeleton.css` | 1 | 4 | `--bg-raised` `--bg-surface` `--ease-loop` `--loop-period` `--radius-sm` |
| `snippet` | `design/system/components/snippet.css` | 2 | 2 | `--bg-hover` `--container-text` `--dur-fast` `--ease-standard` `--font-mono` `--line-hairline` `--space-3` `--space-4` `--text-primary` `--text-secondary` `--type-2xs` `--type-sm` |
| `source-card` | `design/system/components/source-card.css` | 2 | 3 | `--bg-surface` `--font-mono` `--grid-col-min` `--grid-gap` `--line-hairline` `--radius-md` `--space-2` `--space-3` `--space-7` `--text-primary` `--text-secondary` `--type-2xs` `--type-sm` `--type-xs` `--weight-medium` |
| `source-row` | `design/system/components/source-row.css` | 2 | 2 | `--bg-hover` `--dur-fast` `--ease-standard` `--font-mono` `--line-hairline` `--line-warning-strong` `--space-1` `--space-3` `--space-4` `--space-5` `--space-6` `--space-7` `--space-9` `--text-primary` `--text-secondary` `--type-2xs` `--type-3xs` `--type-base` `--type-xs` `--weight-medium` |
| `state` | `design/system/components/state.css` | 3 | 8 | `--leading-body` `--line-hairline` `--space-2` `--space-3` `--space-4` `--space-6` `--space-9` `--text-primary` `--text-secondary` `--tracking-head` `--type-sm` `--weight-strong` |
| `step-card` | `design/system/components/step-card.css` | 2 | 3 | `--bg-surface` `--font-mono` `--leading-body` `--line-control` `--line-hairline` `--radius-md` `--radius-pill` `--space-2` `--space-6` `--space-8` `--text-primary` `--text-secondary` `--tracking-title` `--weight-strong` |
| `tag` | `design/system/components/tag.css` | 1 | 5 | `--bg-warning` `--font-mono` `--line-hairline` `--line-warning` `--radius-sm` `--space-2` `--text-secondary` `--text-warning` `--type-3xs` |
| `theme-card` | `design/system/components/theme-card.css` | 2 | 1 | `--bg-action` `--bg-hover` `--dur-fast` `--ease-standard` `--font-mono` `--line-hairline` `--size-target` `--space-2` `--space-3` `--space-4` `--space-6` `--text-primary` `--text-secondary` `--type-2xs` `--type-base` `--type-xs` `--weight-medium` |
| `tier-card` | `design/system/components/tier-card.css` | 2 | 3 | `--bg-surface` `--font-mono` `--line-hairline` `--radius-md` `--space-3` `--space-4` `--space-6` `--space-8` `--text-primary` `--text-secondary` `--tier-mark` `--type-2xs` `--type-base` `--type-xl` `--type-xs` `--weight-medium` `--weight-strong` |
| `toast` | `design/system/components/toast.css` | 2 | 2 | `--bg-raised` `--container-text` `--dur-base` `--ease-enter` `--ease-exit` `--gutter-page` `--layer-shell` `--leading-body` `--line-hairline` `--move-md` `--radius-md` `--shadow-sheet` `--size-tabs` `--space-4` `--space-5` `--space-6` `--space-9` `--text-primary` `--text-secondary` `--type-sm` |
| `toolbar` | `design/system/components/toolbar.css` | 2 | 6 | `--line-hairline` `--space-3` `--space-6` `--text-primary` `--text-secondary` `--type-xs` `--weight-medium` |
| `patterns/filtered-list` | `design/system/patterns/filtered-list.css` | pattern | 6 | `--space-2` |
| `patterns/grouped-list` | `design/system/patterns/grouped-list.css` | pattern | 8 | `--space-2` `--space-3` `--space-7` |
| `base` | `design/system/base.css` | frame | 46 | `--bg-page` `--font-ui` `--line-focus` `--radius-sm` `--ring-offset` `--ring-width` `--text-primary` `--text-secondary` `--tracking-body` `--type-base` |
| `one-off` | `design/system/one-off.css` | frame | 14 | `--bg-raised` `--bg-surface` `--container-text` `--font-mono` `--leading-body` `--line-control` `--line-hairline` `--line-strong` `--radius-md` `--size-target` `--space-10` `--space-12` `--space-2` `--space-3` `--space-4` `--space-5` `--space-6` `--space-7` `--space-8` `--text-primary` `--text-secondary` `--tracking-caps` `--type-3xs` `--type-base` `--type-xs` `--weight-medium` `--weight-strong` |
| `fonts` | `design/system/fonts.css` | frame, loaded by index.css | 46 | none |

## 4. Screen, zone, component, key

One table per page, the shell left out (section 2). A row is one element: the zone it carries and its component. Elements
with no text of their own (an icon slot, a frame, a rule) are listed together under "no text".

### 0.0 Home (marketing), landing (`design/index.html`)

| Zone (key) | Component |
|---|---|
| `mc §0 Home (0.0) · Hero` | `public-doc` |
| `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer brand` | `marketing-shell` |
| `ia/docs/pages/home.md (SEO copy)` | `marketing-shell` |
| `mc §0 Home (0.0) · Hero` | `button` |
| `mc §0 Home (0.0) · Hero` | `marketing-shell` |
| `mc §0 Home (0.0) · Problem` | `one-off` |
| `mc §0 Home (0.0) · How it works` | `marketing-shell` |
| `mc §0 Home (0.0) · How it works` | `step-card` |
| `mc §0 Home (0.0) · Example brief` | `button` |
| `mc §0 Home (0.0) · Example brief` | `marketing-shell` |
| `mc §0 Home (0.0) · Trust strip` | `marketing-shell` |
| `mc §0 Home (0.0) · Trust strip` | `one-off` |
| `mc §0 Home (0.0) · Pricing` | `marketing-shell` |
| `mc §0 Home (0.0) · Pricing` | `tier-card` |
| `mc §0 Home (0.0) · Pricing` | `button` |
| `mc §0 Home (0.0) · Questions` | `marketing-shell` |
| `mc §0 Home (0.0) · Questions` | `one-off` |
| `mc §0 Home (0.0) · Data links` | `marketing-shell` |
| `mc §0 Home (0.0) · Data links` | `one-off` |
| no text | `base`, `screen-shell`, `fonts` |

### 1.0 Auth, log in (1.1) (`design/auth.html`)

| Zone (key) | Component |
|---|---|
| `mc §1 Log in · Card` | `auth-card` |
| `mc §1 Log in · Field` | `field-label` |
| `mc §1 Log in · Card` | `base`, `button` |
| `mc §1 Log in · Button` | `base`, `button` |
| `mc §1 Log in · Switch` | `auth-card` |
| `mc §1 Log in · Switch` | `link` |
| `mc §1 Log in · Field` | `input` |
| no text | `field`, `form`, `public-doc`, `screen-shell`, `fonts` |

### 1.0 Auth, log in, no match (`design/auth-error.html`)

| Zone (key) | Component |
|---|---|
| `mc §1 Log in · Card` | `auth-card` |
| `mc §1 Log in · Field` | `field-label` |
| `mc §1 Log in · Field error (password field, tied by aria-describedby)` | `field` |
| `mc §1 Log in · Card` | `base`, `button` |
| `mc §1 Log in · Button` | `base`, `button` |
| `mc §1 Log in · Switch` | `auth-card` |
| `mc §1 Log in · Switch` | `link` |
| `mc §1 Log in · Field` | `input` |
| no text | `form`, `public-doc`, `screen-shell`, `fonts` |

### 1.0 Auth, log in, SSO failed (`design/auth-sso-error.html`)

| Zone (key) | Component |
|---|---|
| `mc §1 Log in · Card` | `auth-card` |
| `mc §1 Log in · Form notice` | `notice` |
| `mc §1 Log in · Field` | `field-label` |
| `mc §1 Log in · Card` | `base`, `button` |
| `mc §1 Log in · Button` | `base`, `button` |
| `mc §1 Log in · Switch` | `auth-card` |
| `mc §1 Log in · Switch` | `link` |
| `mc §1 Log in · Field` | `input` |
| no text | `field`, `form`, `public-doc`, `screen-shell`, `fonts` |

### 1.0 Auth, sign up (1.0) (`design/auth-signup.html`)

| Zone (key) | Component |
|---|---|
| `mc §1 Sign up · Card` | `auth-card` |
| `mc §1 Sign up · Field` | `field-label` |
| `mc §1 Sign up · Button` | `base`, `button` |
| `mc §1 Sign up · Switch` | `auth-card` |
| `mc §1 Sign up · Switch` | `link` |
| `mc §1 Sign up · Field` | `input` |
| no text | `field`, `form`, `public-doc`, `screen-shell`, `fonts` |

### 1.0 Auth, forgot / reset (1.2) (`design/auth-reset.html`)

| Zone (key) | Component |
|---|---|
| `mc §1 Reset · Card` | `auth-card` |
| `mc §1 Reset · Step` | `auth-card` |
| `mc §1 Reset · Field` | `field-label` |
| `mc §1 Reset · Button` | `base`, `button` |
| `mc §1 Reset · Body` | `auth-card` |
| `mc §1 Reset · Switch` | `link` |
| `mc §1 Reset · Field` | `input` |
| no text | `field`, `form`, `public-doc`, `screen-shell`, `fonts` |

### 1.0 Auth, reset, link expired (`design/auth-reset-expired.html`)

| Zone (key) | Component |
|---|---|
| `mc §1 Reset · Card` | `auth-card` |
| `mc §1 Reset · Step` | `auth-card` |
| `mc §1 Reset · Field` | `field-label` |
| `mc §1 Reset · Button` | `base`, `button` |
| `mc §1 Reset · Body` | `auth-card` |
| `mc §1 Reset · Form notice (in the step 3 card)` | `notice` |
| `mc §1 Reset · Switch` | `link` |
| `mc §1 Reset · Field` | `input` |
| no text | `field`, `form`, `public-doc`, `screen-shell`, `fonts` |

### 2.0 Synthesis view, populated (`design/synthesis.html`)

| Zone (key) | Component |
|---|---|
| `mc §2 Synthesis · Head` | `screen-head` |
| `mc §2 Synthesis · Head` | `button`, `screen-head` |
| `mc §2 Synthesis · Scope` | `scope` |
| `mc §2 Synthesis · Toolbar` | `chip` |
| `mc §2 Synthesis · Toolbar` | `link` |
| `mc §2 Synthesis · Toolbar` | `toolbar` |
| `mc §2 Synthesis · Toolbar (compact)` | `toolbar` |
| `mc §2 Synthesis · Theme card` | `theme-card` |
| `mc §2 Synthesis · Theme card` | `confidence` |
| `mc §2 Synthesis · List foot` | `button` |
| `mc §2 Synthesis · Theme card` | `checkbox` |
| no text | `base`, `patterns/filtered-list`, `rank`, `screen-shell`, `selbar`, `fonts` |

### 2.0 Synthesis view, first-run empty (2.1) (`design/synthesis-empty.html`)

| Zone (key) | Component |
|---|---|
| `mc §2 Empty (2.1) · Head` | `screen-head` |
| `mc §2 Empty (2.1) · Scope` | `scope` |
| `mc §2 Empty (2.1) · Steps` | `phase-strip` |
| `mc §2 Empty (2.1) · State` | `state` |
| `mc §2 Empty (2.1) · Steps` | `button` |
| no text | `base`, `iconslot`, `screen-shell`, `fonts` |

### 2.0 Synthesis view, synthesizing (2.2) (`design/synthesis-loading.html`)

| Zone (key) | Component |
|---|---|
| `mc §2 Loading (2.2) · Head` | `screen-head` |
| `mc §2 Loading (2.2) · Scope` | `scope` |
| `mc §2 Loading (2.2) · Steps` | `phase-strip` |
| no text | `base`, `screen-shell`, `skeleton`, `skeleton-card`, `fonts` |

### 2.0 Synthesis view, error (2.3) (`design/synthesis-error.html`)

| Zone (key) | Component |
|---|---|
| `mc §2 Error (2.3) · Head` | `screen-head` |
| `mc §2 Error (2.3) · Scope` | `scope` |
| `mc §2 Error (2.3) · State` | `state` |
| `mc §2 Error (2.3) · State` | `button` |
| no text | `base`, `iconslot`, `screen-shell`, `fonts` |

### 3.0 Sources, list (`design/sources.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Head` | `screen-head` |
| `mc §3 Sync-error (3.5) · Scope` | `scope` |
| `mc §3 Sources (3.0) · Scope` | `scope` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Group` | `group-heading` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Row` | `source-row` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Row labels` | `tag` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Row labels` | `source-row` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Row values` | `source-row` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Row` | `button` |
| `mc §3 Sources (3.0) · Row` | `tag` |
| `mc §3 Sync-error (3.5) · Row` | `source-row` |
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Group` | `group-heading` |
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Card` | `source-card` |
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Card` | `button` |
| `mc §3 Sources (3.0) · Card` | `source-card` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Group` | `button` |
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Card note` | `source-card` |
| no text | `base`, `iconslot`, `patterns/grouped-list`, `screen-shell`, `fonts` |

### 3.0 Sources, none connected (3.4) (`design/sources-empty.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Head` | `screen-head` |
| `mc §3 Empty (3.4) · Scope` | `scope` |
| `mc §3 Empty (3.4) · Group` | `group-heading` |
| `mc §3 Empty (3.4) · State` | `state` |
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Group` | `group-heading` |
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Card` | `source-card` |
| `mc §3 Empty (3.4) · Card` | `source-card` |
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Card` | `button` |
| `mc §3 Empty (3.4) · Card` | `button` |
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Card note` | `source-card` |
| no text | `base`, `iconslot`, `patterns/grouped-list`, `screen-shell`, `fonts` |

### 3.0 Sources, sync error (3.5) (`design/sources-sync-error.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Head` | `screen-head` |
| `mc §3 Sync-error (3.5) · Scope` | `scope` |
| `mc §3 Sync-error (3.5) · Notice` | `notice` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Group` | `group-heading` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Row labels` | `source-row` |
| `mc §3 Sync-error (3.5) · Notice` | `tag` |
| `mc §3 Sync-error (3.5) · Row` | `source-row` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Row values` | `source-row` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Row` | `button` |
| `mc §3 Sync-error (3.5) · Row action` | `button` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Row` | `source-row` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Row labels` | `tag` |
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Group` | `group-heading` |
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Card` | `source-card` |
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Card` | `button` |
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Card note` | `source-card` |
| no text | `base`, `iconslot`, `patterns/grouped-list`, `screen-shell`, `fonts` |

### 3.2 Connect CSV, upload and mapping (`design/connect-csv.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 CSV (3.2) · Breadcrumb` | `breadcrumb` |
| `mc §3 CSV (3.2) · Steps` | `phase-strip` |
| `mc §3 CSV (3.2) · Head` | `screen-head` |
| `mc §3 CSV (3.2) · Drop` | `one-off` |
| `mc §3 CSV (3.2) · Drop` | `button` |
| `mc §3 CSV (3.2) · File` | `one-off` |
| `mc §3 CSV (3.2) · Section` | `group-heading` |
| `mc §3 CSV (3.2) · Map head` | `one-off` |
| `mc §3 CSV (3.2) · Review` | `one-off` |
| `mc §3 CSV (3.2) · Map rows` | `one-off` |
| `mc §3 CSV (3.2) · Map samples` | `one-off` |
| `mc §3 CSV (3.2) · Notice` | `notice` |
| `mc §3 CSV (3.2) · Section` | `one-off` |
| `mc §3 CSV (3.2) · Action bar` | `actionbar` |
| `mc §3 CSV (3.2) · Action bar` | `button` |
| `mc §3 CSV (3.2) · Field labels` | `input` |
| `mc §3 CSV (3.2) · Field labels` | `checkbox` |
| no text | `base`, `iconslot`, `screen-shell`, `fonts` |

### 3.2 Connect CSV, unmapped column (`design/connect-csv-unmapped-error.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 CSV (3.2) · Breadcrumb` | `breadcrumb` |
| `mc §3 CSV (3.2) · Steps` | `phase-strip` |
| `mc §3 CSV (3.2) · Head` | `screen-head` |
| `mc §3 CSV (3.2) · Drop` | `one-off` |
| `mc §3 CSV (3.2) · Drop` | `button` |
| `mc §3 CSV (3.2) · File` | `one-off` |
| `mc §3 CSV (3.2) · Section` | `group-heading` |
| `mc §3 CSV (3.2) · Map head` | `one-off` |
| `mc §3 CSV (3.2) · Review` | `one-off` |
| `mc §3 CSV (3.2) · Map rows` | `one-off` |
| `mc §3 CSV (3.2) · Map samples` | `one-off` |
| `mc §3 CSV (3.2) · Notice (unmapped-column error)` | `notice` |
| `mc §3 CSV (3.2) · Section` | `one-off` |
| `mc §3 CSV (3.2) · Review (unmapped-column error)` | `one-off` |
| `mc §3 CSV (3.2) · Action bar (unmapped-column error)` | `actionbar` |
| `mc §3 CSV (3.2) · Action bar` | `button` |
| `mc §3 CSV (3.2) · Action bar (unmapped-column error)` | `button` |
| `mc §3 CSV (3.2) · Field labels` | `input` |
| `mc §3 CSV (3.2) · Field labels` | `checkbox` |
| no text | `base`, `iconslot`, `screen-shell`, `fonts` |

### 3.2 Connect CSV, ready to import (`design/connect-csv-ready.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 CSV (3.2) · Breadcrumb` | `breadcrumb` |
| `mc §3 CSV (3.2) · Steps` | `phase-strip` |
| `mc §3 CSV (3.2) · Head` | `screen-head` |
| `mc §3 CSV (3.2) · Drop` | `one-off` |
| `mc §3 CSV (3.2) · Drop` | `button` |
| `mc §3 CSV (3.2) · File` | `one-off` |
| `mc §3 CSV (3.2) · Section` | `group-heading` |
| `mc §3 CSV (3.2) · Map head` | `one-off` |
| `mc §3 CSV (3.2) · Review` | `one-off` |
| `mc §3 CSV (3.2) · Map rows` | `one-off` |
| `mc §3 CSV (3.2) · Map samples` | `one-off` |
| `mc §3 CSV (3.2) · Section` | `one-off` |
| `mc §3 CSV (3.2) · Review (unmapped-column error)` | `one-off` |
| `mc §3 CSV (3.2) · Action bar` | `button` |
| `mc §3 CSV (3.2) · Field labels` | `input` |
| `mc §3 CSV (3.2) · Field labels` | `checkbox` |
| no text | `actionbar`, `base`, `iconslot`, `screen-shell`, `fonts` |

### 3.3 Connect Intercom, authorize (`design/connect-intercom.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 Intercom (3.3), Manage (3.6) · Breadcrumb` | `breadcrumb` |
| `mc §3 Intercom (3.3) · Head` | `screen-head` |
| `mc §3 Intercom (3.3) · Notice` | `notice` |
| `mc §3 Intercom (3.3) · Panel` | `panel` |
| `mc §3 Intercom (3.3) · Panel` | `section-note` |
| `mc §3 Intercom (3.3) · Scopes` | `one-off` |
| `mc §3 Intercom (3.3) · Action` | `button` |
| no text | `actionbar`, `base`, `screen-shell`, `fonts` |

### 3.6 Source manage, detail and disconnect (`design/sources-manage.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 Intercom (3.3), Manage (3.6) · Breadcrumb` | `breadcrumb` |
| `mc §3 Manage (3.6) · Head` | `screen-head` |
| `mc §3 Manage (3.6) · Section` | `group-heading` |
| `mc §3 Manage (3.6) · Detail labels` | `provlist` |
| `mc §3 Manage (3.6) · Detail values` | `provlist` |
| `mc §3 Manage (3.6) · Body` | `section-note` |
| `mc §3 Manage (3.6) · Button` | `button` |
| `mc §3 Manage (3.6) · Buttons` | `button` |
| no text | `actionbar`, `base`, `panel`, `screen-shell`, `fonts` |

### 4.0 Theme detail, strong (`design/theme.html`)

| Zone (key) | Component |
|---|---|
| `mc §4 Theme · Breadcrumb` | `breadcrumb` |
| `mc §4 Theme · Head` | `screen-head` |
| `mc §4 Theme · Head meta` | `screen-head` |
| `mc §4 Theme · Head` | `button` |
| `mc §4 Theme · Scope` | `scope` |
| `mc §4 Theme · Evidence controls` | `scope` |
| `mc §4 Theme · Summary` | `one-off` |
| `mc §4 Theme · Summary` | `citation` |
| `mc §4 Theme · Reason` | `one-off` |
| `mc §4 Theme · Section` | `group-heading` |
| `mc §4 Theme · Evidence controls` | `chip` |
| `mc §4 Theme · Scope` | `chip` |
| `mc §4 Theme · Evidence controls` | `toolbar` |
| `mc §4 Theme · Group heads` | `group-heading` |
| `mc §4 Theme · Snippet` | `snippet` |
| `mc §4 Theme · Snippet meta` | `snippet` |
| `mc §4 Theme · List foot` | `button` |
| no text | `base`, `patterns/filtered-list`, `patterns/grouped-list`, `screen-shell`, `fonts` |

### 4.0 Theme detail, low signal (4.1) (`design/theme-low-signal.html`)

| Zone (key) | Component |
|---|---|
| `mc §4 Low-signal (4.1) · Breadcrumb` | `breadcrumb` |
| `mc §4 Low-signal (4.1) · Head` | `breadcrumb` |
| `mc §4 Low-signal (4.1) · Head` | `screen-head` |
| `mc §4 Low-signal (4.1) · Head meta` | `confidence` |
| `mc §4 Low-signal (4.1) · Head meta` | `screen-head` |
| `mc §4 Low-signal (4.1) · Head` | `button` |
| `mc §4 Low-signal (4.1) · Scope` | `scope` |
| `mc §4 Low-signal (4.1) · Evidence controls` | `scope` |
| `mc §4 Low-signal (4.1) · Summary` | `one-off` |
| `mc §4 Low-signal (4.1) · Summary` | `citation` |
| `mc §4 Low-signal (4.1) · Reason` | `one-off` |
| `mc §4 Low-signal (4.1) · Notice` | `notice` |
| `mc §4 Low-signal (4.1) · Section` | `group-heading` |
| `mc §4 Low-signal (4.1) · Evidence controls` | `chip` |
| `mc §4 Low-signal (4.1) · Scope` | `chip` |
| `mc §4 Low-signal (4.1) · Evidence controls` | `toolbar` |
| `mc §4 Low-signal (4.1) · Group heads` | `group-heading` |
| `mc §4 Low-signal (4.1) · Snippet` | `snippet` |
| `mc §4 Low-signal (4.1) · Snippet meta` | `snippet` |
| `mc §4 Low-signal (4.1) · List note` | `one-off` |
| `mc §4 Theme · Breadcrumb` | `breadcrumb` |
| no text | `base`, `patterns/filtered-list`, `patterns/grouped-list`, `screen-shell`, `fonts` |

### 4.0 Theme detail, loading (`design/theme-loading.html`)

| Zone (key) | Component |
|---|---|
| `mc §4 Theme · Breadcrumb` | `breadcrumb` |
| `mc §4 Theme · Head` | `screen-head` |
| `mc §4 Theme · Head meta` | `screen-head` |
| `mc §4 Theme · Head` | `button` |
| `mc §4 Theme · Scope` | `scope` |
| `mc §4 Theme · Evidence controls` | `scope` |
| `mc §4 Loading (4.0) · Scope` | `scope` |
| `mc §4 Theme · Section` | `group-heading` |
| `mc §4 Theme · Evidence controls` | `toolbar` |
| `mc §4 Theme · Group heads` | `group-heading` |
| no text | `base`, `patterns/filtered-list`, `patterns/grouped-list`, `screen-shell`, `skeleton`, `skeleton-card`, `fonts` |

### 4.0 Theme detail, error (`design/theme-error.html`)

| Zone (key) | Component |
|---|---|
| `mc §4 Theme · Breadcrumb` | `breadcrumb` |
| `mc §4 Theme · Head` | `screen-head` |
| `mc §4 Theme · Head meta` | `screen-head` |
| `mc §4 Theme · Scope` | `scope` |
| `mc §4 Theme · Evidence controls` | `scope` |
| `mc §4 Error (4.0) · Scope` | `scope` |
| `mc §4 Error (4.0) · State` | `state` |
| `mc §4 Error (4.0) · State` | `button` |
| no text | `base`, `iconslot`, `screen-shell`, `fonts` |

### 5.0 Evidence source, raw in context (`design/evidence.html`)

| Zone (key) | Component |
|---|---|
| `mc §5 Evidence · Breadcrumb` | `breadcrumb` |
| `mc §5 Evidence · Head` | `screen-head` |
| `mc §5 Evidence · Raw meta` | `rawitem` |
| `mc §5 Evidence · Raw quote` | `rawitem` |
| `mc §5 Evidence · Section` | `group-heading` |
| `mc §5 Evidence · Provenance` | `provlist` |
| `mc §5 Evidence · Action` | `button` |
| no text | `actionbar`, `base`, `citation`, `screen-shell`, `fonts` |

### 5.0 Evidence source, redacted (5.1) (`design/evidence-redacted.html`)

| Zone (key) | Component |
|---|---|
| `mc §5 Redacted (5.1) · Breadcrumb` | `breadcrumb` |
| `mc §5 Redacted (5.1) · Raw meta` | `rawitem` |
| `mc §5 Redacted (5.1) · Head` | `screen-head` |
| `mc §5 Redacted (5.1) · Body` | `notice` |
| `mc §5 Redacted (5.1) · Section` | `group-heading` |
| `mc §5 Redacted (5.1) · List` | `provlist` |
| `mc §5 Redacted (5.1) · Action` | `button` |
| `mc §5 Evidence · Breadcrumb` | `breadcrumb` |
| no text | `actionbar`, `base`, `citation`, `screen-shell`, `fonts` |

### 6.0 Briefs list, list (`design/briefs.html`)

| Zone (key) | Component |
|---|---|
| `mc §6 Briefs (6.0) · Head` | `screen-head` |
| `mc §6 Briefs (6.0) · Head` | `button` |
| `mc §6 Briefs (6.0) · Scope` | `scope` |
| `mc §6 Briefs (6.0) · Group heads` | `group-heading` |
| `mc §6 Briefs (6.0) · Row` | `brief-row` |
| `mc §6 Briefs (6.0) · Row meta` | `brief-row` |
| `mc §6 Briefs (6.0) · Status` | `tag` |
| `mc §6 Briefs (6.0) · Row action` | `button` |
| no text | `base`, `patterns/grouped-list`, `screen-shell`, `fonts` |

### 6.0 Briefs list, empty (6.5) (`design/briefs-empty.html`)

| Zone (key) | Component |
|---|---|
| `mc §6 Empty (6.5) · Head` | `screen-head` |
| `mc §6 Empty (6.5) · Scope` | `scope` |
| `mc §6 Empty (6.5) · Group head` | `group-heading` |
| `mc §6 Empty (6.5) · State` | `state` |
| `mc §6 Empty (6.5) · State` | `button` |
| no text | `base`, `iconslot`, `patterns/grouped-list`, `screen-shell`, `fonts` |

### 6.1 Build brief, building (`design/build-brief.html`)

| Zone (key) | Component |
|---|---|
| `mc §6 Build (6.1), Thin-warning (6.2), Share-link (6.3), Share-link loading · Phase strip` | `phase-strip` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `base` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `base`, `field-label` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `tag` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `screen-head` |
| `mc §6 Build (6.1) · Toolbar` | `group-heading` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Toolbar` | `button` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Toolbar` | `toolbar` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `composer-row` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme meta` | `composer-row` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Field` | `field-label` |
| `mc §6 Build (6.1) · Field` | `input` |
| `mc §6 Build (6.1) · Action bar` | `selbar` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Action bar` | `button` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `button` |
| no text | `drag`, `one-off`, `patterns/filtered-list`, `rank`, `screen-shell`, `fonts` |

### 6.1 Build brief, thin-theme warning (6.2) (`design/build-brief-thin-warning.html`)

| Zone (key) | Component |
|---|---|
| `mc §6 Build (6.1), Thin-warning (6.2), Share-link (6.3), Share-link loading · Phase strip` | `phase-strip` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `base` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `base`, `field-label` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `tag` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `screen-head` |
| `mc §6 Thin-warning (6.2) · Notice` | `notice` |
| `mc §6 Thin-warning (6.2) · Toolbar` | `group-heading` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Toolbar` | `button` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Toolbar` | `toolbar` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `composer-row` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme meta` | `composer-row` |
| `mc §6 Thin-warning (6.2) · Notice` | `confidence` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Field` | `field-label` |
| `mc §6 Thin-warning (6.2) · Field` | `input` |
| `mc §6 Thin-warning (6.2) · Action bar` | `selbar` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Action bar` | `button` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `button` |
| no text | `drag`, `one-off`, `patterns/filtered-list`, `rank`, `screen-shell`, `fonts` |

### 6.3 Share-link, generated (`design/share-link.html`)

| Zone (key) | Component |
|---|---|
| `mc §6 Build (6.1), Thin-warning (6.2), Share-link (6.3), Share-link loading · Phase strip` | `phase-strip` |
| `mc §6 Share-link (6.3) · Dialog` | `dialog` |
| `mc §6 Share-link (6.3) · Dialog` | `button` |
| `mc §6 Share-link (6.3) · Dialog` | `screen-head` |
| `mc §6 Share-link (6.3) · Action` | `base`, `button` |
| `mc §6 Share-link (6.3) · Action` | `button` |
| `mc §6 Share-link (6.3) · Field` | `input` |
| no text | `one-off`, `screen-shell`, `fonts` |

### 6.3 Share-link, generating (`design/share-link-loading.html`)

| Zone (key) | Component |
|---|---|
| `mc §6 Build (6.1), Thin-warning (6.2), Share-link (6.3), Share-link loading · Phase strip` | `phase-strip` |
| `mc §6 Share-link loading · Dialog` | `dialog` |
| `mc §6 Share-link loading · Action` | `button` |
| no text | `base`, `screen-shell`, `skeleton`, `skeleton-card`, `fonts` |

### 6.4 Shared brief (public), read only (`design/shared-brief.html`)

| Zone (key) | Component |
|---|---|
| `mc §6 Shared brief (6.4) · Head` | `public-doc` |
| `mc §6 Shared brief (6.4) · Head meta` | `public-doc` |
| `mc §6 Shared brief (6.4) · Section` | `public-doc` |
| `mc §6 Shared brief (6.4) · Theme blocks` | `public-doc` |
| `mc §6 Shared brief (6.4) · Rationale` | `public-doc` |
| `mc §6 Shared brief (6.4) · Citations` | `public-doc` |
| `mc §6 Shared brief (6.4) · Sources` | `public-doc` |
| `mc §6 Shared brief (6.4) · Method` | `public-doc` |
| `mc §B Shared brief · Footer` | `public-doc` |
| no text | `base`, `citation`, `rank`, `screen-shell`, `fonts` |

### 7.0 Account, shell (`design/account.html`)

| Zone (key) | Component |
|---|---|
| `mc §7 Account (7.0), Plan (7.1), Data (7.2), Profile (7.3) · Account nav` | `screen-head` |
| `mc §7 Account · Head` | `screen-head` |
| `mc §7 Account · Identity` | `account-shell` |
| `mc §7 Account (7.0), Plan (7.1), Data (7.2), Profile (7.3) · Account nav` | `account-shell` |
| `mc §7 Account (7.0), Plan (7.1), Data (7.2), Profile (7.3) · Account nav` | `cardrow` |
| `mc §7 Account · Card` | `cardrow` |
| no text | `base`, `screen-shell`, `fonts` |

### 7.0 Account, plan and limits (7.1) (`design/account-plan.html`)

| Zone (key) | Component |
|---|---|
| `mc §7 Account (7.0), Plan (7.1), Data (7.2), Profile (7.3) · Account nav` | `screen-head` |
| `mc §7 Plan (7.1) · Head` | `screen-head` |
| `mc §7 Account (7.0), Plan (7.1), Data (7.2), Profile (7.3) · Account nav` | `account-shell` |
| `mc §7 Plan (7.1) · Section` | `account-shell` |
| `mc §7 Plan (7.1) · Section` | `account-row` |
| `mc §7 Plan (7.1) · Body` | `account-row` |
| `mc §7 Plan (7.1) · Limit labels` | `provlist` |
| `mc §7 Plan (7.1) · Limit values` | `provlist` |
| `mc §7 Plan (7.1) · Meter label` | `one-off` |
| `mc §7 Plan (7.1) · Action bar` | `button` |
| `mc §7 Plan (7.1) · Body` | `section-note` |
| no text | `actionbar`, `base`, `screen-shell`, `fonts` |

### 7.0 Account, data and privacy (7.2) (`design/account-data.html`)

| Zone (key) | Component |
|---|---|
| `mc §7 Account (7.0), Plan (7.1), Data (7.2), Profile (7.3) · Account nav` | `screen-head` |
| `mc §7 Data (7.2) · Head` | `screen-head` |
| `mc §7 Account (7.0), Plan (7.1), Data (7.2), Profile (7.3) · Account nav` | `account-shell` |
| `mc §7 Data (7.2) · Row` | `account-row` |
| `mc §7 Data (7.2) · Section` | `account-shell` |
| `mc §7 Data (7.2) · Row` | `button` |
| `mc §7 Data (7.2) · Link` | `account-shell` |
| `mc §7 Data (7.2) · Link` | `link` |
| `mc §7 Data (7.2) · Action bar` | `button` |
| no text | `actionbar`, `base`, `checkbox`, `screen-shell`, `fonts` |

### 7.0 Account, profile (7.3) (`design/account-profile.html`)

| Zone (key) | Component |
|---|---|
| `mc §7 Profile (7.3) · Head` | `screen-head` |
| `mc §7 Account (7.0), Plan (7.1), Data (7.2), Profile (7.3) · Account nav` | `account-shell` |
| `mc §7 Profile (7.3) · Fields` | `field-label` |
| `mc §7 Profile (7.3) · Actions` | `button` |
| no text | `actionbar`, `base`, `field`, `form`, `input`, `screen-shell`, `fonts` |

### 8.0 404 not found, 404 (`design/404.html`)

| Zone (key) | Component |
|---|---|
| `mc §8 404 (8.0) · State` | `state` |
| `mc §8 404 (8.0) · State` | `button` |
| no text | `base`, `iconslot`, `screen-shell`, `fonts` |

### 8.1 500 server error, 500 (`design/500.html`)

| Zone (key) | Component |
|---|---|
| `mc §8 500 (8.1) · State` | `state` |
| `mc §8 500 (8.1) · State` | `button` |
| no text | `base`, `iconslot`, `public-doc`, `screen-shell`, `fonts` |

### 8.2 Maintenance (503), 503 (`design/maintenance.html`)

| Zone (key) | Component |
|---|---|
| `mc §8 Maintenance (8.2) · State` | `state` |
| `mc §8 Maintenance (8.2) · Notice` | `notice` |
| `mc §8 Maintenance (8.2) · State` | `button` |
| no text | `base`, `iconslot`, `public-doc`, `screen-shell`, `fonts` |

### 8.3 Cookie consent, banner, first visit (`design/cookie-consent.html`)

| Zone (key) | Component |
|---|---|
| `mc §8 Cookie consent (8.3) · Banner` | `consent` |
| `mc §8 Cookie consent (8.3) · Banner, settings` | `link` |
| `mc §8 Cookie consent (8.3) · Banner` | `button` |
| `mc §0 Home (0.0) · Hero` | `public-doc` |
| `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer brand` | `marketing-shell` |
| **not found in microcopy.md** | `marketing-shell` |
| `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer column links` | `button` |
| `mc §0 Home (0.0) · Hero` | `marketing-shell` |
| `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer brand` | `one-off` |
| `mc §0 Home (0.0) · Problem` | `one-off` |
| `mc §0 Home (0.0) · How it works` | `marketing-shell` |
| `mc §0 Home (0.0) · How it works` | `step-card` |
| `mc §0 Home (0.0) · Example brief` | `button` |
| `mc §0 Home (0.0) · Example brief` | `marketing-shell` |
| `mc §0 Home (0.0) · Trust strip` | `marketing-shell` |
| `mc §0 Home (0.0) · Trust strip` | `one-off` |
| `mc §A · App footer` | `one-off` |
| `mc §0 Home (0.0) · Pricing` | `marketing-shell` |
| `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer column links` | `tier-card` |
| `mc §0 Home (0.0) · Pricing` | `tier-card` |
| `mc §B Auth (log in / sign up / reset and their states) · Public bar` | `tier-card` |
| `mc §0 Home (0.0) · Pricing` | `button` |
| `mc §0 Home (0.0) · Questions` | `marketing-shell` |
| `mc §0 Home (0.0) · Questions` | `one-off` |
| `mc §0 Home (0.0) · Data links` | `marketing-shell` |
| `mc §8 Cookie consent (8.3) · Banner, settings` | `one-off` |
| `mc §0 Home (0.0) · Data links` | `one-off` |
| `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer column links` | `one-off` |
| no text | `base`, `screen-shell`, `fonts` |

### 8.3 Cookie consent, cookie settings (`design/cookie-consent-manage.html`)

| Zone (key) | Component |
|---|---|
| `mc §8 Cookie consent (8.3) · Settings` | `consent` |
| `mc §8 Cookie consent (8.3) · Banner, settings` | `link` |
| `mc §8 Cookie consent (8.3) · Settings` | `account-row` |
| `mc §8 Cookie consent (8.3) · Banner` | `button` |
| `mc §8 Cookie consent (8.3) · Settings` | `button` |
| `mc §0 Home (0.0) · Hero` | `public-doc` |
| `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer brand` | `marketing-shell` |
| **not found in microcopy.md** | `marketing-shell` |
| `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer column links` | `button` |
| `mc §0 Home (0.0) · Hero` | `marketing-shell` |
| `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer brand` | `one-off` |
| `mc §0 Home (0.0) · Problem` | `one-off` |
| `mc §0 Home (0.0) · How it works` | `marketing-shell` |
| `mc §0 Home (0.0) · How it works` | `step-card` |
| `mc §0 Home (0.0) · Example brief` | `button` |
| `mc §0 Home (0.0) · Example brief` | `marketing-shell` |
| `mc §0 Home (0.0) · Trust strip` | `marketing-shell` |
| `mc §0 Home (0.0) · Trust strip` | `one-off` |
| `mc §A · App footer` | `one-off` |
| `mc §0 Home (0.0) · Pricing` | `marketing-shell` |
| `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer column links` | `tier-card` |
| `mc §0 Home (0.0) · Pricing` | `tier-card` |
| `mc §B Auth (log in / sign up / reset and their states) · Public bar` | `tier-card` |
| `mc §0 Home (0.0) · Pricing` | `button` |
| `mc §0 Home (0.0) · Questions` | `marketing-shell` |
| `mc §0 Home (0.0) · Questions` | `one-off` |
| `mc §0 Home (0.0) · Data links` | `marketing-shell` |
| `mc §8 Cookie consent (8.3) · Banner, settings` | `one-off` |
| `mc §0 Home (0.0) · Data links` | `one-off` |
| `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer column links` | `one-off` |
| no text | `base`, `checkbox`, `screen-shell`, `fonts` |

### 8.4 Toast / notification, source connected (`design/toast.html`)

| Zone (key) | Component |
|---|---|
| `mc §8 404 (8.0) · State` | `screen-head` |
| `mc §2 Synthesis · Head` | `screen-head` |
| `mc §2 Synthesis · Theme card` | `scope` |
| `mc §2 Loading (2.2) · Scope` | `scope` |
| `mc §2 Loading (2.2) · Steps` | `phase-strip` |
| `mc §8 Toast (8.4) · Source connected` | `toast` |
| `mc §8 Toast (8.4) · Close` | `base` |
| no text | `button`, `screen-shell`, `skeleton`, `skeleton-card`, `fonts` |

### 8.4 Toast / notification, link copied (`design/toast-link-copied.html`)

| Zone (key) | Component |
|---|---|
| `mc §2 Synthesis · Head` | `phase-strip` |
| `mc §B Shared brief · Public bar` | `phase-strip` |
| `mc §6 Build (6.1), Thin-warning (6.2), Share-link (6.3), Share-link loading · Phase strip` | `phase-strip` |
| `mc §6 Share-link (6.3) · Dialog` | `dialog` |
| `mc §8 Toast (8.4) · Link copied` | `button` |
| `mc §6 Share-link (6.3) · Dialog` | `screen-head` |
| `mc §6 Share-link (6.3) · Action` | `base`, `button` |
| `mc §6 Share-link (6.3) · Action` | `button` |
| `mc §8 Toast (8.4) · Link copied` | `toast` |
| `mc §8 Toast (8.4) · Close` | `base` |
| `mc §6 Share-link (6.3) · Field` | `input` |
| no text | `one-off`, `screen-shell`, `fonts` |

### 9.0 Privacy policy, policy (`design/privacy.html`)

| Zone (key) | Component |
|---|---|
| `mc §9 Terms (9.1) · Related` | `breadcrumb` |
| `mc §9 Terms (9.1) · Related` | `legal-doc` |
| `mc §9 Terms (9.1) · Head` | `legal-doc` |
| `mc §9 Privacy (9.0), Terms (9.1), Security (9.2) · Related` | `legal-doc` |
| `mc §9 Privacy (9.0), Terms (9.1), Security (9.2) · Crumb` | `breadcrumb` |
| `mc §9 Privacy (9.0), Terms (9.1), Security (9.2) · TOC` | `legal-toc` |
| no text | `base`, `marketing-shell`, `public-doc`, `screen-shell`, `fonts` |

### 9.1 Terms of service, terms (`design/terms.html`)

| Zone (key) | Component |
|---|---|
| `mc §9 Terms (9.1) · Related` | `breadcrumb` |
| `mc §9 Terms (9.1) · Head` | `breadcrumb` |
| `mc §9 Terms (9.1) · Head` | `legal-doc` |
| `mc §9 Privacy (9.0), Terms (9.1), Security (9.2) · Related` | `legal-doc` |
| `mc §9 Terms (9.1) · Related` | `legal-doc` |
| `mc §9 Privacy (9.0), Terms (9.1), Security (9.2) · Crumb` | `breadcrumb` |
| `mc §9 Privacy (9.0), Terms (9.1), Security (9.2) · TOC` | `legal-toc` |
| no text | `base`, `marketing-shell`, `public-doc`, `screen-shell`, `fonts` |

### 9.2 Security / GDPR, security (`design/security.html`)

| Zone (key) | Component |
|---|---|
| `mc §9 Terms (9.1) · Related` | `breadcrumb` |
| `mc §9 Terms (9.1) · Related` | `legal-doc` |
| `mc §9 Terms (9.1) · Head` | `legal-doc` |
| `mc §9 Privacy (9.0), Terms (9.1), Security (9.2) · Related` | `legal-doc` |
| `mc §9 Security (9.2) · Related` | `legal-doc` |
| `mc §9 Privacy (9.0), Terms (9.1), Security (9.2) · Crumb` | `breadcrumb` |
| `mc §9 Privacy (9.0), Terms (9.1), Security (9.2) · TOC` | `legal-toc` |
| no text | `base`, `marketing-shell`, `public-doc`, `screen-shell`, `fonts` |

## 5. What moves if a token changes

The inversion of sections 3 and 4: a token stands on a page when a component on that page reads it, or reads a token
that points at it in `tokens.css` (a semantic role and the primitive behind it, in either theme). "Through" names the
tokens a component reads to reach it.

| Token | Level | Reached | Pages |
|---|---|---|---|
| `--amber-400` | primitive | through `--line-warning-strong` `--text-warning` | 22: auth-reset-expired, auth-sso-error, briefs, build-brief-thin-warning, build-brief, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, shared-brief, sources-sync-error, sources, synthesis, theme-error, theme-loading, theme-low-signal, theme |
| `--amber-700` | primitive | through `--line-warning-strong` `--text-warning` | 22: auth-reset-expired, auth-sso-error, briefs, build-brief-thin-warning, build-brief, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, shared-brief, sources-sync-error, sources, synthesis, theme-error, theme-loading, theme-low-signal, theme |
| `--amber-a10` | primitive | through `--bg-warning` | 22: auth-reset-expired, auth-sso-error, briefs, build-brief-thin-warning, build-brief, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, shared-brief, sources-sync-error, sources, synthesis, theme-error, theme-loading, theme-low-signal, theme |
| `--amber-a12` | primitive | through `--bg-warning` | 22: auth-reset-expired, auth-sso-error, briefs, build-brief-thin-warning, build-brief, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, shared-brief, sources-sync-error, sources, synthesis, theme-error, theme-loading, theme-low-signal, theme |
| `--amber-a32` | primitive | through `--line-warning` | 16: briefs, build-brief-thin-warning, build-brief, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, shared-brief, sources-sync-error, sources, synthesis, theme-error, theme-loading, theme-low-signal, theme |
| `--amber-a35` | primitive | through `--line-warning` | 16: briefs, build-brief-thin-warning, build-brief, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, shared-brief, sources-sync-error, sources, synthesis, theme-error, theme-loading, theme-low-signal, theme |
| `--bg-action` | semantic, light pair | direct | 42: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--bg-action-hover` | semantic, light pair | direct | 40: 404, 500, account-data, account-plan, account-profile, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--bg-danger` | semantic, light pair | direct | 10: auth-reset-expired, auth-sso-error, build-brief-thin-warning, connect-csv-unmapped-error, connect-csv, connect-intercom, evidence-redacted, maintenance, sources-sync-error, theme-low-signal |
| `--bg-evidence` | semantic, light pair | direct | 5: evidence-redacted, evidence, shared-brief, theme-low-signal, theme |
| `--bg-hover` | semantic, light pair | direct | 41: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--bg-page` | semantic, light pair | direct | all 46 |
| `--bg-raised` | semantic, light pair | direct | all 46 |
| `--bg-surface` | semantic, light pair | direct | all 46 |
| `--bg-warning` | semantic, light pair | direct | 22: auth-reset-expired, auth-sso-error, briefs, build-brief-thin-warning, build-brief, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, shared-brief, sources-sync-error, sources, synthesis, theme-error, theme-loading, theme-low-signal, theme |
| `--black-a12` | primitive | through `--shadow-sheet` | 4: share-link-loading, share-link, toast-link-copied, toast |
| `--black-a40` | primitive | through `--shadow-sheet` | 4: share-link-loading, share-link, toast-link-copied, toast |
| `--bp-shell-wide` | primitive | as the literal of an `@media` in `app-header` and `bottom-tabs` and `toast` (a media query cannot read `var()`) | all 46 |
| `--container-page` | primitive | direct | all 46 |
| `--container-text` | primitive | direct | 42: 500, account-plan, account-profile, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--cyan-300` | primitive | through `--bg-action-hover` | 40: 404, 500, account-data, account-plan, account-profile, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--cyan-400` | primitive | through `--bg-action` `--line-focus` `--text-accent` `--text-evidence` | all 46 |
| `--cyan-700` | primitive | through `--bg-action` `--line-focus` `--text-accent` `--text-evidence` | all 46 |
| `--cyan-800` | primitive | through `--bg-action-hover` | 40: 404, 500, account-data, account-plan, account-profile, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--cyan-a10` | primitive | through `--bg-evidence` | 5: evidence-redacted, evidence, shared-brief, theme-low-signal, theme |
| `--cyan-a12` | primitive | through `--bg-evidence` | 5: evidence-redacted, evidence, shared-brief, theme-low-signal, theme |
| `--cyan-a30` | primitive | through `--line-evidence` | 5: evidence-redacted, evidence, shared-brief, theme-low-signal, theme |
| `--cyan-a35` | primitive | through `--line-evidence` | 5: evidence-redacted, evidence, shared-brief, theme-low-signal, theme |
| `--dur-base` | primitive, less motion | direct | all 46 |
| `--dur-fast` | primitive, less motion | direct | all 46 |
| `--ease-enter` | primitive | direct | all 46 |
| `--ease-exit` | primitive | direct | 5: build-brief-thin-warning, build-brief, synthesis, toast-link-copied, toast |
| `--ease-loop` | primitive | direct | 4: share-link-loading, synthesis-loading, theme-loading, toast |
| `--ease-standard` | primitive | direct | all 46 |
| `--font-mono` | primitive | direct | all 46 |
| `--font-ui` | primitive | direct | all 46 |
| `--grey-000` | primitive | through `--bg-page` `--text-on-action` | all 46 |
| `--grey-025` | primitive | through `--bg-hover` `--bg-surface` | all 46 |
| `--grey-050` | primitive | through `--step-current-line` `--text-primary` | all 46 |
| `--grey-075` | primitive | through `--bg-raised` | all 46 |
| `--grey-150` | primitive | through `--line-hairline` | all 46 |
| `--grey-350` | primitive | through `--line-strong` `--tier-mark` | 16: account-plan, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link, theme-low-signal, theme, toast-link-copied |
| `--grey-400` | primitive | through `--line-hover` `--text-secondary` | all 46 |
| `--grey-450` | primitive | through `--line-control` | 42: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--grey-550` | primitive | through `--line-hover` `--text-secondary` | all 46 |
| `--grey-600` | primitive | through `--line-control` | 42: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--grey-700` | primitive | through `--line-strong` `--tier-mark` | 16: account-plan, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link, theme-low-signal, theme, toast-link-copied |
| `--grey-800` | primitive | through `--line-hairline` | all 46 |
| `--grey-850` | primitive | through `--bg-raised` | all 46 |
| `--grey-900` | primitive | through `--bg-hover` `--bg-surface` | all 46 |
| `--grey-950` | primitive | through `--bg-page` `--step-current-line` `--text-on-action` `--text-primary` | all 46 |
| `--grid-col-min` | primitive | direct | 3: sources-empty, sources-sync-error, sources |
| `--grid-gap` | primitive | direct | 3: sources-empty, sources-sync-error, sources |
| `--gutter-page` | primitive | direct | all 46 |
| `--layer-shell` | primitive | direct | all 46 |
| `--leading-body` | primitive | direct | 40: 404, 500, account-plan, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, index, maintenance, privacy, security, share-link-loading, share-link, sources-empty, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--leading-loose` | primitive | direct | 17: 500, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, shared-brief, terms |
| `--leading-tight` | primitive | direct | 15: 500, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, cookie-consent-manage, cookie-consent, index, maintenance, privacy, security, shared-brief, terms |
| `--line-control` | semantic, light pair | direct | 42: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--line-danger` | semantic, light pair | direct | 10: auth-reset-expired, auth-sso-error, build-brief-thin-warning, connect-csv-unmapped-error, connect-csv, connect-intercom, evidence-redacted, maintenance, sources-sync-error, theme-low-signal |
| `--line-evidence` | semantic, light pair | direct | 5: evidence-redacted, evidence, shared-brief, theme-low-signal, theme |
| `--line-focus` | semantic, light pair | direct | all 46 |
| `--line-hairline` | semantic, light pair | direct | all 46 |
| `--line-hover` | semantic, light pair | direct | 40: 404, 500, account-data, account-plan, account-profile, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--line-strong` | semantic, light pair | direct | 16: account-plan, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link, theme-low-signal, theme, toast-link-copied |
| `--line-warning` | semantic, light pair | direct | 16: briefs, build-brief-thin-warning, build-brief, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, shared-brief, sources-sync-error, sources, synthesis, theme-error, theme-loading, theme-low-signal, theme |
| `--line-warning-strong` | semantic, light pair | direct | 11: auth-reset-expired, auth-sso-error, build-brief-thin-warning, connect-csv-unmapped-error, connect-csv, connect-intercom, evidence-redacted, maintenance, sources-sync-error, sources, theme-low-signal |
| `--loop-period` | primitive | direct | 4: share-link-loading, synthesis-loading, theme-loading, toast |
| `--move-md` | primitive, less motion | direct | all 46 |
| `--opacity-disabled` | semantic, light pair | direct | 40: 404, 500, account-data, account-plan, account-profile, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--radius-lg` | primitive | direct | 9: auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, share-link-loading, share-link, toast-link-copied |
| `--radius-md` | primitive | direct | all 46 |
| `--radius-pill` | primitive | direct | 36: 404, 500, account-data, account-plan, account-profile, account, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--radius-sm` | primitive | direct | all 46 |
| `--red-300` | primitive | through `--text-danger` | 7: account-profile, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth |
| `--red-400` | primitive | through `--line-danger` | 10: auth-reset-expired, auth-sso-error, build-brief-thin-warning, connect-csv-unmapped-error, connect-csv, connect-intercom, evidence-redacted, maintenance, sources-sync-error, theme-low-signal |
| `--red-700` | primitive | through `--line-danger` `--text-danger` | 15: account-profile, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, build-brief-thin-warning, connect-csv-unmapped-error, connect-csv, connect-intercom, evidence-redacted, maintenance, sources-sync-error, theme-low-signal |
| `--red-a10` | primitive | through `--bg-danger` | 10: auth-reset-expired, auth-sso-error, build-brief-thin-warning, connect-csv-unmapped-error, connect-csv, connect-intercom, evidence-redacted, maintenance, sources-sync-error, theme-low-signal |
| `--red-a12` | primitive | through `--bg-danger` | 10: auth-reset-expired, auth-sso-error, build-brief-thin-warning, connect-csv-unmapped-error, connect-csv, connect-intercom, evidence-redacted, maintenance, sources-sync-error, theme-low-signal |
| `--ring-offset` | primitive | direct | all 46 |
| `--ring-offset-wide` | primitive | direct | 14: account-profile, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, share-link, toast-link-copied |
| `--ring-width` | primitive | direct | all 46 |
| `--shadow-dark` | primitive | through `--shadow-sheet` | 4: share-link-loading, share-link, toast-link-copied, toast |
| `--shadow-light` | primitive | through `--shadow-sheet` | 4: share-link-loading, share-link, toast-link-copied, toast |
| `--shadow-sheet` | semantic, light pair | direct | 4: share-link-loading, share-link, toast-link-copied, toast |
| `--size-bar` | primitive | direct | all 46 |
| `--size-check` | primitive | direct | 13: account-data, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, cookie-consent-manage, evidence-redacted, evidence, shared-brief, synthesis, theme-low-signal, theme |
| `--size-tabs` | primitive | direct | 31: 404, account-data, account-plan, account-profile, account, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, evidence-redacted, evidence, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--size-target` | primitive | direct | all 46 |
| `--space-1` | primitive | direct | 37: account-data, account-plan, account-profile, account, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, evidence-redacted, evidence, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--space-10` | primitive | direct | 26: 500, account-plan, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, index, maintenance, privacy, security, share-link, shared-brief, terms, theme-low-signal, theme, toast-link-copied |
| `--space-12` | primitive | direct | 23: account-plan, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, index, privacy, security, share-link, terms, theme-low-signal, theme, toast-link-copied |
| `--space-2` | primitive | direct | all 46 |
| `--space-3` | primitive | direct | all 46 |
| `--space-4` | primitive | direct; through `--grid-gap` | all 46 |
| `--space-5` | primitive | direct | all 46 |
| `--space-6` | primitive | direct | all 46 |
| `--space-7` | primitive | direct | all 46 |
| `--space-8` | primitive | direct | all 46 |
| `--space-9` | primitive | direct | all 46 |
| `--step-current-line` | semantic, light pair | direct | 11: build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, share-link-loading, share-link, synthesis-empty, synthesis-loading, toast-link-copied, toast |
| `--text-accent` | semantic, light pair | direct | all 46 |
| `--text-danger` | semantic, light pair | direct | 7: account-profile, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth |
| `--text-evidence` | semantic, light pair | direct | 5: evidence-redacted, evidence, shared-brief, theme-low-signal, theme |
| `--text-on-action` | semantic, light pair | direct | 41: 404, 500, account-data, account-plan, account-profile, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--text-primary` | semantic, light pair | direct | all 46 |
| `--text-secondary` | semantic, light pair | direct | all 46 |
| `--text-warning` | semantic, light pair | direct | 16: briefs, build-brief-thin-warning, build-brief, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, shared-brief, sources-sync-error, sources, synthesis, theme-error, theme-loading, theme-low-signal, theme |
| `--tier-mark` | semantic, light pair | direct | 3: cookie-consent-manage, cookie-consent, index |
| `--tracking-body` | primitive | direct | all 46 |
| `--tracking-caps` | primitive | direct | 38: 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, terms, theme-loading, theme-low-signal, theme, toast-link-copied |
| `--tracking-display` | primitive | direct | 15: 500, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, cookie-consent-manage, cookie-consent, index, maintenance, privacy, security, shared-brief, terms |
| `--tracking-head` | primitive | direct | 44: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--tracking-title` | primitive | direct | 18: 500, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, cookie-consent-manage, cookie-consent, index, maintenance, privacy, security, share-link-loading, share-link, shared-brief, terms, toast-link-copied |
| `--type-2xl` | primitive | direct | 15: 500, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, cookie-consent-manage, cookie-consent, index, maintenance, privacy, security, shared-brief, terms |
| `--type-2xs` | primitive | direct | all 46 |
| `--type-3xl` | primitive | direct | 6: cookie-consent-manage, cookie-consent, index, privacy, security, terms |
| `--type-3xs` | primitive | direct | 43: 404, account-data, account-plan, account-profile, account, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, privacy, security, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--type-base` | primitive | direct | all 46 |
| `--type-lead` | primitive | direct | 6: cookie-consent-manage, cookie-consent, index, privacy, security, terms |
| `--type-legal` | primitive | direct | 3: privacy, security, terms |
| `--type-lg` | primitive | direct | 18: 500, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, cookie-consent-manage, cookie-consent, index, maintenance, privacy, security, share-link-loading, share-link, shared-brief, terms, toast-link-copied |
| `--type-md` | primitive | direct | 44: 404, 500, account-data, account-plan, account-profile, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--type-sm` | primitive | direct | all 46 |
| `--type-xl` | primitive | direct | 41: account-data, account-plan, account-profile, account, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, privacy, security, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--type-xs` | primitive | direct | all 46 |
| `--weight-medium` | primitive | direct | all 46 |
| `--weight-regular` | primitive | direct | 40: 404, 500, account-data, account-plan, account-profile, auth-error, auth-reset-expired, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--weight-strong` | primitive | direct | all 46 |

## 6. Idle control

| Check | Count | Items |
|---|--:|---|
| Token in `tokens.css` that no chain reaches | 0 | none |
| File of the system worn on no page | 0 | none; the Stage 12 census (`design/kit/docs/census.md`, list 3) found none either |
| Screen of `design/_nav.js` missing from the coverage map (`design/overview.html#coverage`) | 0 | none |
| Token read by no `var()`, only as the literal of an `@media` | 1 | `--bp-shell-wide`: counted as reached, by the rule in `tokens.css` |
| Visible control whose only system class around it is the page frame | 0 | none (controls read at 1280: 515) |
| Text run found in no row of `microcopy.md` nor in the 0.0 IA node | 14 | |
| Short or numeric run (a count, a rank) with no row of its own, read as data of its component's zone | 66 | not a zone of its own: `[UGC]` counts in the row of the zone around it |
| `var()` read in the system and declared nowhere | 0 | none |

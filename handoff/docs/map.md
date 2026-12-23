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
- **Not tokens:** `--dock`, `--frame-inset`, `--thread`, `--thread-ink`, `--band`, `--spine`, `--at`, `--p` are custom properties a component declares and reads itself
  (`--frame-inset` is the page frame, declared by `screen-shell` on `.app`).

## 1. Roll call

Screens in `design/_nav.js`: **22 = in the map 22 (51 pages with their states) + deliberately not 0**.

| Screen | Why it is not in the map |
|---|---|

## 2. Global rows

The text of the shell lives in sections A and B of `microcopy.md`, which have no column of screens by construction: it
stands on every page that carries the shell. One row each, not one per page.

| Zone | Component | Pages | Keys |
|---|---|---|---|
| global | `app-header` | all 51 | `mc §A · App header`; `mc §A · App header nav` |
| global | `bottom-tabs` | 33: 404, account-data, account-plan, account-profile, account, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, evidence-redacted, evidence, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast | `mc §A · Bottom tabs` |
| global | `app-footer` | 35: 404, 500, account-data, account-plan, account-profile, account, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, evidence-redacted, evidence, maintenance, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast | `mc §3 Empty (3.4) · Footer`; `mc §A · App footer`; `mc §B 500 · Footer`; `mc §B Maintenance · Footer` |
| global | `site-footer` | 15: auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, cookie-consent-manage, cookie-consent, index, privacy, security, terms | `mc §B Auth (all, compact footer) · Footer`; `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer brand`; `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer column head`; `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer column links`; `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer legal row`; `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer links` |
| global | `public-bar` | 18: 500, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, cookie-consent-manage, cookie-consent, index, maintenance, privacy, security, shared-brief, terms | `mc §0 Home (0.0) · Pricing`; `mc §5 Evidence · Raw quote`; `mc §B 500 / Maintenance · Public bar`; `mc §B Auth (log in / sign up / reset and their states) · Public bar`; `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer column head`; `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer column links`; `mc §B Privacy (9.0) · Public bar`; `mc §B Security (9.2) · Public bar`; `mc §B Shared brief · Public bar`; `mc §B Terms (9.1) · Public bar` |
| global, outside the product | the stage panel (`ds-panel`), rendered by `design/_nav.js`, styled by `design/_panel.css` | all 51 | none: prototype chrome on `--pf-*`, never in the system and never in `microcopy.md` |

## 3. Component to tokens

Every file of `design/system/` a page wears, with the tokens it reads directly. Level: 1 atom, 2 molecule, 3 organism
(`design/kit/_nav.js`); "frame" is the page frame (`base.css`, `one-off.css`, `fonts.css`).

| Component | File | Level | Pages | Tokens read |
|---|---|---|--:|---|
| `account-row` | `design/system/components/account-row.css` | 2 | 3 | `--bg-surface` `--line-hairline` `--radius-md` `--space-1` `--space-2` `--space-5` `--space-7` `--space-8` `--text-primary` `--text-secondary` `--type-md` `--type-xs` `--weight-strong` |
| `account-shell` | `design/system/components/account-shell.css` | 3 | 4 | `--bg-decision` `--bg-hover` `--bg-surface` `--container-text` `--dur-fast` `--ease-standard` `--font-display` `--line-hairline` `--radius-lg` `--radius-md` `--size-target` `--space-1` `--space-10` `--space-2` `--space-3` `--space-4` `--space-6` `--space-7` `--space-8` `--space-9` `--text-accent` `--text-on-decision` `--text-primary` `--text-secondary` `--tracking-display` `--tracking-head` `--type-3xs` `--type-base` `--type-lg` `--type-xl` `--type-xs` `--weight-strong` |
| `actionbar` | `design/system/components/actionbar.css` | 2 | 9 | `--bg-page` `--line-hairline` `--space-4` `--space-6` `--space-8` `--text-secondary` `--type-xs` |
| `app-footer` | `design/system/components/app-footer.css` | 3 | 35 | `--line-hairline` `--space-6` `--space-9` `--text-secondary` `--type-2xs` |
| `app-header` | `design/system/components/app-header.css` | 3 | 51 | `--bg-page` `--dur-fast` `--ease-standard` `--font-display` `--layer-shell` `--line-hairline` `--size-bar` `--size-target` `--space-6` `--space-9` `--text-accent` `--text-primary` `--type-base` `--weight-strong` |
| `auth-card` | `design/system/components/auth-card.css` | 2 | 18 | `--bg-page` `--bg-surface` `--container-page` `--gutter-page` `--leading-body` `--line-hairline` `--radius-lg` `--radius-md` `--shadow-lift` `--space-1` `--space-12` `--space-3` `--space-4` `--space-6` `--space-7` `--space-8` `--text-primary` `--text-secondary` `--tracking-title` `--type-3xs` `--type-xl` `--type-xs` `--weight-medium` `--weight-strong` |
| `avatar` | `design/system/components/avatar.css` | 1 | 33 | `--bg-selected` `--bg-surface` `--line-hairline` `--radius-pill` `--text-primary` `--type-3xs` `--type-md` `--weight-strong` |
| `bottom-tabs` | `design/system/components/bottom-tabs.css` | 3 | 33 | `--bg-surface` `--line-hairline` `--size-tabs` `--space-3` `--text-accent` `--text-secondary` `--type-3xs` `--weight-strong` |
| `breadcrumb` | `design/system/components/breadcrumb.css` | 2 | 51 | `--dur-fast` `--ease-standard` `--gutter-page` `--size-target` `--space-1` `--space-2` `--text-primary` `--text-secondary` `--type-xs` |
| `brief-row` | `design/system/components/brief-row.css` | 2 | 1 | `--bg-hover` `--bg-surface` `--dur-fast` `--ease-standard` `--font-display` `--line-hairline` `--radius-md` `--space-2` `--space-3` `--space-5` `--space-7` `--space-8` `--text-primary` `--text-secondary` `--tracking-head` `--type-lg` `--type-xs` `--weight-strong` |
| `bundle` | `design/system/components/bundle.css` | 1 | 42 | `--font-display` `--line-strong` `--line-thread-1` `--line-thread-2` `--line-thread-3` `--line-thread-4` `--line-thread-5` `--line-thread-6` `--text-primary` `--text-secondary` `--text-thread-1` `--text-thread-2` `--text-thread-3` `--text-thread-4` `--text-thread-5` `--text-thread-6` `--thread-width` `--tracking-display` `--type-xl` `--type-xs` `--weight-strong` |
| `button` | `design/system/components/button.css` | 1 | 45 | `--bg-action` `--bg-action-hover` `--bg-danger` `--bg-hover` `--dur-fast` `--ease-standard` `--line-control` `--line-danger` `--line-hover` `--opacity-disabled` `--radius-md` `--size-target` `--space-3` `--space-8` `--text-danger` `--text-on-action` `--text-primary` `--text-secondary` `--type-base` `--type-md` `--type-sm` `--weight-strong` |
| `checkbox` | `design/system/components/checkbox.css` | 1 | 6 | `--bg-action` `--bg-surface` `--dur-fast` `--ease-standard` `--line-control` `--line-hover` `--opacity-disabled` `--radius-sm` `--size-check` `--text-on-action` |
| `chip` | `design/system/components/chip.css` | 1 | 6 | `--bg-action` `--bg-surface` `--dur-fast` `--ease-standard` `--line-control` `--line-hover` `--opacity-disabled` `--radius-md` `--size-target` `--space-2` `--space-5` `--text-on-action` `--text-primary` `--text-secondary` `--type-3xs` `--type-xs` `--weight-strong` |
| `citation` | `design/system/components/citation.css` | 1 | 5 | `--dur-fast` `--ease-standard` `--line-control` `--radius-sm` `--space-2` `--space-3` `--text-evidence` `--text-on-action` `--text-primary` `--type-3xs` `--type-xs` `--weight-strong` |
| `claim` | `design/system/components/claim.css` | 2 | 3 | `--bg-selected` `--bg-surface` `--dur-fast` `--ease-standard` `--line-hairline` `--radius-md` `--space-1` `--space-2` `--space-4` `--space-6` `--space-8` `--text-primary` `--type-md` `--weight-medium` |
| `composer-row` | `design/system/components/composer-row.css` | 2 | 2 | `--bg-surface` `--line-hairline` `--radius-md` `--space-1` `--space-2` `--space-3` `--space-5` `--space-6` `--text-primary` `--text-secondary` `--type-2xs` `--type-md` `--weight-strong` |
| `confidence` | `design/system/components/confidence.css` | 1 | 10 | `--font-ui` `--radius-sm` `--space-1` `--space-3` `--text-primary` `--text-secondary` `--text-warning` `--type-3xs` `--type-xs` `--weight-strong` |
| `consent` | `design/system/components/consent.css` | 3 | 2 | `--bg-raised` `--container-text` `--gutter-page` `--layer-shell` `--leading-body` `--line-hairline` `--radius-lg` `--shadow-sheet` `--space-3` `--space-4` `--space-7` `--space-9` `--text-primary` `--text-secondary` `--tracking-title` `--type-lg` `--type-xs` `--weight-strong` |
| `dialog` | `design/system/components/dialog.css` | 3 | 6 | `--bg-decision` `--bg-page` `--bg-raised` `--leading-body` `--line-hairline` `--radius-lg` `--shadow-sheet` `--space-10` `--space-12` `--space-4` `--space-6` `--space-7` `--space-8` `--text-on-decision` `--text-primary` `--text-secondary` `--tracking-title` `--type-sm` `--type-xl` `--weight-strong` |
| `drag` | `design/system/components/drag.css` | 1 | 2 | `--size-check` `--size-target` `--text-secondary` `--type-xs` |
| `field-label` | `design/system/components/field-label.css` | 1 | 14 | `--dur-fast` `--ease-standard` `--size-target` `--space-2` `--space-5` `--text-primary` `--text-secondary` `--type-3xs` |
| `field` | `design/system/components/field.css` | 2 | 13 | `--space-2` `--space-6` `--text-danger` `--type-3xs` |
| `form` | `design/system/components/form.css` | 3 | 9 | `--container-text` `--space-8` |
| `group-heading` | `design/system/components/group-heading.css` | 1 | 14 | `--font-ui` `--space-4` `--text-primary` `--type-base` `--weight-strong` |
| `iconslot` | `design/system/components/iconslot.css` | 1 | 4 | `--bg-selected` `--radius-md` `--radius-sm` `--text-evidence` |
| `input` | `design/system/components/input.css` | 1 | 19 | `--bg-surface` `--dur-fast` `--ease-standard` `--font-display` `--line-control` `--line-hover` `--opacity-disabled` `--radius-md` `--ring-offset-wide` `--size-target` `--space-2` `--space-4` `--space-5` `--space-7` `--text-primary` `--text-secondary` `--tracking-head` `--type-2xl` `--type-sm` `--type-xs` `--weight-strong` |
| `legal-doc` | `design/system/components/legal-doc.css` | 3 | 3 | `--container-text` `--leading-loose` `--leading-tight` `--line-hairline` `--size-target` `--space-12` `--space-2` `--space-3` `--space-4` `--space-5` `--space-6` `--space-7` `--space-8` `--space-9` `--text-primary` `--text-secondary` `--tracking-display` `--tracking-title` `--type-2xl` `--type-2xs` `--type-legal` `--type-lg` `--type-xs` `--weight-strong` |
| `legal-toc` | `design/system/components/legal-toc.css` | 2 | 3 | `--bg-surface` `--dur-fast` `--ease-standard` `--line-hairline` `--radius-md` `--size-target` `--space-2` `--space-4` `--space-6` `--space-7` `--space-8` `--text-primary` `--text-secondary` `--type-3xs` `--type-xs` `--weight-medium` |
| `link` | `design/system/components/link.css` | 1 | 15 | `--dur-fast` `--ease-standard` `--size-target` `--text-primary` `--text-secondary` `--type-3xs` |
| `marketing-shell` | `design/system/components/marketing-shell.css` | 3 | 15 | `--container-page` `--container-text` `--dur-base` `--dur-fast` `--dur-gather` `--ease-enter` `--ease-standard` `--opacity-untraced` `--size-target` `--space-10` `--space-12` `--space-4` `--space-6` `--space-7` `--space-9` `--text-primary` `--text-secondary` `--type-2xl` `--type-3xl` `--type-3xs` `--type-base` `--type-lead` `--type-md` `--type-sm` `--type-xs` `--weight-regular` `--weight-strong` |
| `notice` | `design/system/components/notice.css` | 2 | 25 | `--bg-danger` `--bg-surface` `--bg-warning` `--leading-body` `--line-control` `--line-danger` `--line-warning-strong` `--radius-md` `--space-12` `--space-5` `--space-6` `--space-7` `--space-9` `--text-primary` `--type-xs` `--weight-medium` `--weight-strong` |
| `panel` | `design/system/components/panel.css` | 3 | 2 | `--bg-surface` `--container-text` `--font-display` `--line-hairline` `--radius-lg` `--space-1` `--space-10` `--text-primary` `--tracking-head` `--type-lg` `--type-xs` `--weight-strong` |
| `phase-strip` | `design/system/components/phase-strip.css` | 2 | 11 | `--gutter-page` `--line-control` `--line-hairline` `--radius-pill` `--size-target` `--space-1` `--space-3` `--space-6` `--space-9` `--step-current-line` `--text-on-action` `--text-primary` `--text-secondary` `--type-3xs` `--type-xs` `--weight-strong` |
| `public-bar` | `design/system/components/public-bar.css` | 3 | 18 | `--bg-page` `--container-page` `--size-bar` `--size-target` `--space-1` `--space-5` `--space-6` `--space-9` `--text-primary` `--text-secondary` `--type-2xs` |
| `public-doc` | `design/system/components/public-doc.css` | 3 | 1 | `--bg-decision` `--bg-selected` `--bg-surface` `--font-display` `--font-ui` `--gutter-page` `--line-evidence` `--line-hairline` `--radius-lg` `--radius-sm` `--space-12` `--space-2` `--space-3` `--space-4` `--space-5` `--space-6` `--space-7` `--space-8` `--space-9` `--text-on-decision` `--text-primary` `--text-secondary` `--tracking-display` `--tracking-head` `--type-2xl` `--type-3xl` `--type-base` `--type-lead` `--type-lg` `--type-md` `--type-sm` `--type-xl` `--type-xs` `--weight-medium` `--weight-regular` `--weight-strong` |
| `rank` | `design/system/components/rank.css` | 1 | 4 | `--font-display` `--text-secondary` `--type-md` `--weight-strong` |
| `rawitem` | `design/system/components/rawitem.css` | 2 | 2 | `--bg-surface` `--container-text` `--line-hairline` `--radius-lg` `--space-4` `--space-5` `--space-8` `--text-primary` `--text-secondary` `--type-2xs` `--type-lg` |
| `scope` | `design/system/components/scope.css` | 1 | 12 | `--container-text` `--font-display` `--leading-body` `--line-hairline` `--line-strong` `--space-1` `--space-2` `--space-3` `--space-4` `--space-5` `--space-7` `--text-primary` `--text-secondary` `--type-xl` `--type-xs` `--weight-medium` `--weight-strong` |
| `screen-head` | `design/system/components/screen-head.css` | 2 | 31 | `--size-target` `--space-12` `--space-4` `--space-7` `--space-9` `--text-secondary` `--type-2xl` `--type-base` `--weight-strong` |
| `screen-shell` | `design/system/components/screen-shell.css` | 3 | 33 | `--bg-page` `--container-page` `--dur-base` `--dur-fast` `--ease-standard` `--gutter-page` `--size-tabs` `--space-6` `--space-9` `--text-primary` |
| `section-note` | `design/system/components/section-note.css` | 1 | 2 | `--container-text` `--space-4` `--text-secondary` `--type-xs` |
| `selbar` | `design/system/components/selbar.css` | 2 | 3 | `--bg-decision` `--bg-surface` `--dur-base` `--dur-flow` `--ease-enter` `--ease-exit` `--ease-standard` `--gutter-page` `--line-hairline` `--move-md` `--radius-lg` `--radius-md` `--shadow-sheet` `--size-bar` `--space-10` `--space-2` `--space-3` `--space-4` `--space-5` `--space-6` `--space-7` `--text-on-decision` `--text-secondary` `--tracking-display` `--type-sm` `--type-xl` `--type-xs` `--weight-strong` |
| `site-footer` | `design/system/components/site-footer.css` | 3 | 15 | `--bg-surface` `--font-ui` `--gutter-page` `--line-hairline` `--size-target` `--space-12` `--space-2` `--space-4` `--space-8` `--space-9` `--text-primary` `--text-secondary` `--type-2xs` `--type-3xs` `--type-xs` `--weight-medium` |
| `skeleton-card` | `design/system/components/skeleton-card.css` | 2 | 4 | `--bg-page` `--bg-surface` `--line-hairline` `--radius-md` `--radius-sm` `--space-2` `--space-3` `--space-6` `--space-7` `--space-8` |
| `skeleton` | `design/system/components/skeleton.css` | 1 | 4 | `--bg-page` `--ease-loop` `--line-hairline` `--loop-period` `--radius-sm` |
| `slot` | `design/system/components/slot.css` | 2 | 6 | `--line-control` `--radius-lg` `--space-2` `--space-8` `--text-secondary` `--tracking-head` `--type-lg` `--type-xs` `--weight-strong` |
| `snippet` | `design/system/components/snippet.css` | 2 | 2 | `--bg-hover` `--bg-selected` `--bg-surface` `--container-text` `--dur-fast` `--ease-standard` `--line-hairline` `--radius-md` `--size-bar` `--space-1` `--space-3` `--space-6` `--space-7` `--space-8` `--text-evidence` `--text-primary` `--text-secondary` `--type-md` `--type-xs` `--weight-strong` |
| `source-card` | `design/system/components/source-card.css` | 2 | 9 | `--bg-surface` `--font-display` `--grid-col-min` `--grid-gap` `--line-hairline` `--radius-lg` `--space-10` `--space-2` `--space-4` `--space-7` `--space-8` `--space-9` `--text-primary` `--text-secondary` `--tracking-head` `--type-2xs` `--type-lg` `--type-xs` `--weight-strong` |
| `source-row` | `design/system/components/source-row.css` | 2 | 7 | `--bg-hover` `--bg-surface` `--bg-warning` `--dur-fast` `--ease-standard` `--font-display` `--line-hairline` `--line-warning-strong` `--radius-lg` `--radius-md` `--radius-sm` `--space-1` `--space-2` `--space-3` `--space-4` `--space-5` `--space-7` `--space-8` `--space-9` `--text-primary` `--text-secondary` `--tracking-head` `--type-2xs` `--type-3xs` `--type-base` `--type-lg` `--weight-strong` |
| `state` | `design/system/components/state.css` | 3 | 5 | `--bg-surface` `--container-text` `--leading-body` `--line-hairline` `--radius-lg` `--space-10` `--space-12` `--space-3` `--space-4` `--space-5` `--text-primary` `--text-secondary` `--tracking-display` `--type-base` `--type-xl` `--weight-strong` |
| `step-card` | `design/system/components/step-card.css` | 2 | 3 | `--bg-decision` `--bg-surface` `--font-display` `--leading-body` `--line-hairline` `--radius-lg` `--space-10` `--space-3` `--space-5` `--space-7` `--text-primary` `--text-secondary` `--tracking-head` `--type-base` `--type-lg` `--type-md` `--type-xs` `--weight-strong` |
| `tag` | `design/system/components/tag.css` | 1 | 5 | `--bg-warning` `--line-hairline` `--line-warning-strong` `--radius-sm` `--space-3` `--text-secondary` `--text-warning` `--type-3xs` `--weight-strong` |
| `theme-card` | `design/system/components/theme-card.css` | 2 | 1 | `--bg-hover` `--bg-selected` `--bg-surface` `--dur-fast` `--ease-standard` `--line-evidence` `--line-hairline` `--radius-md` `--space-1` `--space-2` `--space-3` `--space-5` `--space-7` `--space-8` `--text-primary` `--text-secondary` `--tracking-head` `--type-2xs` `--type-lg` `--type-md` `--type-sm` `--weight-strong` |
| `thread-map` | `design/system/components/thread-map.css` | 3 | 19 | `--bg-selected` `--dur-fast` `--ease-standard` `--font-display` `--font-ui` `--opacity-untraced` `--size-bar` `--space-12` `--space-2` `--space-3` `--space-5` `--space-6` `--space-7` `--text-primary` `--text-secondary` `--thread-pitch` `--tracking-head` `--type-lg` `--type-xs` `--weight-regular` `--weight-strong` |
| `tier-card` | `design/system/components/tier-card.css` | 2 | 3 | `--bg-decision` `--bg-surface` `--font-display` `--line-hairline` `--radius-lg` `--space-1` `--space-10` `--space-12` `--space-2` `--space-3` `--space-4` `--space-5` `--space-7` `--space-8` `--space-9` `--text-primary` `--text-secondary` `--tier-mark` `--tracking-display` `--type-sm` `--type-xl` `--type-xs` `--weight-strong` |
| `toast` | `design/system/components/toast.css` | 2 | 2 | `--bg-raised` `--container-text` `--dur-base` `--ease-enter` `--ease-exit` `--gutter-page` `--layer-shell` `--leading-body` `--line-hairline` `--move-md` `--radius-md` `--shadow-sheet` `--size-tabs` `--space-4` `--space-5` `--space-6` `--space-9` `--text-primary` `--type-sm` |
| `toolbar` | `design/system/components/toolbar.css` | 2 | 6 | `--space-3` `--space-6` `--space-7` `--text-primary` `--text-secondary` `--tracking-display` `--type-xl` `--type-xs` `--weight-strong` |
| `patterns/filtered-list` | `design/system/patterns/filtered-list.css` | pattern | 6 | `--space-2` |
| `patterns/grouped-list` | `design/system/patterns/grouped-list.css` | pattern | 6 | `--space-4` `--space-9` |
| `base` | `design/system/base.css` | frame | 45 | `--bg-page` `--dur-base` `--dur-flow` `--ease-standard` `--font-display` `--font-ui` `--line-focus` `--line-strong` `--radius-sm` `--ring-offset` `--ring-width` `--space-2` `--text-accent` `--text-primary` `--text-secondary` `--tracking-body` `--type-base` |
| `one-off` | `design/system/one-off.css` | frame | 18 | `--bg-decision` `--bg-page` `--bg-raised` `--bg-surface` `--container-text` `--dur-base` `--ease-standard` `--font-display` `--leading-body` `--line-control` `--line-focus` `--line-hairline` `--line-strong` `--radius-lg` `--radius-md` `--radius-pill` `--radius-sm` `--ring-offset-wide` `--ring-width` `--shadow-lift` `--size-bar` `--size-target` `--space-1` `--space-10` `--space-12` `--space-2` `--space-3` `--space-4` `--space-5` `--space-6` `--space-7` `--space-8` `--space-9` `--text-accent` `--text-evidence` `--text-on-decision` `--text-primary` `--text-secondary` `--tracking-display` `--tracking-head` `--type-2xl` `--type-2xs` `--type-3xs` `--type-base` `--type-lg` `--type-md` `--type-sm` `--type-xl` `--type-xs` `--weight-medium` `--weight-strong` |
| `fonts` | `design/system/fonts.css` | frame, loaded by index.css | 51 | none |

## 4. Screen, zone, component, key

One table per page, the shell left out (section 2). A row is one element: the zone it carries and its component. Elements
with no text of their own (an icon slot, a frame, a rule) are listed together under "no text".

### 0.0 Home (marketing), landing (`design/index.html`)

| Zone (key) | Component |
|---|---|
| `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer brand` | `marketing-shell` |
| `ia/docs/pages/home.md (SEO copy)` | `marketing-shell` |
| `mc §0 Home (0.0) · Pricing` | `button` |
| `mc §0 Home (0.0) · Hero` | `button` |
| `mc §0 Home (0.0) · Hero` | `marketing-shell` |
| `mc §0 Home (0.0) · How it works` | `bundle` |
| `mc §0 Home (0.0) · Hero` | `bundle` |
| `mc §2 Synthesis · Theme card` | `bundle` |
| `ia/docs/pages/home.md (SEO copy)` | `one-off` |
| `mc §0 Home (0.0) · Live product` | `one-off` |
| `mc §0 Home (0.0) · Trust strip` | `one-off` |
| `mc §0 Home (0.0) · Your own feedback` | `field-label` |
| `mc §0 Home (0.0) · Your own feedback` | `button` |
| `mc §0 Home (0.0) · Your own feedback` | `chip` |
| `mc §0 Home (0.0) · Your own feedback` | `one-off` |
| `mc §0 Home (0.0) · Problem` | `one-off` |
| `mc §0 Home (0.0) · How it works` | `marketing-shell` |
| `mc §0 Home (0.0) · How it works` | `step-card` |
| `mc §0 Home (0.0) · Example brief` | `button` |
| `mc §0 Home (0.0) · Example brief` | `marketing-shell` |
| `mc §0 Home (0.0) · How it works` | `one-off` |
| `mc §0 Home (0.0) · Hero` | `confidence` |
| `mc §0 Home (0.0) · Trust strip` | `marketing-shell` |
| `mc §0 Home (0.0) · Pricing` | `tier-card` |
| `mc §0 Home (0.0) · Calculator` | `one-off` |
| `mc §0 Home (0.0) · Questions` | `one-off` |
| `mc §0 Home (0.0) · Data links` | `one-off` |
| `mc §0 Home (0.0) · Your own feedback` | `input` |
| `mc §0 Home (0.0) · Your own feedback` | `one-off`, `thread-map` |
| `mc §0 Home (0.0) · Questions` | `marketing-shell` |
| `mc §0 Home (0.0) · Data links` | `marketing-shell` |
| no text | `auth-card`, `base`, `breadcrumb`, `field`, `notice`, `fonts` |

### 1.0 Auth, log in (1.1) (`design/auth.html`)

| Zone (key) | Component |
|---|---|
| `mc §1 Log in · Card` | `auth-card` |
| `mc §1 Log in · Field` | `field-label` |
| `mc §1 All auth forms · Field (every password)` | `input` |
| `mc §1 Log in · Card` | `base`, `button` |
| `mc §1 Log in · Button` | `base`, `button` |
| `mc §1 Log in · Switch` | `auth-card` |
| `mc §1 Log in · Switch` | `link` |
| `mc §0 Home (0.0) · How it works` | `bundle` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `bundle` |
| `mc §2 Synthesis · Theme card` | `bundle` |
| `mc §0 Home (0.0) · Hero` | `bundle` |
| `mc §1 All auth forms · Drawing` | `auth-card` |
| `mc §1 Log in · Field` | `input` |
| `mc §1 All auth forms · Field (every password), full name` | `input` |
| no text | `breadcrumb`, `field`, `form`, `marketing-shell`, `fonts` |

### 1.0 Auth, log in, no match (`design/auth-error.html`)

| Zone (key) | Component |
|---|---|
| `mc §1 Log in · Card` | `auth-card` |
| `mc §1 Log in · Field` | `field-label` |
| `mc §1 All auth forms · Field (every password)` | `input` |
| `mc §1 Log in · Field error (password field, tied by aria-describedby)` | `field` |
| `mc §1 Log in · Card` | `base`, `button` |
| `mc §1 Log in · Button` | `base`, `button` |
| `mc §1 Log in · Switch` | `auth-card` |
| `mc §1 Log in · Switch` | `link` |
| `mc §0 Home (0.0) · How it works` | `bundle` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `bundle` |
| `mc §2 Synthesis · Theme card` | `bundle` |
| `mc §0 Home (0.0) · Hero` | `bundle` |
| `mc §1 All auth forms · Drawing` | `auth-card` |
| `mc §1 Log in · Field` | `input` |
| `mc §1 All auth forms · Field (every password), full name` | `input` |
| no text | `breadcrumb`, `form`, `marketing-shell`, `fonts` |

### 1.0 Auth, log in, SSO failed (`design/auth-sso-error.html`)

| Zone (key) | Component |
|---|---|
| `mc §1 Log in · Card` | `auth-card` |
| `mc §1 Log in · Form notice` | `notice` |
| `mc §1 Log in · Field` | `field-label` |
| `mc §1 All auth forms · Field (every password)` | `input` |
| `mc §1 Log in · Card` | `base`, `button` |
| `mc §1 Log in · Button` | `base`, `button` |
| `mc §1 Log in · Switch` | `auth-card` |
| `mc §1 Log in · Switch` | `link` |
| `mc §0 Home (0.0) · How it works` | `bundle` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `bundle` |
| `mc §2 Synthesis · Theme card` | `bundle` |
| `mc §0 Home (0.0) · Hero` | `bundle` |
| `mc §1 All auth forms · Drawing` | `auth-card` |
| `mc §1 Log in · Field` | `input` |
| `mc §1 All auth forms · Field (every password), full name` | `input` |
| no text | `breadcrumb`, `field`, `form`, `marketing-shell`, `fonts` |

### 1.0 Auth, sign up (1.0) (`design/auth-signup.html`)

| Zone (key) | Component |
|---|---|
| `mc §1 Sign up · Card` | `auth-card` |
| `mc §1 Log in · Field` | `field-label` |
| `mc §1 Sign up · Field` | `field-label` |
| `mc §1 All auth forms · Field (every password)` | `input` |
| `mc §1 Sign up · Button` | `base`, `button` |
| `mc §1 Log in · Button` | `base`, `button` |
| `mc §1 Sign up · Switch` | `auth-card` |
| `mc §1 Log in · Card` | `link` |
| `mc §0 Home (0.0) · How it works` | `bundle` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `bundle` |
| `mc §2 Synthesis · Theme card` | `bundle` |
| `mc §0 Home (0.0) · Hero` | `bundle` |
| `mc §1 All auth forms · Drawing` | `auth-card` |
| `mc §1 Log in · Field` | `input` |
| `mc §1 Sign up · Field` | `input` |
| `mc §1 All auth forms · Field (every password), full name` | `input` |
| no text | `breadcrumb`, `field`, `form`, `marketing-shell`, `fonts` |

### 1.0 Auth, reset 1, the email (1.2) (`design/auth-reset.html`)

| Zone (key) | Component |
|---|---|
| `mc §1 Reset 1 · Step` | `auth-card` |
| `mc §1 Reset 1 · Card` | `auth-card` |
| `mc §1 Reset 1 · Field` | `field-label` |
| `mc §1 Reset 1 · Button` | `base`, `button` |
| `mc §1 Reset 1, 3 · Switch` | `link` |
| `mc §0 Home (0.0) · How it works` | `bundle` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `bundle` |
| `mc §2 Synthesis · Theme card` | `bundle` |
| `mc §0 Home (0.0) · Hero` | `bundle` |
| `mc §1 All auth forms · Drawing` | `auth-card` |
| `mc §1 Reset 1 · Field` | `input` |
| no text | `breadcrumb`, `field`, `form`, `marketing-shell`, `fonts` |

### 1.0 Auth, reset 2, link sent (`design/auth-reset-sent.html`)

| Zone (key) | Component |
|---|---|
| `mc §1 Reset 2 · Step` | `auth-card` |
| `mc §1 Reset 2 · Card` | `auth-card` |
| `mc §1 Reset 2 · Body` | `auth-card` |
| `mc §1 Reset 2 · Button` | `base`, `button` |
| `mc §1 Reset 2 · Switch` | `link` |
| `mc §0 Home (0.0) · How it works` | `bundle` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `bundle` |
| `mc §2 Synthesis · Theme card` | `bundle` |
| `mc §0 Home (0.0) · Hero` | `bundle` |
| `mc §1 All auth forms · Drawing` | `auth-card` |
| no text | `breadcrumb`, `marketing-shell`, `fonts` |

### 1.0 Auth, reset 3, new password (`design/auth-reset-new.html`)

| Zone (key) | Component |
|---|---|
| `mc §1 Reset 3 · Step` | `auth-card` |
| `mc §1 Reset 3 · Card` | `auth-card` |
| `mc §1 Reset 3 · Field` | `field-label` |
| `mc §1 All auth forms · Field (every password)` | `input` |
| `mc §1 Reset 3 · Button` | `base`, `button` |
| `mc §1 Reset 2 · Switch` | `link` |
| `mc §0 Home (0.0) · How it works` | `bundle` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `bundle` |
| `mc §2 Synthesis · Theme card` | `bundle` |
| `mc §0 Home (0.0) · Hero` | `bundle` |
| `mc §1 All auth forms · Drawing` | `auth-card` |
| `mc §1 Reset 3 · Field` | `input` |
| `mc §1 All auth forms · Field (every password), full name` | `input` |
| no text | `breadcrumb`, `field`, `form`, `marketing-shell`, `fonts` |

### 1.0 Auth, log in, password changed (`design/auth-reset-done.html`)

| Zone (key) | Component |
|---|---|
| `mc §1 Log in · Card` | `auth-card` |
| `mc §1 Log in · Form notice` | `notice` |
| `mc §1 Log in · Field` | `field-label` |
| `mc §1 All auth forms · Field (every password)` | `input` |
| `mc §1 Log in · Card` | `base`, `button` |
| `mc §1 Log in · Button` | `base`, `button` |
| `mc §1 Log in · Switch` | `auth-card` |
| `mc §1 Log in · Switch` | `link` |
| `mc §0 Home (0.0) · How it works` | `bundle` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `bundle` |
| `mc §2 Synthesis · Theme card` | `bundle` |
| `mc §0 Home (0.0) · Hero` | `bundle` |
| `mc §1 All auth forms · Drawing` | `auth-card` |
| `mc §1 Log in · Field` | `input` |
| `mc §1 All auth forms · Field (every password), full name` | `input` |
| no text | `breadcrumb`, `field`, `form`, `marketing-shell`, `fonts` |

### 1.0 Auth, reset, link expired (`design/auth-reset-expired.html`)

| Zone (key) | Component |
|---|---|
| `mc §1 Reset 1 · Step` | `auth-card` |
| `mc §1 Reset 1 · Card` | `auth-card` |
| `mc §1 Reset 1 · Form notice` | `notice` |
| `mc §1 Reset 1 · Field` | `field-label` |
| `mc §1 Reset 1 · Button` | `base`, `button` |
| `mc §1 Reset 1, 3 · Switch` | `link` |
| `mc §0 Home (0.0) · How it works` | `bundle` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `bundle` |
| `mc §2 Synthesis · Theme card` | `bundle` |
| `mc §0 Home (0.0) · Hero` | `bundle` |
| `mc §1 All auth forms · Drawing` | `auth-card` |
| `mc §1 Reset 1 · Field` | `input` |
| no text | `breadcrumb`, `field`, `form`, `marketing-shell`, `fonts` |

### 2.0 Synthesis view, populated (`design/synthesis.html`)

| Zone (key) | Component |
|---|---|
| `mc §2 Synthesis · Head` | `screen-head` |
| `mc §2 Synthesis · Scope` | `scope` |
| `mc §2 Synthesis · Scope, key` | `scope` |
| `mc §2 Synthesis · Scope, drawn` | `scope` |
| `mc §2 Synthesis · Toolbar` | `chip` |
| `mc §2 Synthesis · Toolbar` | `link` |
| `mc §2 Synthesis · Toolbar` | `toolbar` |
| `mc §2 Synthesis · Toolbar (compact)` | `toolbar` |
| `mc §2 Synthesis · Filter dialog` | `thread-map` |
| `mc §2 Synthesis · Source column` | `thread-map` |
| `mc §2 Synthesis · Theme card` | `theme-card` |
| `mc §2 Synthesis · Scope, drawn` | `confidence` |
| `mc §2 Synthesis · Theme card` | `confidence` |
| `mc §2 Synthesis · List foot` | `button` |
| `mc §2 Synthesis · Brief panel` | `selbar` |
| `mc §2 Synthesis · Theme card` | `bundle` |
| `mc §2 Synthesis · Head` | `button` |
| `mc §2 Synthesis · Source column` | `base`, `thread-map` |
| `mc §2 Synthesis · Theme card` | `checkbox` |
| no text | `breadcrumb`, `dialog`, `group-heading`, `notice`, `patterns/filtered-list`, `rank`, `screen-shell`, `fonts` |

### 2.0 Synthesis view, first-run empty (2.1) (`design/synthesis-empty.html`)

| Zone (key) | Component |
|---|---|
| `mc §2 Empty (2.1) · Head` | `screen-head` |
| `mc §2 Empty (2.1) · Card` | `source-card` |
| `mc §2 Empty (2.1) · Card` | `button` |
| `mc §2 Empty (2.1) · Card note` | `source-card` |
| `mc §2 Empty (2.1) · Places` | `slot` |
| `mc §2 Empty (2.1) · Places` | `base`, `thread-map` |
| no text | `breadcrumb`, `bundle`, `notice`, `screen-shell`, `fonts` |

### 2.0 Synthesis view, synthesizing (2.2) (`design/synthesis-loading.html`)

| Zone (key) | Component |
|---|---|
| `mc §2 Synthesis · Head` | `screen-head` |
| `mc §2 Synthesis · Theme card` | `scope` |
| `mc §2 Loading (2.2) · Scope` | `scope` |
| `mc §2 Loading (2.2) · Steps` | `phase-strip` |
| no text | `base`, `breadcrumb`, `bundle`, `screen-shell`, `skeleton`, `skeleton-card`, `fonts` |

### 2.0 Synthesis view, error (2.3) (`design/synthesis-error.html`)

| Zone (key) | Component |
|---|---|
| `mc §2 Error (2.3) · Head` | `screen-head` |
| `mc §2 Error (2.3) · Scope` | `scope` |
| `mc §2 Error (2.3) · State` | `state` |
| `mc §2 Error (2.3) · State` | `button` |
| no text | `base`, `breadcrumb`, `bundle`, `screen-shell`, `fonts` |

### 3.0 Sources, list (`design/sources.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Head` | `screen-head` |
| `mc §3 Sync-error (3.5) · Scope` | `scope` |
| `mc §3 Sources (3.0) · Scope` | `scope` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Drawing` | `thread-map` |
| `mc §3 Sources (3.0), Sync-error (3.5), Manage (3.6) · Drawing` | `bundle` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Group` | `group-heading` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Row` | `source-row` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Row labels` | `tag` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Row labels` | `source-row` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Row values` | `source-row` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Row` | `button` |
| `mc §3 Manage (3.6) · Detail values` | `tag` |
| `mc §3 Sync-error (3.5) · Row` | `source-row` |
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Group` | `group-heading` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Card` | `source-card` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Card` | `button` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Card note` | `source-card` |
| no text | `base`, `breadcrumb`, `iconslot`, `notice`, `patterns/grouped-list`, `screen-shell`, `fonts` |

### 3.0 Sources, none connected (3.4) (`design/sources-empty.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Head` | `screen-head` |
| `mc §3 Empty (3.4) · Head` | `screen-head` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Card` | `source-card` |
| `mc §3 Empty (3.4) · Card` | `source-card` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Card` | `button` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Drawing` | `source-card` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Group` | `button` |
| `mc §3 Empty (3.4) · Place` | `slot` |
| `mc §3 Empty (3.4) · Note` | `section-note` |
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Group` | `base`, `thread-map` |
| no text | `breadcrumb`, `bundle`, `iconslot`, `notice`, `screen-shell`, `fonts` |

### 3.0 Sources, sync error (3.5) (`design/sources-sync-error.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 Sources (3.0), Empty (3.4), Sync-error (3.5) · Head` | `screen-head` |
| `mc §3 Sync-error (3.5) · Scope` | `scope` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Drawing` | `thread-map` |
| `mc §3 Sources (3.0), Sync-error (3.5), Manage (3.6) · Drawing` | `bundle` |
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
| `mc §3 Sources (3.0), Sync-error (3.5) · Card` | `source-card` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Card` | `button` |
| `mc §3 Sources (3.0), Sync-error (3.5) · Card note` | `source-card` |
| no text | `base`, `breadcrumb`, `iconslot`, `patterns/grouped-list`, `screen-shell`, `fonts` |

### 3.2 Connect CSV, 1, choose a file (`design/connect-csv-upload.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 CSV (3.2) · Breadcrumb` | `breadcrumb` |
| `mc §3 CSV (3.2) · Steps` | `phase-strip` |
| `mc §3 CSV (3.2) · Head` | `screen-head` |
| `mc §3 CSV (3.2), step 1 · Head` | `screen-head` |
| `mc §3 CSV (3.2) · Drop` | `one-off` |
| `mc §3 CSV (3.2) · Drop` | `button` |
| `mc §3 CSV (3.2), step 1 · Place` | `slot` |
| `mc §3 CSV (3.2) · Action bar` | `button` |
| no text | `actionbar`, `base`, `bundle`, `iconslot`, `notice`, `screen-shell`, `thread-map`, `fonts` |

### 3.2 Connect CSV, 2, map the columns (`design/connect-csv.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 CSV (3.2) · Breadcrumb` | `breadcrumb` |
| `mc §3 CSV (3.2) · Steps` | `phase-strip` |
| `mc §3 CSV (3.2) · Head` | `screen-head` |
| `mc §3 CSV (3.2) · File` | `one-off` |
| `mc §3 CSV (3.2) · File` | `button` |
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
| no text | `base`, `screen-shell`, `fonts` |

### 3.2 Connect CSV, 2, no feedback column (`design/connect-csv-unmapped-error.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 CSV (3.2) · Breadcrumb` | `breadcrumb` |
| `mc §3 CSV (3.2) · Steps` | `phase-strip` |
| `mc §3 CSV (3.2) · Head` | `screen-head` |
| `mc §3 CSV (3.2) · File` | `one-off` |
| `mc §3 CSV (3.2) · File` | `button` |
| `mc §3 CSV (3.2) · Section` | `group-heading` |
| `mc §3 CSV (3.2) · Map head` | `one-off` |
| `mc §3 CSV (3.2) · Review` | `one-off` |
| `mc §3 CSV (3.2) · Map rows` | `one-off` |
| `mc §3 CSV (3.2) · Map samples` | `one-off` |
| `mc §3 CSV (3.2) · Field error (unmapped-column error)` | `field` |
| `mc §3 CSV (3.2) · Notice (unmapped-column error)` | `notice` |
| `mc §3 CSV (3.2) · Section` | `one-off` |
| `mc §3 CSV (3.2) · Review (unmapped-column error)` | `one-off` |
| `mc §3 CSV (3.2) · Action bar (unmapped-column error)` | `actionbar` |
| `mc §3 CSV (3.2) · Action bar` | `button` |
| `mc §3 CSV (3.2) · Action bar (unmapped-column error)` | `button` |
| `mc §3 CSV (3.2) · Field labels` | `input` |
| `mc §3 CSV (3.2) · Field labels` | `checkbox` |
| no text | `base`, `screen-shell`, `fonts` |

### 3.2 Connect CSV, 3, ready to import (`design/connect-csv-ready.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 CSV (3.2) · Breadcrumb` | `breadcrumb` |
| `mc §3 CSV (3.2) · Steps` | `phase-strip` |
| `mc §3 CSV (3.2) · Head` | `screen-head` |
| `mc §3 CSV (3.2) · File` | `one-off` |
| `mc §3 CSV (3.2) · File` | `button` |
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
| no text | `actionbar`, `base`, `screen-shell`, `fonts` |

### 3.3 Connect Intercom, authorize (`design/connect-intercom.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 Intercom (3.3), Manage (3.6) · Breadcrumb` | `breadcrumb` |
| `mc §3 Intercom (3.3) · Head` | `screen-head` |
| `mc §3 Intercom (3.3) · Line` | `thread-map` |
| `mc §3 Intercom (3.3) · Panel` | `source-card` |
| `mc §3 Intercom (3.3) · Scopes` | `one-off` |
| `mc §3 Intercom (3.3) · Action` | `button` |
| `mc §3 Intercom (3.3) · Place` | `slot` |
| no text | `base`, `bundle`, `notice`, `screen-shell`, `fonts` |

### 3.3 Connect Intercom, authorization failed (`design/connect-intercom-error.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 Intercom (3.3), Manage (3.6) · Breadcrumb` | `breadcrumb` |
| `mc §3 Intercom (3.3) · Head` | `screen-head` |
| `mc §3 Intercom (3.3) · Line` | `thread-map` |
| `mc §3 Intercom (3.3) · Panel` | `source-card` |
| `mc §3 Intercom (3.3), auth failed · Notice` | `notice` |
| `mc §3 Intercom (3.3) · Scopes` | `one-off` |
| `mc §3 Sync-error (3.5) · Row action` | `button` |
| `mc §3 Intercom (3.3) · Action` | `button` |
| `mc §3 Intercom (3.3) · Place` | `slot` |
| no text | `base`, `bundle`, `screen-shell`, `fonts` |

### 3.6 Source manage, detail and disconnect (`design/sources-manage.html`)

| Zone (key) | Component |
|---|---|
| `mc §3 Intercom (3.3), Manage (3.6) · Breadcrumb` | `breadcrumb` |
| `mc §3 Manage (3.6) · Head` | `screen-head` |
| `mc §3 Intercom (3.3), Manage (3.6) · Breadcrumb` | `thread-map` |
| `mc §3 Sources (3.0), Sync-error (3.5), Manage (3.6) · Drawing` | `bundle` |
| `mc §3 Manage (3.6) · Detail labels` | `thread-map` |
| `mc §3 Manage (3.6) · Section` | `base` |
| `mc §3 Manage (3.6) · Detail labels` | `source-row` |
| `mc §3 Manage (3.6) · Detail values` | `source-row` |
| `mc §3 Manage (3.6) · Section` | `source-card` |
| `mc §3 Manage (3.6) · Body` | `source-card` |
| `mc §3 Manage (3.6) · Button` | `button` |
| no text | `dialog`, `notice`, `screen-shell`, `fonts` |

### 4.0 Theme detail, strong (`design/theme.html`)

| Zone (key) | Component |
|---|---|
| `mc §4 Theme · Breadcrumb` | `breadcrumb` |
| `mc §4 Theme · Head` | `screen-head` |
| `mc §4 Theme · Scope` | `scope` |
| `mc §4 Theme · Evidence controls` | `scope` |
| `mc §4 Theme · Head` | `button` |
| `mc §4 Theme · Head map` | `thread-map` |
| `mc §4 Theme · Section` | `toolbar` |
| `mc §4 Theme · Claims` | `claim` |
| `mc §4 Theme · Citation link` | `citation` |
| `mc §4 Theme · Reason` | `one-off` |
| `mc §4 Theme · Evidence controls` | `chip` |
| `mc §4 Theme · Head map` | `chip` |
| `mc §4 Theme · Evidence controls` | `toolbar` |
| `mc §4 Theme · Group heads` | `group-heading` |
| `mc §4 Theme · Snippet` | `snippet` |
| `mc §4 Theme · Snippet meta` | `snippet` |
| `mc §4 Theme · List foot` | `base`, `button` |
| no text | `bundle`, `notice`, `patterns/filtered-list`, `patterns/grouped-list`, `screen-shell`, `fonts` |

### 4.0 Theme detail, low signal (4.1) (`design/theme-low-signal.html`)

| Zone (key) | Component |
|---|---|
| `mc §4 Theme · Breadcrumb` | `breadcrumb` |
| `mc §4 Low-signal (4.1) · Head` | `breadcrumb` |
| `mc §4 Low-signal (4.1) · Head` | `screen-head` |
| `mc §4 Low-signal (4.1) · Scope` | `scope` |
| `mc §4 Low-signal (4.1) · Scope` | `confidence` |
| `mc §4 Theme · Head` | `button` |
| `mc §4 Theme · Head map` | `thread-map` |
| `mc §4 Low-signal (4.1) · Scope` | `thread-map` |
| `mc §4 Low-signal (4.1) · Notice` | `notice` |
| `mc §4 Theme · Section` | `toolbar` |
| `mc §4 Low-signal (4.1) · Claim` | `claim` |
| `mc §4 Theme · Head map` | `citation` |
| `mc §4 Theme · Reason` | `one-off` |
| `mc §4 Low-signal (4.1) · Reason` | `one-off` |
| `mc §4 Low-signal (4.1) · Section` | `toolbar` |
| `mc §4 Theme · Evidence controls` | `chip` |
| `mc §4 Theme · Head map` | `chip` |
| `mc §4 Theme · Evidence controls` | `toolbar` |
| `mc §4 Low-signal (4.1) · Group heads` | `group-heading` |
| `mc §4 Low-signal (4.1) · Snippet` | `snippet` |
| `mc §4 Theme · Snippet meta` | `snippet` |
| `mc §4 Low-signal (4.1) · Snippet meta` | `snippet` |
| `mc §4 Low-signal (4.1) · List note` | `one-off` |
| `mc §4 Theme · Citation link` | `citation` |
| `mc §4 Low-signal (4.1) · Citation link` | `citation` |
| no text | `base`, `bundle`, `patterns/filtered-list`, `patterns/grouped-list`, `screen-shell`, `fonts` |

### 4.0 Theme detail, loading (`design/theme-loading.html`)

| Zone (key) | Component |
|---|---|
| `mc §4 Theme · Breadcrumb` | `breadcrumb` |
| `mc §4 Theme · Head` | `screen-head` |
| `mc §4 Theme · Scope` | `scope` |
| `mc §4 Theme · Evidence controls` | `scope` |
| `mc §4 Loading (4.0) · Scope` | `scope` |
| `mc §4 Theme · Head` | `button` |
| `mc §4 Theme · Head map` | `thread-map` |
| `mc §4 Theme · Section` | `toolbar` |
| `mc §4 Theme · Evidence controls` | `toolbar` |
| `mc §4 Theme · Group heads` | `group-heading` |
| no text | `base`, `claim`, `notice`, `patterns/filtered-list`, `patterns/grouped-list`, `screen-shell`, `skeleton`, `skeleton-card`, `fonts` |

### 4.0 Theme detail, error (`design/theme-error.html`)

| Zone (key) | Component |
|---|---|
| `mc §4 Theme · Breadcrumb` | `breadcrumb` |
| `mc §4 Theme · Head` | `screen-head` |
| `mc §4 Theme · Scope` | `scope` |
| `mc §4 Theme · Evidence controls` | `scope` |
| `mc §4 Error (4.0) · Scope` | `scope` |
| `mc §4 Theme · Head map` | `thread-map` |
| `mc §4 Error (4.0) · State` | `state` |
| `mc §4 Error (4.0) · State` | `button` |
| no text | `base`, `notice`, `screen-shell`, `fonts` |

### 5.0 Evidence source, raw in context (`design/evidence.html`)

| Zone (key) | Component |
|---|---|
| `mc §5 Evidence · Breadcrumb` | `breadcrumb` |
| `mc §5 Evidence · Head` | `screen-head` |
| `mc §5 Evidence · Source, drawn` | `thread-map` |
| `mc §5 Evidence · Raw meta` | `rawitem` |
| `mc §5 Evidence · Raw quote` | `rawitem` |
| `mc §5 Evidence · Action` | `button` |
| `mc §5 Evidence · Breadcrumb` | `panel` |
| `mc §A · All thread drawings` | `confidence` |
| `mc §5 Evidence · Section` | `group-heading` |
| `mc §5 Evidence · Provenance` | `source-row` |
| `mc §5 Evidence · Breadcrumb` | `link` |
| no text | `actionbar`, `base`, `citation`, `notice`, `one-off`, `screen-shell`, `fonts` |

### 5.0 Evidence source, redacted (5.1) (`design/evidence-redacted.html`)

| Zone (key) | Component |
|---|---|
| `mc §5 Redacted (5.1) · Breadcrumb` | `breadcrumb` |
| `mc §5 Redacted (5.1) · Head` | `screen-head` |
| `mc §5 Redacted (5.1) · Source, drawn` | `thread-map` |
| `mc §5 Redacted (5.1) · Raw meta` | `rawitem` |
| `mc §5 Redacted (5.1) · Body` | `rawitem`, `thread-map` |
| `mc §5 Redacted (5.1) · Breadcrumb` | `panel` |
| `mc §A · All thread drawings` | `confidence` |
| `mc §5 Redacted (5.1) · Section` | `group-heading` |
| `mc §5 Redacted (5.1) · List` | `source-row` |
| `mc §5 Redacted (5.1) · Breadcrumb` | `link` |
| `mc §5 Redacted (5.1) · Action` | `button` |
| `mc §5 Evidence · Breadcrumb` | `breadcrumb` |
| no text | `actionbar`, `base`, `citation`, `notice`, `one-off`, `screen-shell`, `fonts` |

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
| no text | `base`, `breadcrumb`, `bundle`, `patterns/grouped-list`, `screen-shell`, `fonts` |

### 6.0 Briefs list, empty (6.5) (`design/briefs-empty.html`)

| Zone (key) | Component |
|---|---|
| `mc §A · App header nav` | `screen-head` |
| `mc §6 Briefs (6.0) · Head` | `screen-head` |
| `mc §6 Empty (6.5) · Scope` | `scope` |
| `mc §6 Shared brief (6.4) · Priority list` | `bundle`, `thread-map` |
| `mc §6 Empty (6.5) · Card` | `source-card` |
| `mc §6 Empty (6.5) · Card` | `button` |
| `mc §6 Empty (6.5) · Place` | `slot` |
| no text | `base`, `breadcrumb`, `notice`, `screen-shell`, `fonts` |

### 6.1 Build brief, building (`design/build-brief.html`)

| Zone (key) | Component |
|---|---|
| `mc §6 Build (6.1), Thin-warning (6.2), Share-link (6.3), Share-link loading · Phase strip` | `phase-strip` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `base` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `base`, `field-label` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `input` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `tag` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `screen-head` |
| `mc §6 Build (6.1) · Toolbar` | `group-heading` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Toolbar` | `button` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Toolbar` | `toolbar` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `composer-row` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme meta` | `composer-row` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `confidence` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Field` | `field-label` |
| `mc §6 Build (6.1) · Field` | `input` |
| `mc §6 Build (6.1) · Action bar` | `selbar` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Action bar` | `button` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `button` |
| no text | `breadcrumb`, `drag`, `one-off`, `patterns/filtered-list`, `rank`, `screen-shell`, `fonts` |

### 6.1 Build brief, thin-theme warning (6.2) (`design/build-brief-thin-warning.html`)

| Zone (key) | Component |
|---|---|
| `mc §6 Build (6.1), Thin-warning (6.2), Share-link (6.3), Share-link loading · Phase strip` | `phase-strip` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `base` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `base`, `field-label` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `input` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `tag` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Head` | `screen-head` |
| `mc §6 Thin-warning (6.2) · Notice` | `notice` |
| `mc §6 Thin-warning (6.2) · Toolbar` | `group-heading` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Toolbar` | `button` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Toolbar` | `toolbar` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `composer-row` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme meta` | `composer-row` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `confidence` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Field` | `field-label` |
| `mc §6 Thin-warning (6.2) · Field` | `input` |
| `mc §6 Thin-warning (6.2) · Action bar` | `selbar` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Action bar` | `button` |
| `mc §6 Build (6.1), Thin-warning (6.2) · Theme rows` | `button` |
| no text | `breadcrumb`, `drag`, `one-off`, `patterns/filtered-list`, `rank`, `screen-shell`, `fonts` |

### 6.3 Share-link, generated (`design/share-link.html`)

| Zone (key) | Component |
|---|---|
| `mc §6 Build (6.1), Thin-warning (6.2), Share-link (6.3), Share-link loading · Phase strip` | `phase-strip` |
| `mc §6 Share-link (6.3) · Dialog` | `dialog` |
| `mc §6 Share-link (6.3) · Dialog` | `button` |
| `mc §6 Share-link (6.3) · Dialog` | `screen-head` |
| `mc §6 Share-link (6.3) · Action` | `base`, `button` |
| `mc §6 Shared brief (6.4) · Theme blocks` | `button` |
| `mc §6 Share-link (6.3) · Action` | `button` |
| `mc §6 Share-link (6.3) · Field` | `input` |
| no text | `breadcrumb`, `bundle`, `one-off`, `screen-shell`, `fonts` |

### 6.3 Share-link, generating (`design/share-link-loading.html`)

| Zone (key) | Component |
|---|---|
| `mc §6 Build (6.1), Thin-warning (6.2), Share-link (6.3), Share-link loading · Phase strip` | `phase-strip` |
| `mc §6 Share-link loading · Dialog` | `dialog` |
| no text | `base`, `breadcrumb`, `bundle`, `screen-shell`, `skeleton`, `skeleton-card`, `fonts` |

### 6.4 Shared brief (public), read only (`design/shared-brief.html`)

| Zone (key) | Component |
|---|---|
| `mc §6 Shared brief (6.4) · Head` | `public-doc` |
| `mc §6 Shared brief (6.4) · Head meta` | `public-doc` |
| `mc §6 Shared brief (6.4) · Section` | `public-doc` |
| `mc §6 Shared brief (6.4) · Priority list` | `bundle` |
| `mc §6 Shared brief (6.4) · Head` | `confidence` |
| `mc §6 Shared brief (6.4) · Priority list` | `confidence` |
| `mc §6 Shared brief (6.4) · Rationale` | `public-doc` |
| `mc §6 Shared brief (6.4) · Priority list` | `public-doc` |
| `mc §6 Shared brief (6.4) · Theme blocks` | `bundle`, `public-doc` |
| `mc §6 Shared brief (6.4) · Theme, its citations` | `bundle` |
| `mc §6 Shared brief (6.4) · Sources` | `public-doc` |
| `mc §6 Shared brief (6.4) · Method` | `public-doc` |
| `mc §B Shared brief · Footer` | `public-doc` |
| `mc §6 Shared brief (6.4) · Citation number` | `citation` |
| no text | `auth-card`, `breadcrumb`, `rank`, `fonts` |

### 7.0 Account, shell (`design/account.html`)

| Zone (key) | Component |
|---|---|
| `mc §7 Account (7.0), Plan (7.1), Data (7.2), Profile (7.3) · Account nav` | `screen-head` |
| `mc §7 Account · Head` | `screen-head` |
| `mc §7 Account · Identity` | `account-shell` |
| `mc §7 Account · Identity` | `button` |
| `mc §7 Account (7.0), Plan (7.1), Data (7.2), Profile (7.3) · Account nav` | `source-card` |
| `mc §7 Account · Card` | `source-card` |
| `mc §7 Account (7.0), Plan (7.1), Data (7.2), Profile (7.3) · Account nav` | `source-row` |
| `mc §7 Plan (7.1) · Section` | `source-row` |
| `mc §7 Plan (7.1) · Limit labels` | `source-row` |
| `mc §7 Plan (7.1) · Limit values` | `source-row` |
| `mc §7 Account · Card` | `button` |
| `mc §7 Account · Card` | `source-row` |
| no text | `base`, `breadcrumb`, `screen-shell`, `fonts` |

### 7.0 Account, plan and limits (7.1) (`design/account-plan.html`)

| Zone (key) | Component |
|---|---|
| `mc §7 Account (7.0), Plan (7.1), Data (7.2), Profile (7.3) · Account nav` | `screen-head` |
| `mc §7 Plan (7.1) · Head` | `screen-head` |
| `mc §7 Account (7.0), Plan (7.1), Data (7.2), Profile (7.3) · Account nav` | `account-shell` |
| `mc §7 Plan (7.1) · Section` | `account-shell` |
| `mc §7 Plan (7.1) · Body` | `account-shell` |
| `mc §7 Plan (7.1) · Meter label` | `one-off` |
| `mc §7 Plan (7.1) · Action bar` | `button` |
| `mc §7 Plan (7.1) · Limit labels` | `source-row` |
| `mc §7 Plan (7.1) · Limit values` | `source-row` |
| `mc §7 Plan (7.1) · Body` | `section-note` |
| no text | `actionbar`, `base`, `breadcrumb`, `bundle`, `screen-shell`, `fonts` |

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
| no text | `actionbar`, `base`, `breadcrumb`, `checkbox`, `dialog`, `screen-shell`, `fonts` |

### 7.0 Account, profile (7.3) (`design/account-profile.html`)

| Zone (key) | Component |
|---|---|
| `mc §7 Profile (7.3) · Head` | `screen-head` |
| `mc §7 Account (7.0), Plan (7.1), Data (7.2), Profile (7.3) · Account nav` | `account-shell` |
| `mc §7 Profile (7.3) · Fields` | `field-label` |
| `mc §7 Profile (7.3) · Action` | `button` |
| `mc §7 Profile (7.3) · Row` | `account-shell` |
| `mc §7 Profile (7.3) · Row` | `account-row` |
| `mc §7 Profile (7.3) · Row` | `button` |
| no text | `actionbar`, `base`, `breadcrumb`, `field`, `form`, `input`, `screen-shell`, `fonts` |

### 8.0 404 not found, 404 (`design/404.html`)

| Zone (key) | Component |
|---|---|
| `mc §8 404 (8.0) · State` | `state` |
| `mc §8 404 (8.0) · State` | `button` |
| no text | `base`, `breadcrumb`, `bundle`, `screen-shell`, `fonts` |

### 8.1 500 server error, 500 (`design/500.html`)

| Zone (key) | Component |
|---|---|
| `mc §8 500 (8.1) · State` | `state` |
| `mc §8 500 (8.1) · State` | `button` |
| no text | `auth-card`, `breadcrumb`, `bundle`, `fonts` |

### 8.2 Maintenance (503), 503 (`design/maintenance.html`)

| Zone (key) | Component |
|---|---|
| `mc §8 Maintenance (8.2) · State` | `state` |
| `mc §8 Maintenance (8.2) · State` | `button` |
| no text | `auth-card`, `breadcrumb`, `bundle`, `fonts` |

### 8.3 Cookie consent, banner, first visit (`design/cookie-consent.html`)

| Zone (key) | Component |
|---|---|
| `mc §8 Cookie consent (8.3) · Banner` | `consent` |
| `mc §8 Cookie consent (8.3) · Banner, settings` | `link` |
| `mc §8 Cookie consent (8.3) · Banner` | `button` |
| `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer brand` | `one-off` |
| `mc §B Auth (log in / sign up / reset and their states) · Public bar` | `one-off` |
| `ia/docs/pages/home.md (SEO copy)` | `marketing-shell` |
| `mc §0 Home (0.0) · Pricing` | `button` |
| `mc §0 Home (0.0) · Hero` | `button` |
| `mc §0 Home (0.0) · Hero` | `marketing-shell` |
| `mc §0 Home (0.0) · How it works` | `bundle` |
| `mc §0 Home (0.0) · Hero` | `bundle` |
| `mc §2 Synthesis · Theme card` | `bundle` |
| `ia/docs/pages/home.md (SEO copy)` | `one-off` |
| `mc §0 Home (0.0) · Live product` | `one-off` |
| `mc §0 Home (0.0) · Trust strip` | `one-off` |
| `mc §0 Home (0.0) · Your own feedback` | `field-label` |
| `mc §0 Home (0.0) · Your own feedback` | `button` |
| `mc §0 Home (0.0) · Your own feedback` | `chip` |
| `mc §0 Home (0.0) · Your own feedback` | `one-off` |
| `mc §0 Home (0.0) · Problem` | `one-off` |
| `mc §0 Home (0.0) · How it works` | `marketing-shell` |
| `mc §0 Home (0.0) · How it works` | `step-card` |
| `mc §0 Home (0.0) · Example brief` | `button` |
| `mc §0 Home (0.0) · Example brief` | `marketing-shell` |
| `mc §0 Home (0.0) · How it works` | `one-off` |
| `mc §0 Home (0.0) · Hero` | `confidence` |
| `mc §0 Home (0.0) · Trust strip` | `marketing-shell` |
| `mc §0 Home (0.0) · Pricing` | `tier-card` |
| `mc §0 Home (0.0) · Calculator` | `one-off` |
| `mc §0 Home (0.0) · Questions` | `one-off` |
| `mc §0 Home (0.0) · Data links` | `one-off` |
| `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer brand` | `marketing-shell` |
| `mc §0 Home (0.0) · Your own feedback` | `input` |
| `mc §0 Home (0.0) · Your own feedback` | `one-off`, `thread-map` |
| `mc §0 Home (0.0) · Questions` | `marketing-shell` |
| `mc §0 Home (0.0) · Data links` | `marketing-shell` |
| no text | `auth-card`, `base`, `breadcrumb`, `field`, `notice`, `fonts` |

### 8.3 Cookie consent, cookie settings (`design/cookie-consent-manage.html`)

| Zone (key) | Component |
|---|---|
| `mc §8 Cookie consent (8.3) · Settings` | `consent` |
| `mc §8 Cookie consent (8.3) · Banner, settings` | `link` |
| `mc §8 Cookie consent (8.3) · Settings` | `account-row` |
| `mc §8 Cookie consent (8.3) · Banner` | `button` |
| `mc §8 Cookie consent (8.3) · Settings` | `button` |
| `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer brand` | `one-off` |
| `mc §B Auth (log in / sign up / reset and their states) · Public bar` | `one-off` |
| `ia/docs/pages/home.md (SEO copy)` | `marketing-shell` |
| `mc §0 Home (0.0) · Pricing` | `button` |
| `mc §0 Home (0.0) · Hero` | `button` |
| `mc §0 Home (0.0) · Hero` | `marketing-shell` |
| `mc §0 Home (0.0) · How it works` | `bundle` |
| `mc §0 Home (0.0) · Hero` | `bundle` |
| `mc §2 Synthesis · Theme card` | `bundle` |
| `ia/docs/pages/home.md (SEO copy)` | `one-off` |
| `mc §0 Home (0.0) · Live product` | `one-off` |
| `mc §0 Home (0.0) · Trust strip` | `one-off` |
| `mc §0 Home (0.0) · Your own feedback` | `field-label` |
| `mc §0 Home (0.0) · Your own feedback` | `button` |
| `mc §0 Home (0.0) · Your own feedback` | `chip` |
| `mc §0 Home (0.0) · Your own feedback` | `one-off` |
| `mc §0 Home (0.0) · Problem` | `one-off` |
| `mc §0 Home (0.0) · How it works` | `marketing-shell` |
| `mc §0 Home (0.0) · How it works` | `step-card` |
| `mc §0 Home (0.0) · Example brief` | `button` |
| `mc §0 Home (0.0) · Example brief` | `marketing-shell` |
| `mc §0 Home (0.0) · How it works` | `one-off` |
| `mc §0 Home (0.0) · Hero` | `confidence` |
| `mc §0 Home (0.0) · Trust strip` | `marketing-shell` |
| `mc §0 Home (0.0) · Pricing` | `tier-card` |
| `mc §0 Home (0.0) · Calculator` | `one-off` |
| `mc §0 Home (0.0) · Questions` | `one-off` |
| `mc §0 Home (0.0) · Data links` | `one-off` |
| `mc §B Home (0.0), Privacy, Terms, Security (full footer) · Footer brand` | `marketing-shell` |
| `mc §0 Home (0.0) · Your own feedback` | `input` |
| `mc §0 Home (0.0) · Your own feedback` | `one-off`, `thread-map` |
| `mc §0 Home (0.0) · Questions` | `marketing-shell` |
| `mc §0 Home (0.0) · Data links` | `marketing-shell` |
| no text | `auth-card`, `base`, `breadcrumb`, `checkbox`, `field`, `notice`, `fonts` |

### 8.4 Toast / notification, source connected (`design/toast.html`)

| Zone (key) | Component |
|---|---|
| `mc §2 Synthesis · Head` | `screen-head` |
| `mc §2 Synthesis · Theme card` | `scope` |
| `mc §2 Loading (2.2) · Scope` | `scope` |
| `mc §2 Loading (2.2) · Steps` | `phase-strip` |
| `mc §8 Toast (8.4) · Source connected` | `toast` |
| `mc §8 Toast (8.4) · Close` | `base` |
| no text | `breadcrumb`, `bundle`, `button`, `screen-shell`, `skeleton`, `skeleton-card`, `fonts` |

### 8.4 Toast / notification, link copied (`design/toast-link-copied.html`)

| Zone (key) | Component |
|---|---|
| `mc §6 Build (6.1), Thin-warning (6.2), Share-link (6.3), Share-link loading · Phase strip` | `phase-strip` |
| `mc §6 Share-link (6.3) · Dialog` | `dialog` |
| `mc §6 Share-link (6.3) · Dialog, done` | `button` |
| `mc §6 Share-link (6.3) · Dialog` | `screen-head` |
| `mc §6 Share-link (6.3) · Action` | `base`, `button` |
| `mc §6 Shared brief (6.4) · Theme blocks` | `button` |
| `mc §6 Share-link (6.3) · Action` | `button` |
| `mc §8 Toast (8.4) · Link copied` | `toast` |
| `mc §8 Toast (8.4) · Close` | `base` |
| `mc §6 Share-link (6.3) · Field` | `input` |
| no text | `breadcrumb`, `bundle`, `one-off`, `screen-shell`, `fonts` |

### 9.0 Privacy policy, policy (`design/privacy.html`)

| Zone (key) | Component |
|---|---|
| `mc §9 Terms (9.1) · Related` | `breadcrumb` |
| `mc §9 Terms (9.1) · Related` | `legal-doc` |
| `mc §9 Terms (9.1) · Head` | `legal-doc` |
| `mc §9 Privacy (9.0), Terms (9.1), Security (9.2) · Related` | `legal-doc` |
| `mc §9 Privacy (9.0), Terms (9.1), Security (9.2) · Crumb` | `breadcrumb` |
| `mc §9 Privacy (9.0), Terms (9.1), Security (9.2) · TOC` | `legal-toc` |
| no text | `auth-card`, `marketing-shell`, `fonts` |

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
| no text | `auth-card`, `marketing-shell`, `fonts` |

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
| no text | `auth-card`, `marketing-shell`, `fonts` |

## 5. What moves if a token changes

The inversion of sections 3 and 4: a token stands on a page when a component on that page reads it, or reads a token
that points at it in `tokens.css` (a semantic role and the primitive behind it, in either theme). "Through" names the
tokens a component reads to reach it.

| Token | Level | Reached | Pages |
|---|---|---|---|
| `--bg-action` | semantic, dark pair | direct | 45: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--bg-action-hover` | semantic, dark pair | direct | 45: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--bg-danger` | semantic, dark pair | direct | 45: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--bg-decision` | semantic, dark pair | direct | 25: account-data, account-plan, account-profile, account, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link-loading, share-link, shared-brief, sources-manage, synthesis, theme-low-signal, theme, toast-link-copied |
| `--bg-hover` | semantic, dark pair | direct | 45: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--bg-page` | semantic, dark pair | direct | all 51 |
| `--bg-raised` | semantic, dark pair | direct | 23: account-data, account-plan, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link-loading, share-link, sources-manage, synthesis, theme-low-signal, theme, toast-link-copied, toast |
| `--bg-selected` | semantic, dark pair | direct | 37: 404, account-data, account-plan, account-profile, account, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--bg-surface` | semantic, dark pair | direct | all 51 |
| `--bg-warning` | semantic, dark pair | direct | 29: account-plan, account, auth-reset-done, auth-reset-expired, auth-sso-error, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis, theme-error, theme-loading, theme-low-signal, theme |
| `--black-a40` | primitive | through `--shadow-lift` `--shadow-sheet` | 38: 500, account-data, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link-loading, share-link, shared-brief, sources-manage, synthesis, terms, theme-low-signal, theme, toast-link-copied, toast |
| `--black-a60` | primitive | through `--shadow-lift` | 33: 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link, shared-brief, terms, theme-low-signal, theme, toast-link-copied |
| `--bp-shell-wide` | primitive | as the literal of an `@media` in `app-header` and `bottom-tabs` and `screen-shell` and `toast` (a media query cannot read `var()`) | all 51 |
| `--clay-300` | primitive | through `--line-thread-6` `--text-thread-6` | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--clay-500` | primitive | through `--line-thread-6` | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--clay-700` | primitive | through `--text-thread-6` | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--container-page` | primitive | direct | all 51 |
| `--container-text` | primitive | direct | 47: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link, sources-empty, sources-sync-error, sources, synthesis-error, synthesis-loading, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--coral-300` | primitive | through `--line-thread-1` `--text-evidence` `--text-thread-1` | 45: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--coral-500` | primitive | through `--line-thread-1` | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--coral-700` | primitive | through `--text-evidence` `--text-thread-1` | 45: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--dur-base` | primitive, less motion | direct | 48: 404, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, privacy, security, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--dur-fast` | primitive, less motion | direct | all 51 |
| `--dur-flow` | primitive, less motion | direct | 45: 404, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--dur-gather` | primitive, less motion | direct | 15: auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, cookie-consent-manage, cookie-consent, index, privacy, security, terms |
| `--ease-enter` | primitive | direct | 20: auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, build-brief-thin-warning, build-brief, cookie-consent-manage, cookie-consent, index, privacy, security, synthesis, terms, toast-link-copied, toast |
| `--ease-exit` | primitive | direct | 5: build-brief-thin-warning, build-brief, synthesis, toast-link-copied, toast |
| `--ease-loop` | primitive | direct | 4: share-link-loading, synthesis-loading, theme-loading, toast |
| `--ease-standard` | primitive | direct | all 51 |
| `--font-display` | primitive | direct | all 51 |
| `--font-ui` | primitive | direct | 49: 404, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, privacy, security, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--grid-col-min` | primitive | direct | 9: account, briefs-empty, connect-intercom-error, connect-intercom, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty |
| `--grid-gap` | primitive | direct | 9: account, briefs-empty, connect-intercom-error, connect-intercom, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty |
| `--gutter-page` | primitive | direct | all 51 |
| `--honey-100` | primitive | through `--bg-warning` | 29: account-plan, account, auth-reset-done, auth-reset-expired, auth-sso-error, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis, theme-error, theme-loading, theme-low-signal, theme |
| `--honey-300` | primitive | through `--line-focus` `--line-thread-2` `--line-warning-strong` `--text-thread-2` `--text-warning` | 48: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--honey-500` | primitive | through `--line-thread-2` | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--honey-700` | primitive | through `--line-warning-strong` `--text-thread-2` `--text-warning` | 45: 404, 500, account-plan, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--honey-900` | primitive | through `--bg-warning` | 29: account-plan, account, auth-reset-done, auth-reset-expired, auth-sso-error, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis, theme-error, theme-loading, theme-low-signal, theme |
| `--jade-300` | primitive | through `--line-thread-3` `--text-thread-3` | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--jade-500` | primitive | through `--line-thread-3` | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--jade-700` | primitive | through `--text-thread-3` | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--layer-shell` | primitive | direct | all 51 |
| `--leading-body` | primitive | direct | 49: 404, 500, account-data, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--leading-loose` | primitive | direct | 3: privacy, security, terms |
| `--leading-tight` | primitive | direct | 3: privacy, security, terms |
| `--line-control` | semantic, dark pair | direct | 48: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--line-danger` | semantic, dark pair | direct | 45: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--line-evidence` | semantic, dark pair | direct | 2: shared-brief, synthesis |
| `--line-focus` | semantic, dark pair | direct | 45: 404, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--line-hairline` | semantic, dark pair | direct | all 51 |
| `--line-hover` | semantic, dark pair | direct | 45: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--line-strong` | semantic, dark pair | direct | 48: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--line-thread-1` | semantic, dark pair | direct | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--line-thread-2` | semantic, dark pair | direct | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--line-thread-3` | semantic, dark pair | direct | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--line-thread-4` | semantic, dark pair | direct | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--line-thread-5` | semantic, dark pair | direct | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--line-thread-6` | semantic, dark pair | direct | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--line-warning-strong` | semantic, dark pair | direct | 29: account-plan, account, auth-reset-done, auth-reset-expired, auth-sso-error, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis, theme-error, theme-loading, theme-low-signal, theme |
| `--loop-period` | primitive | direct | 4: share-link-loading, synthesis-loading, theme-loading, toast |
| `--magenta-300` | primitive | through `--line-thread-5` `--text-thread-5` | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--magenta-500` | primitive | through `--line-thread-5` | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--magenta-700` | primitive | through `--text-thread-5` | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--move-md` | primitive, less motion | direct | 5: build-brief-thin-warning, build-brief, synthesis, toast-link-copied, toast |
| `--opacity-disabled` | semantic, dark pair | direct | 45: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--opacity-untraced` | semantic, dark pair | direct | 31: auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, privacy, security, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme |
| `--pink-100` | primitive | through `--bg-selected` | 37: 404, account-data, account-plan, account-profile, account, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--pink-200` | primitive | through `--line-evidence` | 2: shared-brief, synthesis |
| `--pink-300` | primitive | through `--bg-action` `--bg-decision` `--text-accent` | all 51 |
| `--pink-500` | primitive | through `--line-evidence` | 2: shared-brief, synthesis |
| `--pink-700` | primitive | through `--text-accent` | all 51 |
| `--plum-050` | primitive | through `--step-current-line` `--text-primary` | all 51 |
| `--plum-075` | primitive | through `--bg-hover` | 45: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--plum-100` | primitive | through `--bg-page` | all 51 |
| `--plum-200` | primitive | through `--line-hairline` | all 51 |
| `--plum-300` | primitive | through `--line-hover` `--text-secondary` | all 51 |
| `--plum-400` | primitive | through `--line-strong` `--tier-mark` | 48: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--plum-450` | primitive | through `--line-control` `--line-strong` `--tier-mark` | 48: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--plum-500` | primitive | through `--line-control` | 48: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--plum-600` | primitive | through `--line-control` `--line-hover` `--text-secondary` | all 51 |
| `--plum-700` | primitive | through `--line-hairline` | all 51 |
| `--plum-750` | primitive | through `--bg-action-hover` | 45: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--plum-800` | primitive | through `--bg-selected` | 37: 404, account-data, account-plan, account-profile, account, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--plum-850` | primitive | through `--bg-hover` `--bg-raised` | 46: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--plum-900` | primitive | through `--bg-surface` | all 51 |
| `--plum-950` | primitive | through `--bg-action` `--bg-page` `--step-current-line` `--text-on-action` `--text-on-decision` and 1 more | all 51 |
| `--plum-a14` | primitive | through `--shadow-lift` `--shadow-sheet` | 38: 500, account-data, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link-loading, share-link, shared-brief, sources-manage, synthesis, terms, theme-low-signal, theme, toast-link-copied, toast |
| `--plum-a22` | primitive | through `--shadow-lift` | 33: 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link, shared-brief, terms, theme-low-signal, theme, toast-link-copied |
| `--radius-lg` | primitive | direct | 47: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, terms, theme-error, theme-low-signal, theme, toast-link-copied |
| `--radius-md` | primitive | direct | all 51 |
| `--radius-pill` | primitive | direct | 36: 404, account-data, account-plan, account-profile, account, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--radius-sm` | primitive | direct | 46: 404, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--red-100` | primitive | through `--bg-danger` | 45: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--red-300` | primitive | through `--line-danger` `--text-danger` | 45: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--red-700` | primitive | through `--line-danger` `--text-danger` | 45: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--red-900` | primitive | through `--bg-danger` | 45: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--ring-offset` | primitive | direct | 45: 404, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--ring-offset-wide` | primitive | direct | 27: account-plan, account-profile, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset, auth-signup, auth-sso-error, auth, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link, theme-low-signal, theme, toast-link-copied |
| `--ring-width` | primitive | direct | 45: 404, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--shadow-dark` | primitive | through `--shadow-sheet` | 11: account-data, build-brief-thin-warning, build-brief, cookie-consent-manage, cookie-consent, share-link-loading, share-link, sources-manage, synthesis, toast-link-copied, toast |
| `--shadow-lift` | semantic, dark pair | direct | 33: 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link, shared-brief, terms, theme-low-signal, theme, toast-link-copied |
| `--shadow-lift-dark` | primitive | through `--shadow-lift` | 33: 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link, shared-brief, terms, theme-low-signal, theme, toast-link-copied |
| `--shadow-lift-light` | primitive | through `--shadow-lift` | 33: 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link, shared-brief, terms, theme-low-signal, theme, toast-link-copied |
| `--shadow-light` | primitive | through `--shadow-sheet` | 11: account-data, build-brief-thin-warning, build-brief, cookie-consent-manage, cookie-consent, share-link-loading, share-link, sources-manage, synthesis, toast-link-copied, toast |
| `--shadow-sheet` | semantic, dark pair | direct | 11: account-data, build-brief-thin-warning, build-brief, cookie-consent-manage, cookie-consent, share-link-loading, share-link, sources-manage, synthesis, toast-link-copied, toast |
| `--size-bar` | primitive | direct | all 51 |
| `--size-check` | primitive | direct | 8: account-data, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv, cookie-consent-manage, synthesis |
| `--size-tabs` | primitive | direct | 33: 404, account-data, account-plan, account-profile, account, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, evidence-redacted, evidence, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--size-target` | primitive | direct | all 51 |
| `--sky-300` | primitive | through `--line-thread-4` `--text-thread-4` | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--sky-500` | primitive | through `--line-thread-4` | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--sky-700` | primitive | through `--line-focus` `--text-thread-4` | 48: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--space-1` | primitive | direct | all 51 |
| `--space-10` | primitive | direct | 46: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, terms, theme-error, theme-low-signal, theme, toast-link-copied |
| `--space-12` | primitive | direct | all 51 |
| `--space-2` | primitive | direct | all 51 |
| `--space-3` | primitive | direct | all 51 |
| `--space-4` | primitive | direct; through `--grid-gap` | all 51 |
| `--space-5` | primitive | direct | 50: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--space-6` | primitive | direct | all 51 |
| `--space-7` | primitive | direct | 50: 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--space-8` | primitive | direct | all 51 |
| `--space-9` | primitive | direct | all 51 |
| `--step-current-line` | semantic, dark pair | direct | 11: build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, share-link-loading, share-link, synthesis-loading, toast-link-copied, toast |
| `--text-accent` | semantic, dark pair | direct | all 51 |
| `--text-danger` | semantic, dark pair | direct | 45: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--text-evidence` | semantic, dark pair | direct | 22: account-plan, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link, shared-brief, sources-empty, sources-sync-error, sources, theme-low-signal, theme, toast-link-copied |
| `--text-on-action` | semantic, dark pair | direct | 48: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--text-on-decision` | semantic, dark pair | direct | 25: account-data, account-plan, account-profile, account, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link-loading, share-link, shared-brief, sources-manage, synthesis, theme-low-signal, theme, toast-link-copied |
| `--text-primary` | semantic, dark pair | direct | all 51 |
| `--text-secondary` | semantic, dark pair | direct | all 51 |
| `--text-thread-1` | semantic, dark pair | direct | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--text-thread-2` | semantic, dark pair | direct | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--text-thread-3` | semantic, dark pair | direct | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--text-thread-4` | semantic, dark pair | direct | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--text-thread-5` | semantic, dark pair | direct | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--text-thread-6` | semantic, dark pair | direct | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--text-warning` | semantic, dark pair | direct | 13: briefs, build-brief-thin-warning, build-brief, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, shared-brief, sources-sync-error, sources, synthesis, theme-low-signal |
| `--thread-pitch` | primitive | direct | 19: briefs-empty, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis, theme-error, theme-loading, theme-low-signal, theme |
| `--thread-width` | primitive | direct | 42: 404, 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--tier-mark` | semantic, dark pair | direct | 3: cookie-consent-manage, cookie-consent, index |
| `--tracking-body` | primitive | direct | 45: 404, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link-loading, share-link, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--tracking-display` | primitive | direct | all 51 |
| `--tracking-head` | primitive | direct | 40: account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied |
| `--tracking-title` | primitive | direct | 24: 500, account-data, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, cookie-consent-manage, cookie-consent, index, maintenance, privacy, security, share-link-loading, share-link, shared-brief, sources-manage, synthesis, terms, toast-link-copied |
| `--type-2xl` | primitive | direct | 47: account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, privacy, security, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--type-2xs` | primitive | direct | all 51 |
| `--type-3xl` | primitive | direct | 16: auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, cookie-consent-manage, cookie-consent, index, privacy, security, shared-brief, terms |
| `--type-3xs` | primitive | direct | all 51 |
| `--type-base` | primitive | direct | all 51 |
| `--type-lead` | primitive | direct | 16: auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, cookie-consent-manage, cookie-consent, index, privacy, security, shared-brief, terms |
| `--type-legal` | primitive | direct | 3: privacy, security, terms |
| `--type-lg` | primitive | direct | 35: account-data, account-plan, account-profile, account, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, privacy, security, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied |
| `--type-md` | primitive | direct | all 51 |
| `--type-sm` | primitive | direct | 50: 404, 500, account-data, account-plan, account-profile, account, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link-loading, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--type-xl` | primitive | direct | all 51 |
| `--type-xs` | primitive | direct | all 51 |
| `--weight-medium` | primitive | direct | 46: 500, account-plan, auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, briefs, build-brief-thin-warning, build-brief, connect-csv-ready, connect-csv-unmapped-error, connect-csv-upload, connect-csv, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, maintenance, privacy, security, share-link, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis-error, synthesis-loading, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme, toast-link-copied, toast |
| `--weight-regular` | primitive | direct | 32: auth-error, auth-reset-done, auth-reset-expired, auth-reset-new, auth-reset-sent, auth-reset, auth-signup, auth-sso-error, auth, briefs-empty, connect-csv-upload, connect-intercom-error, connect-intercom, cookie-consent-manage, cookie-consent, evidence-redacted, evidence, index, privacy, security, shared-brief, sources-empty, sources-manage, sources-sync-error, sources, synthesis-empty, synthesis, terms, theme-error, theme-loading, theme-low-signal, theme |
| `--weight-strong` | primitive | direct | all 51 |
| `--white` | primitive | through `--bg-action-hover` `--bg-raised` `--bg-surface` `--text-on-action` | all 51 |

## 6. Idle control

| Check | Count | Items |
|---|--:|---|
| Token in `tokens.css` that no chain reaches | 4 | `--honey-200` `--honey-800` `--thread-max` `--thread-pitch-slim` |
| File of the system worn on no page | 0 | none; the Stage 12 census (`design/kit/docs/census.md`, list 3) found none either |
| Screen of `design/_nav.js` missing from the coverage map (`design/overview.html#coverage`) | 0 | none |
| Token read by no `var()`, only as the literal of an `@media` | 1 | `--bp-shell-wide`: counted as reached, by the rule in `tokens.css` |
| Visible control whose only system class around it is the page frame | 0 | none (controls read at 1280: 695) |
| Text run found in no row of `microcopy.md` nor in the 0.0 IA node | 0 | |
| Short or numeric run (a count, a rank) with no row of its own, read as data of its component's zone | 101 | not a zone of its own: `[UGC]` counts in the row of the zone around it |
| `var()` read in the system and declared nowhere | 1 | `--lines` |

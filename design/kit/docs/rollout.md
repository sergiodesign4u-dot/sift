# Rollout - Sift (Stage 12)

The working file of the rollout: what is rolled out, in which batches, on which data, under which
contract, and what the rollout had to add or ask on the way. Shown on `design/overview.html#rollout`.

**Language.** English, except section 4: the contract is handed to every agent verbatim, so it stays
in the session language (Ukrainian), the one exception the Stage 12 pack makes. No em dash anywhere.

**Status.** Closed at Step 7, 2026-12-15: 40 pages in colour, 0 grey, the critique taken and the
contract checked line by line (section 8). The status of the stage itself lives in `README.md` and
`/_nav.js`, not here.

---

## 1. Estimate

The whole product, so that this file is the one place the link "page to IA node" is written down
(Stage 13 reads it too). Counted from `design/_nav.js` and `wireframes/_nav.js`, 2026-12-02.

| Number | Value |
|---|---|
| Screens in the product (registry entries) | 20 |
| Pages before the stage | 37: 24 in colour, 13 grey |
| N, pages this stage rolls out | **16**: the 13 grey pages plus 3 state pages the grey never drew (backlog B-05) |
| K, of them MVP | **16** (K = N). `ia/docs/sitemap.md` marks no node LATER, and line 382 says the deferred jobs got no node |
| Nodes outside the rollout (no grey page) | **2**: 8.3 Cookie consent, 8.4 Toast. Work after the handoff, by the owner's decision (03b plus 04), not this stage |
| Pages in colour after the stage | 40, and 0 grey pages linked from `design/` |

### 1a. Every page of the product

| Page in `design/` | Node | IA node | State before Stage 12 | Batch |
|---|---|---|---|---|
| `index.html` | 0.0 Home | `home.md` | colour (07) | - |
| `auth.html` | 1.1 Log in | `auth.md` | grey | 2 |
| `auth-signup.html` | 1.0 Sign up | `auth.md` | grey | 2 |
| `auth-reset.html` | 1.2 Forgot / reset password | `auth.md` | grey | 2 |
| `auth-error.html` | 1.1, state: email and password do not match | `auth.md` (States) | none, new | 2 |
| `auth-sso-error.html` | 1.1, state: single sign-on failed | `auth.md` (States) | none, new | 2 |
| `auth-reset-expired.html` | 1.2, state: the reset link expired | `auth.md` (States) | none, new | 2 |
| `auth-reset-sent.html` | 1.2, step 2: the link is sent | `auth.md` (Nodes) | part of 1.2, own page 2026-12-22 | - |
| `auth-reset-new.html` | 1.2, step 3: a new password | `auth.md` (Nodes) | part of 1.2, own page 2026-12-22 | - |
| `auth-reset-done.html` | 1.1, state: the password is changed | `auth.md` (States) | none, new 2026-12-22 | - |
| `synthesis.html` | 2.0 Synthesis | `synthesis.md` | colour (07) | - |
| `synthesis-empty.html` | 2.1 | `synthesis.md` | colour (07) | - |
| `synthesis-loading.html` | 2.2 | `synthesis.md` | colour (07) | - |
| `synthesis-error.html` | 2.3 | `synthesis.md` | colour (07) | - |
| `sources.html` | 3.0 Sources | `sources.md` | colour (07) | - |
| `connect-csv.html` | 3.2 CSV upload | `sources.md` | colour (07) | - |
| `connect-csv-upload.html` | 3.2, step 1: choose a file | `sources.md` (States) | none, new 2026-12-22 | - |
| `connect-intercom.html` | 3.3 Intercom connect | `sources.md` | grey | 1 |
| `connect-intercom-error.html` | 3.3, state: authorization failed | `sources.md` (States) | part of 3.3, own page 2026-12-22 | - |
| `sources-empty.html` | 3.4 | `sources.md` | colour (07) | - |
| `sources-sync-error.html` | 3.5 | `sources.md` | colour (07) | - |
| `sources-manage.html` | 3.6 Source: manage | `sources.md` | grey | 1 |
| `theme.html` | 4.0 Theme | `theme.md` | colour (07) | - |
| `theme-low-signal.html` | 4.1 | `theme.md` | colour (07) | - |
| `theme-loading.html` | 4.0, state: loading | `theme.md` | colour (07) | - |
| `theme-error.html` | 4.0, state: error | `theme.md` | colour (07) | - |
| `evidence.html` | 5.0 Evidence | `evidence.md` | colour (09) | - |
| `evidence-redacted.html` | 5.1 | `evidence.md` | colour (09) | - |
| `briefs.html` | 6.0 Briefs | `briefs.md` | colour (07) | - |
| `build-brief.html` | 6.1 | `briefs.md` | colour (07) | - |
| `build-brief-thin-warning.html` | 6.2 | `briefs.md` | colour (07) | - |
| `share-link.html` | 6.3 | `briefs.md` | colour (07) | - |
| `share-link-loading.html` | 6.3, state: generating | `briefs.md` | colour (07) | - |
| `shared-brief.html` | 6.4 | `briefs.md` | colour (07) | - |
| `briefs-empty.html` | 6.5 | `briefs.md` | colour (07) | - |
| `account.html` | 7.0 Account | `account.md` | colour (07) | - |
| `account-plan.html` | 7.1 Plan and limits | `account.md` | grey | 1 |
| `account-data.html` | 7.2 | `account.md` | colour (07) | - |
| `account-profile.html` | 7.3 Profile / log out | `account.md` | grey | 1 |
| `404.html` | 8.0 Not found | `system.md` | grey | 3 |
| `500.html` | 8.1 Server error | `system.md` | grey | 3 |
| `maintenance.html` | 8.2 Maintenance | `system.md` | grey | 3 |
| `privacy.html` | 9.0 Privacy policy | `legal.md` | grey | 3 |
| `terms.html` | 9.1 Terms of service | `legal.md` | grey | 3 |
| `security.html` | 9.2 Security / GDPR | `legal.md` | grey | 3 |

IA node files live in `ia/docs/pages/`. Not in the table: 0.1 and 0.2 (the header and the footer
are shell components, not pages), 3.1 (folded into 3.0 in August 2026), 8.3 and 8.4 (no grey page).

### 1b. The pages, what each agent is given (16 at Step 1; 19 with the Stage 07 pages rebuilt at Steps 5 and 6)

The panel values are what the page's `<aside id="ds-panel">` carries; the parent registers the same
pair in `design/_nav.js`. The width row is the row's label in `responsive.md` Part B (the labels
there do not always carry the node: 1.1 is "1.0 Log in"). The motion row is keyed by the page file
in `motion.md` section 8; a new state page takes its base page's row.

| Page | Grey original | Panel (`data-node` / `data-state`) | Shell | Width row | robots (IA) | title |
|---|---|---|---|---|---|---|
| `connect-intercom.html` | `connect-intercom.html` | 3.3 / base | app: Sources current in the header tabs and the bottom tabs | 3.3 Connect Intercom | noindex, follow | Sift - 3.3 Intercom connect (in colour) |
| `sources-manage.html` | `sources-manage.html` | 3.6 / base | app: Sources current in the header tabs and the bottom tabs | 3.6 Manage a source | noindex, follow | Sift - 3.6 Source: manage (in colour) |
| `account-plan.html` | `account-plan.html` | 7.0 / plan | app: Account current in the bottom tabs, no header tab current (the header has three tabs); account shell | 7.0 Plan and limits | noindex, follow | Sift - 7.1 Plan and limits (in colour) |
| `account-profile.html` | `account-profile.html` | 7.0 / profile | app: Account current in the bottom tabs, no header tab current; account shell | 7.0 Profile | noindex, follow | Sift - 7.3 Profile (in colour) |
| `auth.html` | `auth.html` | 1.0 / base | public bar; auth card; compact site footer | 1.0 Log in | noindex, nofollow | Sift - 1.1 Log in (in colour) |
| `auth-signup.html` | `auth-signup.html` | 1.0 / signup | as 1.1 | 1.0 Sign up | noindex, nofollow | Sift - 1.0 Sign up (in colour) |
| `auth-reset.html` | `auth-reset.html` | 1.0 / reset | as 1.1 | 1.0 Reset | noindex, nofollow | Sift - 1.2 Reset password (in colour) |
| `auth-error.html` | `auth.html` (state not drawn) | 1.0 / error | as 1.1 | 1.0 Log in | noindex, nofollow | as `auth.html` |
| `auth-sso-error.html` | `auth.html` (state not drawn) | 1.0 / sso-error | as 1.1 | 1.0 Log in | noindex, nofollow | as `auth.html` |
| `auth-reset-expired.html` | `auth-reset.html` (state not drawn) | 1.0 / reset-expired | as 1.1 | 1.0 Reset | noindex, nofollow | as `auth-reset.html` |
| `auth-reset-sent.html` | `auth-reset.html` | 1.0 / reset-sent | as 1.1 | 1.0 Reset | noindex, nofollow | Sift - 1.2 Reset password, link sent (in colour) |
| `auth-reset-new.html` | `auth-reset.html` | 1.0 / reset-new | as 1.1 | 1.0 Reset | noindex, nofollow | Sift - 1.2 Reset password, new password (in colour) |
| `auth-reset-done.html` | `auth.html` (state not drawn) | 1.0 / reset-done | as 1.1 | 1.0 Log in | noindex, nofollow | as `auth.html` |
| `404.html` | `404.html` | 8.0 / base | app, no tab current | 8.0 Not found | noindex | Sift - 8.0 Page not found (in colour) |
| `500.html` | `500.html` | 8.1 / base | public bar; app footer | 8.1 Server error | noindex | Sift - 8.1 Server error (in colour) |
| `maintenance.html` | `maintenance.html` | 8.2 / base | public bar; app footer | 8.2 Maintenance | noindex | Sift - 8.2 Maintenance (in colour) |
| `privacy.html` | `privacy.html` | 9.0 / base | public bar; the breadcrumb in the frame, after the public bar and before `.public-main` (Q-33); `.public-main--wide` (Q-35); legal document; full site footer | 9.0 Privacy | index, follow | from `legal.md` block A |
| `terms.html` | `terms.html` | 9.1 / base | as 9.0 | 9.1 Terms | index, follow | from `legal.md` block A |
| `security.html` | `security.html` | 9.2 / base | as 9.0 | 9.2 Security and GDPR | index, follow | from `legal.md` block A |
| `sources-sync-error.html` | `sources-sync-error.html` | 3.0 / sync-error | app: Sources current in the header tabs and the bottom tabs | 3.5 Sync error | noindex, follow | Sift - 3.5 Sources, sync error (in colour) |
| `account-data.html` | `account-data.html` | 7.0 / data | app: Account current in the bottom tabs, no header tab current; account shell | 7.0 Data and privacy | noindex, follow | Sift - 7.2 Data and privacy (in colour) |
| `account.html` | `account.html` | 7.0 / base | app: Account current in the bottom tabs, no header tab current; account shell, identity block (7.0 only, Q-41) | 7.0 Account | noindex, follow | Sift - 7.0 Account (in colour) |

The row of 7.0 was added at Step 6 (Q-49): the owner replaced its plan line, and a Stage 07 page that
changes is rebuilt under the contract, as 3.5 and 7.2 were. The two rows before it were added at Step 5, by the owner's decision: 3.5 and 7.2 were assembled at
Stage 07, before the contract, and are rebuilt under it (3.5 kept a card its grey drops; 7.2 wears
the account section titles that became `h2`). Their robots value is the IA node's, `noindex, follow`
(`sources.md:74`, `account.md:57`); the Stage 07 pages carried `noindex, nofollow`.

Only 9.x carry a `description` and a `canonical`, both from `legal.md` block A; no other IA node of
the 16 gives one. The three new state pages draw what `auth.md` (States) and `microcopy.md` section
1 name; their structure is the base page's, plus the one message. A page is the state its grey
original draws: 3.3's grey draws the authorization-failed notice above the panel, and that is the
page (`sources.md` lists authorize, auth-failed, then sync loading; one grey page, so one colour page).
Added at Step 3, from the batch 1 questions.

---

## 2. Batches

One round (K = N, nothing waits for a later round), three batches, cut by flow and role. **One screen per agent, with all its states** (Step 3 rule: the unit of the agent and the unit of the roll-call are the same, or the numbers of a round do not add up); the unit is the IA node with the pages that show its states, so 1.0 Auth (nodes 1.0 to 1.2, one card) is one agent with six pages, and 7.1 and 7.3, two nodes the registry files as pages of 7.0, are one agent each. Neither of
the two patterns (`filtered-list`, `grouped-list`) stands on any of the 16 pages, so no batch has a
main pattern; each has a main organism instead, and an agent assembles no pattern either.

| Batch | Agents and pages | Main organism | Why together, why in this order |
|---|---|---|---|
| **1, the contract gate** | 4 agents, one page each: 3.3, 3.6 (Flow 1, the rest of Sources); 7.1, 7.3 (Account) | app shell; account shell (7.x); provenance list and action bar (3.6, 7.1) | All four stand in the app shell beside screens already in colour, and they carry most of the Step 1 decisions (`.section-note`, `.src-confirm`, `.acct-meter`, the limits form of `.provlist`, `.actionbar` closing a panel). The contract meets the most new system here, on 4 pages, not 16 |
| **2, auth** | one agent: the screen 1.0 Auth with all 6 of its pages (1.1, 1.0, 1.2 and the 3 new states) | auth card; public bar; compact site footer | One flow, one card, one set of strings; split, the six pages would drift in details. Gate item: the contrast of `.notice--error` inside the card (B-19 left it to be measured here) |
| **3, public and system** | 6 agents, one screen each: 9.0, 9.1, 9.2 (legal); 8.0, 8.1, 8.2 (system) | legal document with its contents list (9.x); state block (8.x) | The two remaining roles, independent of each other. A's breadcrumb is Home › page (Step 2 decision, `docs/decisions.md`) |

**Who does what between batches (the parent).** After a batch's gate: register its pages in
`design/_nav.js` (`state: 'colour'`, the new auth states as new `states`), then move every link that
already-coloured screens point at the grey copy of these pages onto `design/`:

| After batch | Links to move | On |
|---|---|---|
| 1 | `../wireframes/connect-intercom.html`, `../wireframes/sources-manage.html` | `sources.html`, `sources-empty.html`, `sources-sync-error.html` |
| 1 | `../wireframes/account-plan.html`, `../wireframes/account-profile.html` | `account.html`, `account-data.html`, `index.html` (See plans and limits) |
| 2 | `../wireframes/auth.html`, `../wireframes/auth-signup.html` | `index.html` |
| 3 | `../wireframes/privacy.html`, `terms.html`, `security.html` | `index.html`, `account-data.html` |

An agent links to the `design/` name even when that page is not built yet (a batch 1 page may link
to `privacy.html`); Step 6 walks every link of the registry.

**The example screen, one for the whole stage: `design/evidence.html`.** The cleanest assembled
screen: built at Stage 09 Step 5 from the finished system, no link to `wireframes/` in its body, no
stale `kit.css` reference in its comment. The agent copies from it the head lines, the
`.ds-shell` / `#ds-panel` / `.ds-stage` / `.ds-canvas` wrapper and the closing `_nav.js` script,
nothing else: the app bar, tabs and footer come from `design/kit/shell.html`.

**Product language: English,** `lang="en"`.

---

## 3. Canonical data

Named once for the stage, handed to every agent verbatim. Taken from the grey pages (`conventions.md`
line 29: the screen that owns a datum names it in its header comment).

- **Workspace:** Northwind workspace. **Person:** Alex Rivera, `alex@northwind.io`.
- **Corpus:** 3,750 feedback items: CSV 840, Intercom 2,910.
- **By age (2.0):** last 7 days 702, last 30 days 2,904, last 90 days 3,480. The first and the third are example
  numbers added 2026-12-23 with the open filter (A11-1).
- **Intercom:** connected by OAuth, live connection, synced 2 hours ago; PII is scrubbed by default.
- **Plan:** Growth, 5 seats, billed annually, renews 1 September 2026. Limits: feedback items
  "3,750, unlimited"; sources "2 of 3"; seats "5 of 5".
- **Free plan, for reference:** up to 250 feedback items a month, 1 source.
- **Legal pages:** last updated 19 July 2026. SOC 2 Type II: "planned", with no year (B-32, `[?]`).
- **Password reset link:** expires in 30 minutes.
- **The prototype's today** (assumption, no source): 4 August 2026, which is what "synced 2 hours ago",
  "renews 1 September 2026" and "last updated 19 July 2026" read as together.

A number, a name or a date an agent needs and this list lacks is an order to the parent, not a guess.

---

## 4. The subagent contract (Контракт субагента), closed

**Closed on 2026-12-30.** It served Stage 12, which built the colour pages from the grey ones, and stays as
the record of what those agents were told. A new screen or state starts from `handoff/docs/one-shot.md`.

*Kept in the language the agents received it in: the text below is the contract handed verbatim to
every rollout agent at Stage 12 (from the course pack), so translating it would change the record of
what they were told. Every other section of this file is English.*

Текст нижче отримує КОЖЕН агент розкотки дослівно, з пʼятьма підстановками батька зверху. Не
переказується і не скорочується: двадцять агентів з різними інструкціями збирають двадцять різних
продуктів.

```
ПІДСТАНОВКА БАТЬКА (заповнюється перед кожним запуском, жодне значення агент не вгадує)
(1) Твої сторінки і стани: <файли в design/, з рядка таблиці 1b у design/kit/docs/rollout.md>
(2) Вузол IA на кожну: <X.Y і ia/docs/pages/<вузол>.md>
(3) Канонічні дані: <розділ 3 rollout.md, вставлений текстом>
(4) Екран-приклад: design/evidence.html (один на весь етап)
(5) Мова продукту: en, тобто <html lang="en">
Плюс рядок 1b твоїх сторінок: панель (data-node / data-state), оболонка, рядок ширини, robots, title.
```

**ЧИТАЄШ ОБОВʼЯЗКОВО, до першого рядка розмітки:**
- свій сірий екран `wireframes/<сторінка>.html`: структура, склад блоків, порядок, текст як орієнтир;
- `wireframes/_nav.js`: у сірому шапка, футер і нижні таби НЕ лежать у html екрана, їх домальовують
  рендер-функції (`wfHeaderHTML`, `wfAppFootHTML`, `wfBottomTabsHTML`, атрибути `data-wf`). Зібраний
  лише з html екран вийде без шапки. Звідти береш, ЩО стоїть і яка вкладка активна, а не розмітку;
- свої рядки в `wireframes/docs/screens.md` і `wireframes/docs/conventions.md`;
- `voice/docs/microcopy.md`: секцію свого екрана, спільні секції A і B, і вступ файлу;
- `ia/docs/pages/<вузол>.md`: SEO-рядок, стани, блоки;
- `design/kit/docs/responsive.md`, Part B: рядок своєї сторінки (мітку дає батько);
- `design/kit/docs/motion.md`, розділ 8 «Screen to moments»: рядок своєї сторінки за іменем файлу;
- `design/kit/docs/architecture.md`, розділ «Usage rules»;
- `design/kit/<компонент>.html` кожного компонента, що стоїть на твоїй сторінці: блоки «Коли
  вживати» і «Обмеження» (Limits). Саме вони не дають узяти не той компонент;
- `design/kit/shell.html` (оболонка) і, на 1.x і 9.x, `design/kit/site-footer.html`;
- `design/system/CLAUDE.md`;
- екран-приклад `design/evidence.html`, повністю.

**КАРКАС ФАЙЛУ, рівно так:**
- `<!DOCTYPE html>`, `<html lang="en">`, `<meta charset="UTF-8">`,
  `<meta name="viewport" content="width=device-width, initial-scale=1.0">`. Без viewport замір 360
  на прийманні недійсний, і сторінка провалиться з причини, якої в її файлі немає.
- `<meta name="robots">` зі значенням з рядка 1b (воно з вузла IA). `<title>` з рядка 1b. Обидва з
  рядка 1b, а НЕ з екрана-прикладу: приклад несе `noindex, nofollow`, а вузол твоєї сторінки може
  казати інше. На 9.x ще
  `<meta name="description">` і `<link rel="canonical">` з `ia/docs/pages/legal.md`, блок A, дослівно.
  Інших SEO-тегів (hreflang, OG, JSON-LD) не додаєш: їх немає ні в сірому, ні на 0.0 у кольорі.
- Сторінка стану (`auth-error`, `auth-sso-error`, `auth-reset-expired`) несе `title` своєї базової
  сторінки і `noindex`: вузол IA один на екран, стан це його демонстрація.
- Підключення, як у прикладі, і тільки вони: `system/index.css`, `_panel.css`, `_theme.js` у голові;
  `<script src="_nav.js"></script>` перед `</body>`.
- **Шрифти не підключаєш узагалі:** ні `fonts.googleapis`, ні `preconnect`. Гарнітура приходить
  першим `@import` у `system/index.css` (Stage 12 Step 1).
- Обгортку панелі копіюєш з прикладу дослівно: `.ds-shell` > `<aside id="ds-panel" data-node=".."
  data-state=".."></aside>` + `.ds-stage` > `.ds-canvas`. Значення пари з рядка 1b. Панель живе у
  файлі сторінки, тому ставиш її ти; реєстр `design/_nav.js` веде батько, ти в нього не пишеш.
- Коментар-шапка після `</head>`: «<вузол> <назва>. COLOUR COPY of wireframes/<файл>.», партія, і що
  ти вирішив дослівно за цим контрактом. Без em dash. Без слів, які ловить самоперевірка нижче
  (`transition`, `animation`, `@media`...): прилад механічний і не відрізняє коментар від коду.

**ОБОЛОНКУ БЕРЕШ З `design/kit/shell.html`, а не з прикладу і не з сусіднього екрана:**
- блок 1, спрайт іконок, цілим, як там стоїть; бракує іконки, це замовлення;
- блоки 2-4, app shell (`.app`, `.appbar`, `.appmain`, `.appfoot`, `.bottomtabs`): на 3.3, 3.5, 3.6,
  7.1, 7.2, 7.3, 8.0. Розмітка ОДНА: дві форми (таби в шапці від 37.5rem, нижні таби вужче) це та сама розмітка
  на двох ширинах, адаптація живе в css. Активна вкладка за сірим (`data-active`), на 8.0 жодної. У
  шапці лише три вкладки (Synthesis, Sources, Briefs): на сторінках акаунта поточна тільки нижня
  вкладка Account, у шапці жодна (`app-header.html`);
- публічна смуга `.public-bar` (низ `shell.html`): на 1.x, 8.1, 8.2, 9.x;
- футер: 8.1 і 8.2 `.appfoot` з рядком свого екрана; 1.x `.site-footer--compact`; 9.x повна форма
  `.site-footer` (за IA, backlog B-22, хоча сірий малює один рядок). Розмітку футера береш з
  `design/kit/site-footer.html`.

**ЯК ЗБИРАЄШ:**
- структура і склад блоків з сірого; вигляд тільки класами системи; сторінка компонента каже, яка
  розмітка в нього правильна, і ти її не переписуєш;
- стала композиція підключається патерном, а не збирається з деталей. На 16 сторінках партій 1-3
  патернів немає (`filtered-list`, `grouped-list` там не стоять), тому там їх не збираєш і не
  вигадуєш нових. На 3.5 стоїть `grouped-list`, як на 3.0 і 3.4 (`design/kit/grouped-list.html`):
  його підключаєш обгорткою патерну, а не складаєш з групи заголовків і списків;
- ширину не вирішуєш: рядок `responsive.md` каже, що відбувається, і це вже робить система;
- рух не вирішуєш: рядок `motion.md` розділу 8 каже, що рухається, і це вже робить система. Нічого
  не анімуєш і не додаєш;
- інтерфейсний текст з `microcopy.md`: рядок у секції екрана це поточна редакція; рядок, спільний для
  екранів, живе раз (A, B або рядок-власник); журнали was/now це історія, ніколи не джерело. Тіло
  юридичних сторінок 9.x з сірого дослівно, крім одного речення SOC 2 (секція 9 і `legal.md`, блок C);
- SEO-копія з вузла IA дослівно. Знайшов у ній em dash або помилку, ставиш як є і пишеш питання;
- робиш ВСІ стани свого рядка 1b, а не лише основну сторінку;
- **свідомі розбіжності з сірим, вже вирішені власником, НЕ зупинка:** «Log out» замість «Sign out»;
  `aria-label="Sections"` на навігації; SOC 2 «planned» без року; хлібна крихта 9.x «Home › <сторінка>»
  без «Legal» (Step 2); чотири рядки помилок auth і три сторінки станів auth, яких сірий не малював;
  `.breadcrumb` на 9.x замість `.legal-crumb`; `.auth-title` на `h1` у картці. Будь-яка ІНША
  розбіжність сірого і `microcopy.md` це зупинка і питання, а не тихий вибір однієї з двох редакцій;
- внутрішні `href` ведуть на `design/`-імена, навіть якщо такої сторінки ще немає. На `wireframes/`
  не веде жоден лінк у тілі сторінки: сірий оригінал відкривається з панелі, і це робить `_nav.js`;
- імʼя файлу стану: той самий суфікс, що в рядку 1b, один-в-один.

**ПИШЕШ:** тільки свої `design/<сторінка>.html` з рядка 1b.
**НЕ ПИШЕШ НІКОЛИ:** `design/_nav.js` · `design/system/**` · `design/kit/**` · `voice/docs/**` ·
`ia/docs/**` · `wireframes/**` · чужі сторінки `design/`.

**ЗАБОРОНЕНО У ФАЙЛІ СТОРІНКИ, нульова толерантність:** `@media` · `transition` · `animation` ·
`@keyframes` (і `@starting-style`, `@view-transition`, рух скриптом) · тег `<style>` · атрибут
`style` · будь-який hex, `px` або назва шрифту повз токен · клас, якого немає в системі. Увесь
вигляд продукту приходить з `system/index.css`. **Виняток рівно один:** атрибути всередині inline
SVG іконки (`fill`, `stroke`, `width`, `height`, `viewBox`, `d`, `cx`...). Hex ПОЗА `<svg>` це дефект.
Класи обгортки панелі (`ds-shell`, `ds-stage`, `ds-canvas`) це службовий шар перегляду, не вигляд
продукту, і вони дозволені.

**БРАКУЄ ЧОГОСЬ, ЗУПИНЯЄШСЯ.** Компонента, варіанта, стану, токена, іконки, рядка тексту або
канонічного числа немає: не малюєш, не підбираєш схоже, не лишаєш порожнє місце. Видаляєш свою
чернетку цієї сторінки з `design/` (напівзібрана сторінка потрапляє в реєстр і виглядає готовою) і
здаєш замовлення рядком:
`чого бракує → на якій сторінці → у якій зоні → що каже сірий оригінал (файл:рядок)`.
Батько заводить бракуюче в систему повним набором і запускає на цю сторінку НОВОГО агента з тим самим
контрактом. Інші свої сторінки, яким нічого не бракує, доробляєш.

**САМОПЕРЕВІРКА ПЕРЕД ЗДАЧЕЮ, по кожному своєму файлу (з кореня репо).** Приймання (браузер, заміряні
360, обидві теми, `/impeccable critique`) робить батько, не ти. Ти проганяєш лише це, і всі три числа
мусять бути 0:
```
F=design/<сторінка>.html
grep -cE '@media|@keyframes|@starting-style|@view-transition|transition|animation|<style|style=|font-family|fonts\.googleapis|preconnect|Inter\b|IBM Plex' "$F"
sed -E 's/<svg[^>]*>//g' "$F" | grep -cE '[0-9]px'
sed -E 's/<svg[^>]*>//g; s/<symbol[^>]*>.*<\/symbol>//g; s/<path[^>]*>//g' "$F" | grep -cE '(^|[^"&A-Za-z0-9])#[0-9a-fA-F]{3,8}\b'
```
і порожній вивід цього (клас поза системою):
```
comm -23 <(grep -oE 'class="[^"]*"' "$F" | sed 's/class="//;s/"$//' | tr ' ' '\n' | grep . | sort -u) \
  <(cat design/system/*.css design/system/components/*.css design/system/patterns/*.css | perl -0777 -pe 's{/\*.*?\*/}{}gs' | grep -oE '\.[A-Za-z][A-Za-z0-9_-]*' | sed 's/^\.//' | sort -u) \
  | grep -vxE 'ds-(shell|stage|canvas)'
```
Плюс: `grep -c 'wireframes/' "$F"` рахує лише рядок коментаря-шапки, жодного `href`; `grep -c "$(printf '\342\200\224')" "$F"` = 0 (em dash, записаний байтами, щоб його не було в цьому файлі).

**ЗДАЄШ, пʼять списків, і останні два найцінніші:**
1. зроблені файли;
2. перекличка числом: «сторінок N, з них станів K», проти свого рядка 1b;
3. замовлення на систему (рядки формату вище);
4. **питання, які довелося поставити або на які довелося здогадуватись,** з документом, який мав
   би на них відповісти. Здогадався мовчки, значить сховав дефект документації: агент, що спитав,
   коштує дешевше за агента, що вгадав;
5. рядки тексту, яких не знайшов у `microcopy.md`, і розбіжності сірого з `microcopy.md`.

---

## 5. Additions log

Everything the rollout added to the system, the registry or the text, with who asked and why the
Stage 07 inventory, built from the whole grey product, did not see it. The reason matters more than
the addition: it says where the inventory looks past things. Rows A-1 to A-10 were added by the
parent at Step 1, before any agent ran, from the backlog rows the rollout met.

| # | Added | Where, level | Asked by (page, zone) | Why the Stage 07 inventory did not see it |
|---|---|---|---|---|
| A-1 | `.section-note` | component, level 1 (atom) | S6-1: 3.6 twice, 7.1 once; a note under a section heading | The grey draws the note as a screen-local `.src-note`; no component page offered a body paragraph under a section heading, and the inventory has no row for it (found at Stage 09 Step 6) |
| A-2 | `.site-footer`, full and compact | component, level 3 (organism, shell) | B-22: 9.x (full, by IA), 1.x (compact) | The grey draws the 9.x and 1.x footers as the one-line app footer (`wf-appfoot`), so the inventory counted them as App footer; the full footer stood on 0.0 alone and was filed as a one-off |
| A-3 | `.src-confirm` | `one-off.css` | B-08: 3.6, the inline disconnect confirm | The inventory listed 3.6's confirm as the dialog until Stage 09 Step 6 corrected the row; the grey draws it inline, a block on one screen |
| A-4 | `.acct-meter`, `-fill`, `-fill--full`, `-label` | `one-off.css` | B-15: 7.1, the seat meter | Listed as a one-off in the Stage 07 inventory and declared nowhere in the system (the Stage 08 Step 9 dry run found it). Its near-limit and over-limit forms stay open: IA names them, no grey page draws them |
| A-5 | `.legal-title` | part of `legal-doc` | B-21: 9.x, the page title | The inventory took the legal document as one form ("crumb, H1, meta, TOC, prose, related") and never put the title size to a value decision |
| A-6 | `.auth-title` (was `.auth-h2`) | part of `auth-card` | B-20: 1.x, the page `h1` inside the card | The system took the card's heading for an `h2`; the grey's page `h1` sits inside the card, so a copied 1.x would have had no `h1` (the Stage 08 Step 9 dry run and the Stage 09 reader) |
| A-7 | `.notice--error` inside the auth card | usage (`notice.html`, Limits) | B-19: the SSO failure and the expired link | No grey page draws a form-level error: the states are named only in `auth.md` |
| A-8 | `auth-error`, `auth-sso-error`, `auth-reset-expired` | three state pages, batch 2 | B-05: 1.1 and 1.2, States | The inventory reads the grey, and the grey never drew these states, so they could not be in it |
| A-9 | Four auth error strings | `microcopy.md` section 1 | B-18: 1.1 and 1.2 | Same cause as A-8: no grey page, so no string; `field.html` carried a `[?]` |
| A-10 | Three usage limits: `.acct-row` text only, a limits form of `.provlist`, `.actionbar` closing a panel | Limits lines on `account-row.html`, `provlist.html`, `actionbar.html` | B-13, B-14, B-16: 7.1 | The Stage 08 Step 9 dry run: the plan summary, the limits list and the mid-panel action row were never put to the component or one-off question |

| A-11 | `.panel`, `.panel-t` | component, level 3 (organism); `.src-confirm` left `one-off.css`, 3.6 renamed to `.panel` (moved by 0 px, the `.app` screenshots byte-identical at 360 and 1280, both themes) | Batch 1, the 3.3 agent: the authorize panel (`connect-intercom.html:11`); backlog R12-1 | The inventory read the grey by class name: `.src-panel` (3.3) and `.src-confirm` (3.6) are two names for one anatomy, so each looked single. The panel had no row at all; the confirm was filed as a one-off, then as a dialog, then as a one-off again |
| A-12 | `.src-scopes`, `.src-scope-ic` (mark `i-check`) | `one-off.css` | Batch 1, the 3.3 agent: the scope list (`connect-intercom.html:14-16`); backlog R12-2 | It did see it: "OAuth scope list, 3.3, one screen" is in its one-off list. It was never declared, and the Step 1 debt list was read from the backlog, where it never had a row. The same hole as A-4, the seat meter |
| A-13 | The account nav without node numbers | `microcopy.md`, Account nav row | Batch 1, the 7.1 and 7.3 agents (Q-5) | Not the inventory's: text. The grey sets the prototype's node numbers into the nav, the kit and the colour 7.0 and 7.2 left them out, and the microcopy row kept them. The owner: no numbers |
| A-14 | `.field-label-link` | part of `field-label` (level 1, atom): css, `field-label.html`, the `field.html`, `form.html` and `kit.html` specimens, the inventory register row; `_nav.js` states line | Batch 2, the 1.1 agent: "Forgot password" (`wireframes/auth.html:55`, `wf-auth-forgot`); backlog R12-6, Q-20 | It did see it: "label plus a trailing link" is a content form of Field label in the inventory, with `wf-auth-forgot` mapped to that family. It counted the form and never put the link inside it to a class, an ink or a target; `field.html` marked the class `[?]` and `field-label.html` drew `.link--muted`, two answers and no decision |
| A-15 | `i-clock` | the icon sprite (`shell.html`, `icons.html`), carried by every screen: one line added to 37 colour pages, moved by 0 px (the sprite is hidden) | Batch 3, the 8.2 agent: the state glyph (`wireframes/maintenance.html:40`, an empty `wf-state-ic`); Q-27 | The grey draws every state glyph as the same empty circle, so the inventory counted one icon zone and never asked which glyph each state carries; the sprite was sized to the colour sample, which had no planned wait |
| A-16 | the note zone of the state block, a `.notice` before the exits | usage, no css: `state.html` (Properties, Anatomy), `notice.html` (When), the `state.css` header, the inventory register row | Batch 3, the 8.2 agent: "This is planned downtime..." (`wireframes/maintenance.html:43`); Q-28 | The inventory's content form for the state block is "icon, title, one explanation, at least one exit"; 8.2 was the one grey screen that put a notice inside it, and it was never in colour before |

Rows from the batches are added here as they are made, A-17 onwards, by the parent only.

---

## 6. Questions from subagents

Every question an agent had to ask, or had to guess at, with the document that should have answered
it. An agent reads the documentation of Stages 08 to 11 with a clean context and sees it for the
first time, so the fanout is a mass run of a first reader. Stage 13 takes this section as the first
half of its `onboarding-gaps.md`; it keeps its own name for that reason.

| # | Batch, agent, page | Question, or what it guessed | Document that should have answered | Answer, or what changed | Class |
|---|---|---|---|---|---|
| Q-1 | 1, 3.3 | STOP. `.src-panel`, `.src-scopes`, `.src-scope-ic` are not in the system; the page was not written | `inventory.md` lists the scope list as a one-off (line 165) that was never declared; the panel has no row at all | The owner, Step 3: the component `panel` (A-11) and the one-off scope list (A-12); a NEW agent built the page on them | system gap the Step 1 debt list missed |
| Q-2 | 1, 3.3 | The scope mark: the grey draws an empty square; which glyph | `icons.html`, `iconslot.html` | The owner, Step 3: `i-check` from the sprite, secondary ink (A-12) | icon |
| Q-3 | 1, 3.3 | Which state is the page: the grey draws only auth-failed | `rollout.md` 1b | The grey's state; 1b now says so | contract |
| Q-4 | 1, 3.3 | "Try again" leads to `synthesis-loading.html` (the grey's target) | `sources.md`, the 3.3 flow | As the grey | IA |
| Q-5 | 1, 7.1 and 7.3 | The node numbers 7.1 to 7.3 before the account nav items: the grey and `microcopy.md:360` draw them, the kit page and the colour 7.0 and 7.2 do not | `account-shell.html`, `microcopy.md` | The owner, Step 3: no numbers; the microcopy row now says so (A-13) | text against the kit |
| Q-6 | 1, 7.1 and 7.3 | Which tab is current on an account page: the header has no Account tab | `rollout.md` 1b, `shell.html` | 1b and the shell line of the contract now say it | contract |
| Q-7 | 1, 3.6, 7.1 and 7.3 | robots: the example says `noindex, nofollow`, row 1b says `noindex, follow` | `rollout.md` 4 | 1b, as the contract said; the contract now says "not from the example" | contract |
| Q-8 | 1, 7.3 | The password field: the grey's `value="northwind-2026"` against "(password)" in `microcopy.md` | `rollout.md` 3, `microcopy.md` | Kept the grey's masked value; "(password)" names the masked field, not a string | canonical data |
| Q-9 | 1, 7.3 | Log out is a link that ends a session: a link or a button | `link.html`, `account.md` | The grey's link to 0.0 ("Log out (to 0.0)") | kit |
| Q-10 | 1, 7.1 | The account section titles are a `div` (`.acct-section-t`), `microcopy.md` types them `h2` | `account-shell.html` | As the kit and 7.2; the heading structure of the account panel goes to Step 5 as a system question | system, accessibility |
| Q-11 | 1, 7.1 | `.provlist` reads label then value and drops the grey's right-aligned value column | `provlist.html`, Limits | The owner's B-02 and B-14, as decided | kit |
| Q-12 | 1, 7.1 | `.actionbar` mid-panel: it closes the Seats block | `actionbar.html`, Limits | As B-16 | kit |
| Q-13 | 1, 3.6 | A lone ghost button under a section note, with no wrapper | `section-note.html`, `button.html` | Accepted; the spacing measured as the system gives it | kit |
| Q-14 | 1, 3.6 | The brand: "SIFT" in `microcopy.md` A, "Sift" in the shell markup | `microcopy.md` A | The component sets the word in capitals; the screen shows SIFT, no difference | text |
| Q-15 | 1, 3.6 | Breadcrumb markup taken from the sample screens rather than `breadcrumb.html` | the contract's reading order | The same markup; no defect | contract reading |
| Q-16 | 1, 7.1 | `microcopy.md:354` (the 7.0 card) reads "Free plan. 3,750 of 5,000", against the canonical Growth plan | `microcopy.md` | The Voice Step 1 snapshot rows of the colour pages; Step 6 (B-31 remainder) **Still open at Step 6:** the reconcile found the same line on the grey 7.0 and on the colour 7.0, so it is not only a stale row; the row keeps the page and the question goes to the owner as Q-49. | text, stale |
| Q-17 | 1, 3.3 (second agent) | No phase strip: `blocks.md` Type 4 names a step indicator, the grey draws none | `sources.md`, the grey | As the grey. The register in `inventory.md` lists the phase strip on 3.3, and the grey 3.3 carries no `.steps`: a register row that says more than the grey, for the Step 5 census. **Settled at Step 5 by measurement:** neither corpus draws a strip on 3.3; the register now reads 2.1, 2.2, 3.2, 6.1, 6.2 and 6.3 with its generating state (`census.md`, the third measurement) | inventory against the grey |
| Q-18 | 1, 3.3 (second agent) | The order inside the panel: note, scope list, button | `panel.html` "Copy this", the one-off comment | Answered by the documents; no defect | none, the documents answered |
| Q-19 | 1, 3.3 (second agent) | "Try again" as a link (`a.btn`), not a button | the grey, `button.html` | As the grey: it leads to a page | none |
| Q-20 | 2, 1.0 Auth | ORDER. "Forgot password" has no 44px target: `.link` as `field.html` shows it gives 21px; the grey's `wf-auth-forgot` is 44 (`_wf.css:555`). It did not take `.link--action` (a permanent underline and another ink: an undeclared variant) | `field.html` (marks the class `[?]`), `field-label.html` (shows `.link--muted`), `conventions.md` section 5 | The owner, Step 4: a part of the field label, `.field-label-link` (A-14; backlog R12-6 closed). A NEW agent rebuilt 1.1, 1.1 error and 1.1 SSO error on it. The first agent built the page rather than stopping, because `field.html` named a class; the order came with it | system gap the kit had already marked `[?]` |
| Q-21 | 2, 1.2 | Two filled buttons on the reset page (step 1 and step 3): R1 says one per screen, and its source column names "1.0 reset draws three steps with one fill each" without saying what follows | `architecture.md` R1 | The owner, Step 4: R1 counts per step card on 1.2, as it counts per section on 0.0; written into R1 (`architecture.md`, `architecture.html`), the Limits of `button.html` and new Limits on `auth-card.html`. The pages do not change | usage rule against the grey |
| Q-22 | 2, 1.1 and 1.0 | The divider and the SSO button stand after the `<form>` in `auth-card.html`, inside it in the grey; tied back with `form=` and `formaction` | `auth-card.html` "Copy this" | As the kit page; it should say why | kit |
| Q-23 | 2, 1.1 error | "reset your password" in the mismatch line is plain text, not a link | `microcopy.md` section 1 | As the row: it gives no link | text |
| Q-24 | 2, 1.1 error and SSO error | The email field keeps `alex@northwind.io` as a value on the error states, so the form reads as a retry; the grey draws no value | `auth.md` States | A guess the critique called right (the password is cleared, the email kept); `auth.md` should say it. The second agent on 1.1 (Step 4) left the field empty: the same document read two ways | IA |
| Q-25 | 2, the three states | Added `role="alert"` on the two notices and `aria-invalid` on the mismatched field: `notice.html` and `field.html` say nothing | `notice.html`, `field.html` | Left on the pages; now two notices of eight carry a role. Settled with R12-4 at Step 5 | system, accessibility |
| Q-26 | 2, all six | The brand: "SIFT" in `microcopy.md` B, "Sift" in the shell markup | `microcopy.md` B | As Q-14 | text |
| Q-27 | 3, 8.0 and 8.1; STOP on 8.2 | The state block requires a glyph; the grey draws an empty circle on all three. 8.0 and 8.1 took `i-alert` (as 2.3); 8.2 stopped: `i-alert` paints a planned stop as a failure, and the sprite has no neutral glyph | `state.html` (icon zone "required", no rule for which), `icons.html` | The owner, Step 4 ("as you recommend"): `i-alert` stays on 8.0 and 8.1; `i-clock` enters the sprite for 8.2 (A-15), and `state.html` names the glyph by the kind of state | system gap (icon) |
| Q-28 | 3, 8.2 (with the STOP) | The grey puts the notice "This is planned downtime..." inside the state block, between the explanation and the button; `state.html` names four zones and no notice | `state.html`, `notice.html` Limits | The owner, Step 4: allowed, as the optional note zone of the centred block, 8.2 only, no css (A-16); written as a zone on `state.html` and a When line on `notice.html`, since Limits carry usage rules only | kit |
| Q-29 | 3, 8.2 and 8.1 | Which main stands under the public bar for a lone state, `.appmain` or `.public-main`: only `.appmain` centred its only-child state | `shell.html`, `rollout.md` 1b | `.public-main`, as 8.1 built it; the screen shell now centres a lone state in either main (fixed in the system at the gate) | contract, system |
| Q-30 | 3, 8.0 to 8.2 | robots `noindex` in the 1b row against `noindex, nofollow` in the grey and the example | `rollout.md` 1b, `system.md` | 1b, which is what `system.md` asks | contract |
| Q-31 | 3, 8.0 and 8.1 | `system.md` names a search or four quick links on 8.0, an apology and a status link on 8.1; the grey and `microcopy.md` give two exits and no apology | `system.md` | As the grey and `microcopy.md`; the voice forbids the apology. The `system.md` lines are stale | IA, stale |
| Q-32 | 3, 9.0 to 9.2 | The footer: `microcopy.md` B keeps the grey one-liner ("Sift · Privacy · Terms · Security and GDPR · Home"), IA and 1b ask for the full site footer, whose strings live only on 0.0; Home has no slot in the full form | `microcopy.md` B, `footer.md` | The full form with the 0.0 strings; Home stays in the related line. The B row is stale, Step 6 | text, stale |
| Q-33 | 3, 9.0 to 9.2 (not asked: found at acceptance) | Where the breadcrumb stands on 9.x. All three agents put it inside the column; the crumb is a frame band with its own gutter, so in a column its text stands 22px right of the title (16 at 360), the title sits on its hairline with no gap, and at 360 it collapses to "Home" because its query meets the column (328px) instead of the frame | `legal-doc.html` ("placed by the screen"), `breadcrumb.html` | The owner, Step 4: in the frame, between `.public-bar` and `.public-main`, never in a column; written on `breadcrumb.html` (When), `legal-doc.html`, both css headers and the 9.x rows of 1b; 9.0 to 9.2 rebuilt by a new agent | kit, placement |
| Q-34 | 3, 9.1 and 9.2 | The IA section outlines (`legal.md`: "Plans and billing", "Sub-processors") differ from the grey text, which the pages carry verbatim | `legal.md` | The grey, as block C says; the outline lines are stale | IA, stale |
| Q-35 | 3, 9.0 to 9.2 | The wide column `.public-main--wide` is stated only in a `legal-doc.css` comment, nowhere in the contract | `legal-doc.html`, `rollout.md` 1b | As `legal-doc.css`; the three agents agreed | contract |
| Q-36 | 3, 9.2 | The 0.0 footer legal row in `microcopy.md` reads "signal from CSV and Intercom" (DIV-1) against "feedback" on the kit and on 0.0 | `microcopy.md` 0 | As the kit and 0.0; the row is stale, Step 6 **Closed at Step 6:** section 0 reads "feedback". | text, stale |
| Q-37 | 3, 9.0 and 9.2 (second round) | Where to copy the full site footer from: `site-footer.html` "Copy this" shows the full form elided and without its Product column, so one agent copied a sibling page and the other wrote it from the 0.0 strings | `site-footer.html` (Copy this) | The markup came out the same on all three (one hash), by luck of the siblings; the kit page should write the full form out. **Closed at Step 5:** "Copy this" writes the full form out, both columns, the three legal links and the `aria-current` rule; the three rebuild agents copied it from there | kit |
| Q-38 | Step 5 rebuild, 3.5 | `microcopy.md` section 3 still holds the Step 1 edition of the 3.5 rows (h1 "Intercom sync failed", "Retry sync"); the grey has h1 "Sources", "Try again", as the "Stage 04 reopened" log rows. The contract says a grey against `microcopy.md` difference is a stop; the agent built from the grey, because the section's own head says those rows are not brought up to date | `microcopy.md` section 3 head; contract section 4 | The grey, which the Stage 07 page already carried: the rebuilt 3.5 has the same text, word for word, but for the card it dropped. The rows are a known debt (B-31), brought up at Step 6. The stop rule should name the sections `microcopy.md` itself marks stale **Closed at Step 6:** section 3 brought to the page; the old 3.5 rows dropped. | text, stale; contract |
| Q-39 | Step 5 rebuild, 9.1 | The public block of `shell.html` stands in `.appframe`; the agent copied it, and its own self-check caught the class | `shell.html` | `.app`, as every product page; `shell.html` now says in both block comments that `.appframe` is the stand's exhibit frame | kit |
| Q-40 | Step 5 rebuild, 9.1 | `legal-doc.html` "Copy this" showed the crumb as Home › Legal › page, against the Step 2 decision (Home › page) | `legal-doc.html` | Home › page; the sample corrected | kit, stale |
| Q-41 | Step 5 rebuild, 7.2 | `account-shell.html` put the identity block on 7.0 and 7.2; the grey 7.2 draws none | `account-shell.html` | As the grey: 7.0 only. The Stage 07 7.2 carried one; the kit page, the css header and the register recounted | kit, stale |
| Q-42 | Step 5 rebuild, 7.2 | `microcopy.md` 7.2 reads "redacted on ingest", the grey "scrubbed on ingest" | `microcopy.md` section 7 head | The grey, as the screen already said; a known debt (B-31), Step 6 **Closed at Step 6:** section 7 reads "scrubbed on ingest". | text, stale |
| Q-43 | Step 5 rebuild, 9.0 to 9.2 | `microcopy.md` B still lists the grey one-line legal footer and a "SIFT" bar brand in capitals; the kit draws the full footer and "Sift" | `microcopy.md` B | As the kit (Q-32); B is brought up at Step 6 **Closed at Step 6:** section B as the kit: the full site footer, "Sift". | text, stale |
| Q-44 | Step 6 reconcile, 0.0 | The SEO copy on 0.0 (grey and colour alike) differs from `home.md` blocks B and C: the problem H2 and paragraph ("The evidence is there. It just never makes it into the room." against "Your signal is scattered. Your roadmap pays for it."), the brief H2 and paragraph ("Read a real one before you sign up" against "Share a brief the room can read"), the pricing paragraph (adds "Plan names, limits, and prices are early hypotheses, not final."); `home.md` H2s of blocks 5 and 8 have no twin on the page | `ia/docs/pages/home.md` B and C | **The owner, 2026-12-15, as recommended:** `home.md` blocks B and C and `ia/home.html` (the SEO block and the mockup's headings) synced from the page, as Step 2 did for the 9.x titles; the page is the newer edition (the block bank rebuild). The differentiator and the final CTA keep no H2: one is the trust block's Traceability card, the other stands in the footer band. The same pass fixed the IA defect under it: `home.md` "Content blocks", "Components" and "Adaptive" still described the July plan (trust strip, a demo, a final CTA block, a two-column hero) while three blocks of the page (FAQ, data links, the problem cards) had no line; they now list the page's composition by block bank row, and `ia/home.html` (the spec table and both mockups) was redrawn from it, its bar made to wrap at 360 | IA, stale |
| Q-45 | Step 6 reconcile, 3.4 | The colour 3.4 footer reads "Sift workspace · no sources connected yet, PII scrubbed by default"; the grey 3.4 carries the section A footer ("feedback from CSV and Intercom") | none recorded | The row takes the page and names it as the 3.4 form of the A footer. **The owner, 2026-12-15:** keep; the grey line is false on a workspace with no source | text |
| Q-46 | Step 6 reconcile, 6.3 generating | The colour `share-link-loading.html` draws the phase strip, the grey does not | `inventory.md` and `census.md` list the strip on 6.3 "with its generating state", with no reason for the grey | The row takes the page. **The owner, 2026-12-15:** keep; one strip through the flow, and the generating state is a step of it | text, structure |
| Q-47 | Step 6 reconcile, 5.0 and 6.3 | "Quote copied", "Quote copied with its citation", "Link copied": rows for the done form of a copy action the prototype cannot draw (no script) | `button.html` (the done form), `decisions.md` S5-2 | Kept as the screens' rows, marked "not drawn without a script"; the handoff wires them | text, handoff |
| Q-48 | Step 6 reconcile, 6.0 and 6.4 | Where user content ends: a row meta composed of fixed words and data ("3 themes · 89 feedback items behind them · shared 2 days ago by Alex Rivera · link is live") typed `meta`; the 6.4 lede typed `[UGC]` as synthesis output | `microcopy.md` Legend (`[UGC]`) | As the agent typed them; the Legend names whole strings, not composed ones. For the handoff: which parts of a composed line the voice rules govern | text, handoff |
| Q-49 | Step 6 reconcile, 7.0 | The 7.0 card "Free plan. 3,750 of 5,000 items used this month. Review usage and upgrade." stands on the grey and the colour 7.0; the canonical plan is Growth, "3,750, unlimited" (7.1); 5,000 is in no source | `rollout.md` 3, `conventions.md` | **The owner, 2026-12-15, as recommended:** "Growth plan. 3,750 feedback items this month, 2 of 3 sources. Review usage and seats.", built from 7.1's own strings, written into `microcopy.md` section 7; 7.0 entered 1b and a new agent rebuilt it under the contract | text, canonical data |
| Q-50 | Step 6 reconcile, all | `textcheck.js` read only leaf elements, so the text of a bare `div` or `footer` (state bodies, notices, footers on 3.2, 3.4, 3.5, 6.0, 6.5, 7.0) was never compared, and it read the history logs too, so a string kept only in a log passed | the instrument | Fixed in the instrument: every text node, the sections only, a label and its value set inline pass when each part is found. Against the pre-reconcile file the old form found 361 runs on 30 pages, 219 on 21 once case and line breaks were handled (the rest were capitals set by CSS and a label read with its description); the new form finds 299 on 25 pages there, and 5 on the reconciled file, all Q-44 | instrument |

**What the parent fixed after an agent at the gate: nothing by hand.** The one page that needed
something stopped and ordered it instead of guessing. One line of an accepted page changed afterwards,
and it is system work, not a fix: 3.6's `.src-confirm` became `.panel` when the block became a
component (A-11), the same rename the site footer took at Step 1; the page moved by 0 px.

---

### The questions by class (Step 7)

Q-1 to Q-50 sorted by a subagent at Step 7, each row checked against section 7, the full table in the
Step 7 log of `docs/decisions.md` (by row: the class and the document that should have answered).

| Class | Count | Rows |
|---|---|---|
| Could not understand: the agent asked or stopped | 22 | Q-1 to Q-10, Q-13, Q-17, Q-20 to Q-22, Q-24, Q-25, Q-27 to Q-29, Q-35, Q-37 |
| Understood wrongly: it guessed, and the parent or a later agent corrected it | 4 | Q-33, Q-39, Q-40, Q-41 |
| Deliberate, withdrawn on verification: a recorded decision that was hard to find | 4 | Q-11, Q-12 (backlog B-02, B-14, B-16 and the Limits of `provlist.html`, `actionbar.html`); Q-14, Q-26 (the brand's capitals, recorded only in `app-header.css`) |
| Not a documentation question | 20 | the Step 6 reconcile and its instrument, Q-44 to Q-50; stale text, the B-31 debt, Q-16, Q-31, Q-32, Q-34, Q-36, Q-38, Q-42, Q-43; answered by the documents, Q-15, Q-18, Q-19, Q-23, Q-30 |

**Where onboarding failed, by the document that should have answered** (the 26 gaps): component
pages, their Copy this, Limits and When lines, 14; the contract (1b, 3, 4), 5; `shell.html`, 2; the
inventory register, 2; IA nodes, 2; the usage rule R1, 1. `microcopy.md` is the primary document of
none of them. **Agents and questions:** batch 1, 5 agents, 19 questions; batch 2, 2 agents, 7;
batch 3, 10 agents, 11; the Step 5 rebuilds, 7 agents, 6; the 7.0 rebuild, 1 agent, 0; the Step 7
fixes, 2 agents, 0. 27 page agents in all; the Step 6 microcopy drafters, 4, are not page agents.
Two rounds came back with no question (the 7.0 rebuild and the Step 7 fixes): both were one or two
lines, written into the documents before the agent read them.

## 7. Batch log

**The instruments** live in `scripts/rollout/` and run from the repo root, with no local server
(`lib.js` serves the repo from disk under `http://sift.local`): `gate.sh` the contract gate (the
forbidden signs, `px` and hex outside `<svg>`, classes outside the system, `wireframes/` links, the
em dash, missing `design/` targets), `accept.js` the browser half (360 and 1280, both themes:
overflow, targets, contrast as ink times opacity, h1, robots, console, shots), `textcheck.js` the
text against `microcopy.md`, `lg.js` the legal prose against the grey, `md2ov.py` plus
`ovcheck.js` the hub section. Batches 1 to 3 were accepted with these same scripts. Since Step 5,
`census.js` (the control census over a corpus, `design` or `wireframes`) and `census-fold.js` (its
folding into the three lists and the class count). Since Step 6, `cover.js` (the registry against the disk and the walk of every registered
page and of the coverage map), and `textcheck.js` in its second form (Q-50).

### Batch 1, the contract gate (2026-12-03)

**Roll-call, screens:** N 4 = M 3 accepted (3.6, 7.1, 7.3) + K 1 stopped on an order (3.3, Q-1).
After the order was filled (A-11, A-12) a NEW agent built 3.3 with the same contract plus the line
"the component is now in the system": N 4 = M 4 accepted, K 0.
**Roll-call, components placed in the product for the first time:** Form, Field, Section note, Panel
(3.3 and 3.6); and the one-offs `.acct-meter` and `.src-scopes`.

| Check | 3.6 | 7.1 | 7.3 | 3.3 (second agent) |
|---|---|---|---|---|
| Forbidden signs, `px`, hex outside `<svg>` | 0, 0, 0 | 0, 0, 0 | 0, 0, 0 | 0, 0, 0 |
| Classes outside the system | 0 | 0 | 0 | 0 |
| `wireframes/` in an `href`; em dash | 0; 0 | 0; 0 | 0; 0 | 0; 0 |
| Links to a missing `design/` page | 0 | 0 | 0 | 0 |
| Text against `microcopy.md` | every line found | every line found | every line found | 18 runs, every one found |
| Usage rules R1 to R9 | kept (R5, R7 do not apply) | kept | kept | kept: one filled button, one notice on the page ground, one h1, app bar with bottom tabs (R7, R9 do not apply) |
| Width row | wider: air, page container | wider: grid, the rail from 35rem | wider: grid | same: the row's "form measure"; the note and the notice stop at the measure, the panel fills the column (A-11; at Step 4 it stops at the measure too) |
| Motion row | RESPONSE only, from the components; nothing on the page | the same | the same | RESPONSE only; S7 waits for A11-9 |
| 360 measured, overflow; 1280; both themes | 360 = 360, none; none; dark and light | the same | the same | the same |
| Contrast (ink times opacity, every text run) | no run under 4.5 (3 for large) | the same | the same | the same |
| Target under 44 | none (the avatar is hit at 44 by its overlay) | none | none (field labels are not targets) | none |
| Console errors | 0 | 0 | 0 | 0 |

Registered in `design/_nav.js` after the gate (3.6 `colour`; 7.0 gained the states `plan` and
`profile`); the grey links to 3.6, 7.1 and 7.3 on `sources.html`, `sources-sync-error.html`,
`account.html`, `account-data.html` and `index.html` moved onto `design/` (11 links), and after 3.3 the three "Connect" links on `sources.html`,
`sources-empty.html` and `sources-sync-error.html` (14 in all). Coverage map: 13 screens in colour, 7 grey.

### Batch 2, auth (2026-12-03)

One agent (Sonnet) for the screen 1.0 Auth and its six pages. It built all six and ordered one
thing (Q-20). **Roll-call, screens:** one screen, pages N 6 (3 base, 3 states) = M 3 accepted (1.0
sign up, 1.2, 1.2 expired, once the owner wrote the R1 exception, Q-21) + K 3 on the order (1.1,
1.1 error, 1.1 SSO error, Q-20). After the order was filled (A-14) a NEW agent (Sonnet) rebuilt the
three with the same contract plus "the component is now in the system": no order, gate 0, N 6 = M 6,
K 0. **Roll-call, components placed in the product for the first time:** Auth card; the compact
form of Site footer; the field error line (`.field-err`); the trailing link of the field label
(`.field-label-link`).

| Check | 1.1 | 1.0 | 1.2 | 1.1 error | 1.1 SSO error | 1.2 expired |
|---|---|---|---|---|---|---|
| Forbidden signs, `px`, hex outside `<svg>` | 0, 0, 0 | 0, 0, 0 | 0, 0, 0 | 0, 0, 0 | 0, 0, 0 | 0, 0, 0 |
| Classes outside the system; `wireframes/` in an `href`; em dash | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 | 0; 0; 0 |
| Links to a missing `design/` page | `privacy.html`, `terms.html` (batch 3) | the same | the same | the same | the same | the same |
| Text against `microcopy.md` | 15 runs, all found | 15, all found | 23, all found (the step lines differ only by the eyebrow's capitals) | 16, all found | 15, all found | 23, all found |
| Usage rules | kept | kept | kept: R1 per step card (Q-21), one fill in each | kept | kept, one notice (R4), not raised (R5) | R1 as 1.2; one notice |
| Width row | same: the card keeps 25rem (400 at 1280, 328 at 360) | same | same | same | same | same |
| Motion row | RESPONSE only (button, input); nothing on the page | the same | the same | the same | the same | the same |
| 360 measured, overflow; 1280; both themes | 360 = 360, none; none; dark and light | the same | the same | the same | the same | the same |
| Contrast, ink times opacity | no run under its floor | the same | the same | the error line 5.40 dark, 5.53 light | the notice in the card 5.34 dark, 5.66 light (the B-19 gate item) | the notice 5.34, 5.66 |
| Target under 44 | none after the rebuild: "Forgot password" 44 (`.field-label-link`, 21 before); "Sign up" 15, a link in running text, exempt | "Log in" 15, in running text | "Back to log in" 15, alone in the switch line, as the grey | as 1.1 | as 1.1 | as 1.2 |
| Console errors | 0 | 0 | 0 | 0 | 0 | 0 |

**Fixed in the system at the gate, not on a page.** The public main did not grow: `.app > .appmain`
had `flex: 1` and `.public-main` did not, though the grey gives it to every main (`_wf.css:158`),
so on a short public page the footer stood 67px above the window's bottom at 1280. One selector in
`screen-shell.css`; 0.0 and 6.4 moved by 0 px (the `.app` screenshots byte-identical at 360 and 1280,
both themes); the 1.x footer now ends at the window. Batch 3's 8.1 and 8.2 would have met it too.

**The owner's answers (Step 4, "as you recommend").** Q-20: the trailing link became a part of the
field label, `.field-label-link` (A-14); the second agent's 1.1 measures as the grey: the link 44px
tall at 12px in the secondary ink, the label row 44, label to field 13, the same numbers the grey
gives. Q-21: R1 counts per step card on 1.2. The expired line ("the form above") stays in the
rollout; the product's expired state is IA (R12-9). Two batch 1 items closed with them: the panel
stops at the measure (`panel.css`, `max-width: --container-text` on its `--type-xs` face, so 3.3's
panel and notice share one right edge at 410px at 1280; 3.3 and 3.6 moved by 0 px at 360, both
themes), and the two 3.3 lines go to Stage 13 as backlog R12-11.

**The second agent, against the first, on one point the documents leave open.** The first agent
filled `alex@northwind.io` into the email field of the two error states (Q-24); the second left the
field empty, with the placeholder. Two agents on one contract read the same `auth.md` two ways: the
gap is the document's, not either page's, and stays with Q-24.

Registered in `design/_nav.js` after the gate: 1.0 `colour`, with the states error, sso-error and
reset-expired beside base, signup and reset. The home page's five links to the grey 1.x
(`index.html`, "Start free" and "Log in", hero, closing band and footer) moved onto `design/`.
Coverage map: 14 screens in colour, 6 grey.

### Batch 3, public and system (2026-12-04)

Six agents (Sonnet), one screen each, in parallel. **First round, roll-call:** N 6 = M 5 built (8.0,
8.1, 9.0, 9.1, 9.2) + K 1 stopped on an order (8.2, Q-27 and Q-28). Of the five built, 8.0 and 8.1
passed every check; 9.0 to 9.2 failed on the breadcrumb's place (Q-33). The table below is that
round; the second round follows it. **Roll-call, components placed in the product for the first time:** Legal document, Legal
TOC (the sticky rail from 46rem), the full form of Site footer, the state block under the public
bar.

| Check | 8.0 | 8.1 | 9.0 | 9.1 | 9.2 |
|---|---|---|---|---|---|
| Forbidden signs, `px`, hex outside `<svg>`; classes outside the system; `wireframes/` in an `href`; em dash | 0 | 0 | 0 | 0 | 0 |
| Links to a missing `design/` page | none | none (`mailto:` only) | none | none | none |
| Text | 9 runs, all in `microcopy.md` | 5, all found | the legal prose 28 runs, all the grey's verbatim | 23, all the grey's | 18, all the grey's but the two SOC 2 lines (the owner's change) |
| Usage rules | kept: one fill, ghost first (R1), state title the h1 (R6), app shell, no tab current | kept: one fill, public bar only (R8) | kept | kept | kept |
| Width row | same: the state block centred | same, centred since the gate fix | wider: grid, the sticky contents rail (208px) beside a 476px column at 1280, above the text at 360 | the same | the same |
| Motion row | RESPONSE only, from the components | the same | the same | the same | the same |
| 360 measured, overflow; 1280; both themes | 360 = 360, none; none; dark and light | the same | the same | the same | the same |
| Contrast, ink times opacity | no run under its floor | the same | the same | the same | the same |
| Target under 44 | none (the avatar by its overlay) | none | only links inside sentences, exempt | the same | the same |
| robots; title | `noindex`; 1b | `noindex`; 1b | `index, follow`; title, description, canonical from `legal.md` A verbatim | the same | the same |
| Console errors | 0 | 0 | 0 | 0 | 0 |

**Fixed in the system at the gate, not on a page.** A lone state block was centred only in `.appmain`;
the grey centres it in every main (`_wf.css:162`), and 8.1 stands in `.public-main`, so its block
stood at the top of the canvas (74px below the bar, 359px clear under it at 1280). One selector in
`screen-shell.css`: `.public-main:has(> .state:only-child)` beside the app one; now 212 above, 222
below. Only 8.1 (and 8.2 when built) can match it: no other page holds a lone state in a public main.

**The owner's answers (Step 4, "as you recommend").** Q-27: `i-alert` stays on 8.0 and 8.1; the
sprite gained `i-clock` for 8.2 (A-15), one line on `shell.html`, `icons.html` and every colour screen
that carries the sprite (37 pages, one added line each, nothing rendered moves: the sprite is
hidden). Q-28: the notice stands inside the centred state block as its optional note zone, 8.2 only,
with no css (A-16): tried first on a copy of 8.1 (deleted), the band fills the block (400 at 1280,
288 at 360), 28 below the explanation, 34 above the exits, its text centred as the grey draws it.
Q-33: the breadcrumb stands in the frame, between `.public-bar` and `.public-main`, written on
`breadcrumb.html`, `legal-doc.html`, both css headers and the 9.x rows of 1b.

**Second round.** Four NEW agents (Sonnet) in parallel, each on the same contract plus the line "the
component (the placement) is now in the system": 8.2 built, 9.0 to 9.2 rebuilt over the rejected
files. No order. **Roll-call, screens:** N 6 = M 6 accepted, K 0. **Roll-call, components placed in
the product for the first time:** besides the four above, `i-clock` and the note zone of the state
block (8.2).

| Check | 8.2 | 9.0 | 9.1 | 9.2 |
|---|---|---|---|---|
| Forbidden signs, `px`, hex outside `<svg>`; classes outside the system; `wireframes/` in an `href`; em dash; missing targets | 0 | 0 | 0 | 0 |
| Text | 4 runs, all in `microcopy.md` | prose 28 runs, the grey's verbatim | 23, the grey's | 18, the grey's but the two SOC 2 lines (the owner's) |
| Usage rules | kept: no fill, one ghost exit as `microcopy.md` types it (R1), one notice (R4) on the page ground (R5), state title the h1 (R6), public bar only (R8) | kept | kept | kept |
| The decision | glyph `i-clock`; order icon, title, explanation, notice, exits; the notice 400 wide at 1280, 288 at 360; the block centred, 158 above and 168 below at 1280 | the crumb a child of `.app`, after `.public-bar`, before `.public-main`; crumb, title and brand at 274 at 1280; crumb and title at 16 at 360 (the brand at 22, the public bar's own gutter); the full chain at 360; crumb to title 34 at 1280, 22 at 360 | the same | the same |
| Width row; motion row | same, centred; RESPONSE only | wider: the sticky contents rail (208px) at 1280, above the text at 360; RESPONSE only | the same | the same |
| 360 measured, overflow; 1280; both themes | 360 = 360, none; none; dark and light | the same | the same | the same |
| Contrast, ink times opacity; targets under 44 | no run under its floor; none | none; only links inside sentences (17, or 42 where a link wraps), exempt | the same | the same |
| robots; title; console errors | `noindex`; 1b; 0 | `index, follow`; `legal.md` A; 0 | the same | the same |

The three legal footers are the same markup (one hash), and the 0.0 footer differs from them only by
its three legal links, which still pointed at the grey. Two agents did not take the footer from the
kit: the 9.0 agent copied it from the rebuilt 9.1, the 9.2 agent wrote it from the 0.0 strings
because 9.0 was being rewritten under it. `site-footer.html` shows the full form elided, so no page
of the kit holds the markup to copy (Q-37).

**Registered** in `design/_nav.js` after the gate: 8.0, 8.1, 8.2, 9.0, 9.1, 9.2 `colour`. The seven
links to the grey legal pages moved onto `design/` (`index.html` six: the trust list and the
footer; `account-data.html` one). No screen body now links into `wireframes/`. Coverage map: 20
screens in colour, 0 grey (the hub's counter, measured). The documents that called 8.x or 9.x grey
were corrected: `public-bar.html` (two lines) and `public-bar.css`, `state.html` and `state.css`
(where it stands), `legal-doc.html`, `legal-doc.css`, `legal-toc.css`, `breadcrumb.css`, the kit
overview and the inventory register (Legal TOC, Legal document).

**For Step 5, found on the way and not fixed here.** The "stands on" lines of other components went
stale as the batches painted their screens, and nobody re-measured them: `auth-card.css` still says
"all three still in grey" after batch 2; `actionbar.html`, `dialog.html`, `provlist.css`,
`section-note.css` still put 3.3, 3.6 or 7.1 in grey; `app-header.html` and `bottom-tabs.html` list
"in grey only: 3.3, 3.6, 5.0, 5.1, 7.1, 7.3, 8.0". These are counts, and Step 5 recounts every use
across the whole product by measurement, so they are rewritten there from the census, not one by one
from memory.

**Critique of the second round** (A design review, B the detector; the verdicts in `docs/decisions.md`,
batch 3): three real findings, all text or IA, none in the system: R12-14 extended (the 8.2 notice
repeats the body; the 9.x bar names the page a third time), R12-17 new (8.2's expected-back time and
its one self-reloading exit).

### Step 5, the census over the whole product (2026-12-05)

The control census, the third time and the first over the complete product, by the Stage 08
instrument kept in the repo (`census.js`, `census-fold.js`). Colour: the 40 pages at 360 and 1440,
865 visible controls, 0 overflow at 360, 0 page errors. Grey: the 37 wireframes, the same
instrument, as the list of what must be clickable. The numbers and the three lists are in
`census.md`, "Measurement over the whole product".

| List | Result | For the owner |
|---|---|---|
| 1. One job, several forms | 24 texts in more than one form; each is a declared state, the fluid step, the screen's one primary action exactly as the grey draws it, or different jobs sharing words. **Read across them, one job in two forms: a link inside a sentence** is `.link` (no underline) on 1.x and 7.2 and the browser's underline in the legal prose, the provenance list and the scope line | one form, which closes R12-7 |
| 2. Control without a form | **Empty.** 0 grey controls missing from colour, page by page; every control form of the VARIANTS column drawn. Found the other way: 3.5 offers "Connect" for the Intercom that is failing on the same page, a card the grey 3.5 dropped; 3.5 is a Stage 07 page that never went through the contract | a new agent for 3.5 |
| 3. Classes nobody wears | 250 declared, 3 worn nowhere: `.sprite` (withdrawn: it stands outside the canvas), `.link--muted`, `.redacted` (B-06's condition met). No component unworn. One class worn and declared nowhere: `.bc-sep` on 12 crumbs, named only in a comment, which the gate read as a declaration | remove or keep, each; a rule for `.bc-sep` or not |

**The register and every "stands on" line rewritten from the measurement.** The Screens column of
the component register in `inventory.md` (54 rows) is measured now, and says so in its head. The
header of each component file and the "Where it stands" section of each component and pattern page
were rewritten from the same data. Three register rows had said more than the product: the phase
strip on 3.3 (Q-17), the toolbar on 3.0, 5.0 and 6.0, and the form on no colour screen.

**The owner's decisions, applied (2026-12-07, "as you recommend").** Each in the system first, then
on the pages that wear it:

| Item | Decision | System | Pages |
|---|---|---|---|
| List 1, R12-7 | `.link` underlined at rest, as the in-prose anchors | `link.css`, `link.html`, `motion.md` R11 | none rebuilt: the 7 links take it from the css |
| List 2 | 3.5 as its grey draws it | contract: 1b row, the app-shell list, the pattern line (3.5 carries `grouped-list`) | 3.5 rebuilt |
| List 3 | `.link--muted` and `.redacted` removed; `.bc-sep` gets its rule | `link.css`, `snippet.css`, `breadcrumb.css`; `gate.sh` and the contract's class check strip comments | none: no page wore the two classes |
| R12-3 | the account section title is an `h2` | `account-shell.css` head, `account-shell.html` | 7.1 rebuilt; 7.2 rebuilt (a Stage 07 page, 1b row added) |
| R12-4 | a `.notice--error` carries `role="alert"`, the other tones none | `notice.css` head, `notice.html` | 3.3 rebuilt |
| R12-5 | the brand mark and the bottom-tab glyphs carry `aria-hidden` | `shell.html` and five kit pages | the 7 rebuilt took it from the shell; the other 33 by one script, one attribute per tag, as `i-clock` at batch 3 |
| R12-10 | the compact footer's word at the start of its box | `site-footer.css` | none: the css. Gaps measured at 360 and 1280: 6.0, 6.0, 6.0, 6.0 ("Terms" was 11.9); the box 44 by 44 |
| R12-15 | the footer link to the current legal page carries `aria-current` | `site-footer.html` (Limits, the full form written out, Q-37) | 9.0, 9.1, 9.2 rebuilt. The rail's current section waits for the handoff: it needs a script |

**Roll-call, screens:** N 7 = M 7 accepted, K 0 (seven NEW agents, Sonnet, in parallel, one page
each: 3.3, 3.5, 7.1, 7.2, 9.0, 9.1, 9.2). No order to the system. **Roll-call, components placed for
the first time:** none.

| Check | 3.3 | 3.5 | 7.1 | 7.2 | 9.0 | 9.1 | 9.2 |
|---|---|---|---|---|---|---|---|
| Gate: forbidden signs, `px`, hex outside `<svg>`, classes outside the system, `wireframes/` in an `href`, em dash, missing targets | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Against the page it replaced: visible text; markup | the same; `role="alert"` added | the same but the dropped card; the card's markup gone | the same; 4 titles `h2` | the h1 and sub of the grey ("Data and privacy"), not the Stage 07 "Account"; the identity block gone; 2 titles `h2`; `aria-current` on the nav link | the same; `aria-current` on the footer link | the same; the same | the same; the same |
| 360 measured, overflow; 1280; both themes | 360 = 360, none; none; dark and light | the same | the same | the same | the same | the same | the same |
| Contrast, ink times opacity; targets under 44 | none; the avatar (its overlay) | the same | the same | the same, plus the inline link (exempt) | none; links inside sentences, exempt | the same | the same |
| robots; title; h1; console errors | `noindex, follow`; 1b; 1; 0 | the same | the same | the same (was `noindex, nofollow`) | `index, follow`; `legal.md` A; 1; 0 | the same | the same |

**Measured again after the decisions** (`census.md`, last section): 863 controls; a link inside a
sentence in one form, 50 of 50; 249 classes declared, 1 worn nowhere (`.sprite`, withdrawn), 0 worn
and declared nowhere; 0 errors, 0 overflow at 360. Questions from the rebuild: Q-38 to Q-43.

### Step 6, the reconcile (2026-12-15)

The registry, the map, the panel and the text brought to one account of the finished product. Every
number below is from an instrument run at this step, not from the batch logs.

| Check | Instrument | Result |
|---|---|---|
| The registry against the disk | `cover.js` | 10 clusters, 22 screens, 40 pages; 40 files in `design/` besides the hub; registered with no file 0, a file with no line 0 |
| The coverage map, walked | `cover.js` | entries 40, opened 40 (HTTP 200), with their states clean 40: one panel each, the panel's node and state as the registry, the current screen and state marked, h1 1, measured 360 with no overflow, 0 console errors. Proved on a known-bad page first (a wrong `data-state` on 7.1 gives FAIL, 39 clean) |
| What was not built, on the map | `design/_nav.js`, `_panel.css` | 8.3 Cookie consent and 8.4 Toast stand on the map as a third state, dotted, "outside the rollout, no grey page; after the handoff", and in the panel tree as plain text. Counter: 20 in colour, 0 grey, 2 outside the rollout. The map's two lead paragraphs rewritten: they still described the Stage 07 sample |
| `index.html` = home | `cover.js`, `accept.js` | `design/index.html` is 0.0; the roadmap item Rollout points at it (`/_nav.js`, `page` and `done`; `wip` stays to Step 7), a link on the entry page and in the sidebar of every stage page |
| No `wireframes/` link in the body of a screen | `gate.sh`, `cover.js` | 0 in an `href` on 40 pages, 0 inside `.app`. The word stays in two places on purpose: the header comment of each page ("COLOUR COPY of wireframes/...") and the panel's "Grey original" link, which is prototype chrome |
| LATER marks to lift | `ia/docs/sitemap.md` | none: the sitemap marks no node LATER (K = N at Step 1); nothing to lift |
| robots and the head, by the IA node | by script, one attribute per page, as `aria-hidden` at Step 5 | 20 Stage 07 pages carried `noindex, nofollow` against their node: 14 to `noindex, follow` (2.x, 3.0, 3.2, 3.4, 4.x, 5.x, 7.0), 6 to `noindex` (6.0, 6.1, 6.2, 6.3 both, 6.5); 6.4 keeps `noindex, nofollow`. 0.0 gets its description and its title from `home.md` block A (the title was the H1); the "36px" in its header comment reworded. `accept.js` on 0.0: 360 and 1280, both themes, clean |
| The contract gate over the whole product | `gate.sh` | 40 of 40 pages: forbidden 0, `px` 0, hex 0, `wireframes/` 0, em dash 0, classes outside the system none, missing targets none |
| The text: `microcopy.md` | `textcheck.js` (second form) | sections B, 0, 2, 3, 4, 5, 6, 7 brought to the current edition by four agents (Sonnet, one group of sections each, drafts only; spliced and checked by the parent). The rows that only served the old instrument ("as rendered") were dropped and the instrument fixed instead (Q-50). Not found: 299 runs on 25 pages before, 5 after, all on 0.0 and all Q-44; 0 on 40 pages once Q-44 was decided (the 0.0 SEO runs are found in `home.md`, where they belong). B-31's remainder is closed: no section is a July snapshot. `voice.html` says so |

**Grey against colour, found by the text reconcile.** Apart from decided differences (the brand
"Sift" set in capitals by CSS, Q-14 and Q-43; the navigation's name "Sections", B-09; no node numbers
in the account nav, Q-5; the full site footer, Q-32), the strings of the colour pages are the grey's,
with two exceptions and no recorded reason: Q-45 (the 3.4 footer) and Q-46 (the strip on 6.3
generating). Rows dropped because no page shows them: the 3.1 chooser (folded into 3.0 in August
2026), the 3.0 toolbar and "Add source", the old 3.4 body, the 3.5 Step 1 edition, and on 6.x
"Preview brief", "Review selection", "Label and generate link", "New brief", "View / Edit", "Share
link ready".

**The owner's answers (2026-12-15, "as you recommend").** Q-44: `home.md` and `ia/home.html` synced
from the page. Q-45 and Q-46: kept as the colour pages draw them. Q-49: the 7.0 plan line replaced by
a Growth line from 7.1's own strings; 7.0 rebuilt by a new agent under the contract (below).

**7.0 rebuilt (Q-49).** One NEW agent (Sonnet) under the contract, with the five substitutions and
the 1b row; the plan line named as the one decided difference between the grey and `microcopy.md`, so
it was not a stop. **Roll-call, screens:** N 1 = M 1 accepted, K 0; no order to the system, no
question. **Roll-call, components placed for the first time:** none. The page checked against the
contract kept its markup; it changed the plan card body and the header comment (one round back to
the same agent: the comment named the wrong step and said "rebuilt whole"). Gate 0 on every count;
`textcheck.js` 0 not found; `accept.js` at 360 and 1280, both themes: no overflow, no contrast
failure, h1 1, robots `noindex, follow`, title from 1b, 0 console errors; the one target under 44 is
the avatar, as on every app page (its overlay, Step 3).

### Step 7, the critique and the close (2026-12-15)

Four sets, apart, then one table: Codex (read-only, 13 classes), Claude (browser and source), the
`/impeccable audit` (16 of 20) and the questions above. 16 defects and 6 withdrawn; the table and
its verdicts in `critique.md`, "Stage 12". The owner took every recommendation.

**Fixed:** D1 the Growth plan on 0.0 ("3 sources, 5 to 20 seats"); D2 the full footer at 200
percent (`min(12.5rem, 100%)`); D4 "Back to log in" a 44px target; D5 the loading states
announced (`role="status"` on the line that names the wait); D6 the 3.2 warning announced, the one
exception to R12-4; D10 the faces served from `design/system/fonts/`, no third party; D14 the
composer row adapts under a 33rem place; D15 two stale mentions of removed classes. **Deferred to
the backlog:** R12-19 to R12-25 (D3, D7, D8, D9, D11, D12, D13). **To Stage 13:** D16, the 26
documentation gaps above.

**How the fixes reached the pages.** The system and the documents first (`site-footer.css`,
`composer-row.css`, `fonts.css`, `link.html`, `auth-card.html`, `skeleton-card.html`,
`notice.html`, `microcopy.md` 0), then two NEW agents (Sonnet) that read only those documents and
applied them: one to 1.2, 1.2 expired, 2.0 loading, 4.0 loading and 6.3 generating (D4, D5), one
to 0.0 and 3.2 (D1, D6). **Roll-call, screens:** N 7 = M 7 accepted, K 0; no question, no order.
**Roll-call, components placed for the first time:** none; the text action `.link--action` stands
on two new pages, as `a.link.link--action`, the form the agent read and the pages now name.

**The second pass.** Codex again: 12 classes at 0, the thirteenth down to two living mentions of
removed classes, fixed (D15). Claude: `gate.sh` 40 of 40, `cover.js` 40 / 40 / 40, `textcheck.js`
0 not found, `accept.js` on the seven changed pages at 360 and 1280 in both themes with no overflow
and no contrast failure, 0 requests outside the site on 40 pages, `wireframes/` unchanged.

---

## 8. The stage contract, as a checklist

The third instrument of Step 7, apart from the defect table: every line of the pack's input and
output, its gates and its "done when", read against what the stage left in the repo. The two
critique instruments read what exists; a gate that was skipped is seen by neither.

| # | Line of the contract | Status | Evidence |
|---|---|---|---|
| 1 | The estimate shown in numbers before the fanout; nodes with no grey page listed apart | done | section 1: N 16, K 16, 2 nodes outside (8.3, 8.4), 2026-12-02 |
| 2 | Three debts closed before the fanout (control without a form empty, NEEDS A STATE sorted, backlog walked) | done | Step 1, `docs/decisions.md` |
| 3 | Batches cut by flow or role; canonical data named once and passed verbatim | done | sections 2 and 3 |
| 4 | The contract lives in a file and is passed verbatim | done | section 4; no prompt retold it |
| 5 | The parent filled the five values before every run | done | every round in section 7 |
| 6 | The file frame given, not left to the agent | done | section 4, the frame; robots of the Stage 07 pages corrected at Step 6 |
| 7 | One screen per agent with all its states | done | Step 3 onward |
| 8 | No half-built file left in `design/` | done | the stops wrote nothing; `cover.js` 40 on disk, 40 registered |
| 9 | The first batch accepted with the CONTRACT gate, not only the look | done | section 7, batch 1 |
| 10 | No `@media`, `transition`, `animation`, `@keyframes`, `<style>`, `style=` in a screen file | done | `gate.sh` 40 of 40; Codex class 1 at 0, twice |
| 11 | No class outside the system, no value past a token on a page | done | `gate.sh`; Codex classes 2 and 3 |
| 12 | Every new component with its five, `@import` in its level group | done | Codex classes 4 and 5 at 0, twice |
| 13 | The additions log says why the Stage 07 inventory missed each piece | done | section 5, A-1 to A-16 |
| 14 | Every screen accepted as new work (browser, every state, 360 measured, both themes, critique) | done, one named exception | batches 1 to 3 with the two-assessment critique; the Step 5, Step 6 and Step 7 rounds changed named lines and were accepted by `accept.js` and the gate, then read whole by the Step 7 critique |
| 15 | Both roll-calls closed in numbers on every round | done | section 7 |
| 16 | The third control census; control without a form empty; dead classes decided | done | `census.md`, Step 5; the owner's decisions 2026-12-07; the removal checked by Codex at Step 7 |
| 17 | The coverage map walked by an instrument; what was not built is its own state, with a reason | done | `cover.js`; 8.3 and 8.4 dotted, counted 20 / 0 / 2 |
| 18 | The roadmap registry in its three moments (wip at Step 1, page and done at Step 6, wip off at the close) | done | `/_nav.js` |
| 19 | Batches registered in `design/_nav.js` right after their gates | done | section 7 |
| 20 | The inline SVG exception named in advance and narrow | done | section 4; `gate.sh` strips `<svg>` only |
| 21 | Screen moments derived, not invented | done | `motion.md` section 8 |
| 22 | A dead class removed in all five places at once | done | Codex class 12, two passes; D15 |
| 23 | One stage panel per page; `index.html` = home | done | `cover.js`; `design/index.html` is 0.0 |
| 24 | No link into `wireframes/` in a body; the folder unchanged by a character | done | `gate.sh`, `cover.js`, `git status wireframes/` empty |
| 25 | The questions of the subagents collected and summed by class | done | section 6, "The questions by class" |
| 26 | Critique on two instruments, verified before a fix, the table first to the owner | done | `critique.md`, "Stage 12" |
| 27 | The Stage 12 section on `pixel-proof.html` | done | `pixel-proof.html#s12` |
| 28 | The route from the root entry to any screen in two clicks | done | Step 7, measured: the entry page links `design/overview.html` and `design/index.html`; the hub links all 20 screens in colour (32 of the 40 pages); the other 8 are states (1.0 and 7.0), one more click through the panel of their screen |
| 29 | Commit and push only on the owner's command | open until the owner's word | |


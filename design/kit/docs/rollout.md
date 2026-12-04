# Rollout - Sift (Stage 12)

The working file of the rollout: what is rolled out, in which batches, on which data, under which
contract, and what the rollout had to add or ask on the way. Shown on `design/overview.html#rollout`.

**Language.** English, except section 4: the contract is handed to every agent verbatim, so it stays
in the session language (Ukrainian), the one exception the Stage 12 pack makes. No em dash anywhere.

**Status.** Step 2, 2026-12-03: the file and the contract are written, no batch has run. The status
of the stage itself lives in `README.md` and `/_nav.js`, not here.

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
| `synthesis.html` | 2.0 Synthesis | `synthesis.md` | colour (07) | - |
| `synthesis-empty.html` | 2.1 | `synthesis.md` | colour (07) | - |
| `synthesis-loading.html` | 2.2 | `synthesis.md` | colour (07) | - |
| `synthesis-error.html` | 2.3 | `synthesis.md` | colour (07) | - |
| `sources.html` | 3.0 Sources | `sources.md` | colour (07) | - |
| `connect-csv.html` | 3.2 CSV upload | `sources.md` | colour (07) | - |
| `connect-intercom.html` | 3.3 Intercom connect | `sources.md` | grey | 1 |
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

### 1b. The 16 pages, what each agent is given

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
| `404.html` | `404.html` | 8.0 / base | app, no tab current | 8.0 Not found | noindex | Sift - 8.0 Page not found (in colour) |
| `500.html` | `500.html` | 8.1 / base | public bar; app footer | 8.1 Server error | noindex | Sift - 8.1 Server error (in colour) |
| `maintenance.html` | `maintenance.html` | 8.2 / base | public bar; app footer | 8.2 Maintenance | noindex | Sift - 8.2 Maintenance (in colour) |
| `privacy.html` | `privacy.html` | 9.0 / base | public bar; legal document; full site footer | 9.0 Privacy | index, follow | from `legal.md` block A |
| `terms.html` | `terms.html` | 9.1 / base | as 9.0 | 9.1 Terms | index, follow | from `legal.md` block A |
| `security.html` | `security.html` | 9.2 / base | as 9.0 | 9.2 Security and GDPR | index, follow | from `legal.md` block A |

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
- **Intercom:** connected by OAuth, live connection, synced 2 days ago; PII is scrubbed by default.
- **Plan:** Growth, 5 seats, billed annually, renews 1 September 2026. Limits: feedback items
  "3,750, unlimited"; sources "2 of 3"; seats "5 of 5".
- **Free plan, for reference:** up to 250 feedback items a month, 1 source.
- **Legal pages:** last updated 19 July 2026. SOC 2 Type II: "planned", with no year (B-32, `[?]`).
- **Password reset link:** expires in 30 minutes.
- **The prototype's today** (assumption, no source): August 2026, which is what "synced 2 days ago",
  "renews 1 September 2026" and "last updated 19 July 2026" read as together.

A number, a name or a date an agent needs and this list lacks is an order to the parent, not a guess.

---

## 4. Контракт субагента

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
- блоки 2-4, app shell (`.app`, `.appbar`, `.appmain`, `.appfoot`, `.bottomtabs`): на 3.3, 3.6, 7.1,
  7.3, 8.0. Розмітка ОДНА: дві форми (таби в шапці від 37.5rem, нижні таби вужче) це та сама розмітка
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
- стала композиція підключається патерном, а не збирається з деталей. На твоїх сторінках патернів
  немає (`filtered-list`, `grouped-list` тут не стоять), тому не збирай їх і не вигадуй нових;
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
  <(cat design/system/*.css design/system/components/*.css design/system/patterns/*.css | grep -oE '\.[A-Za-z][A-Za-z0-9_-]*' | sed 's/^\.//' | sort -u) \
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

Rows from the batches are added here as they are made, A-15 onwards, by the parent only.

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
| Q-16 | 1, 7.1 | `microcopy.md:354` (the 7.0 card) reads "Free plan. 3,750 of 5,000", against the canonical Growth plan | `microcopy.md` | The Voice Step 1 snapshot rows of the colour pages; Step 6 (B-31 remainder) | text, stale |
| Q-17 | 1, 3.3 (second agent) | No phase strip: `blocks.md` Type 4 names a step indicator, the grey draws none | `sources.md`, the grey | As the grey. The register in `inventory.md` lists the phase strip on 3.3, and the grey 3.3 carries no `.steps`: a register row that says more than the grey, for the Step 5 census | inventory against the grey |
| Q-18 | 1, 3.3 (second agent) | The order inside the panel: note, scope list, button | `panel.html` "Copy this", the one-off comment | Answered by the documents; no defect | none, the documents answered |
| Q-19 | 1, 3.3 (second agent) | "Try again" as a link (`a.btn`), not a button | the grey, `button.html` | As the grey: it leads to a page | none |
| Q-20 | 2, 1.0 Auth | ORDER. "Forgot password" has no 44px target: `.link` as `field.html` shows it gives 21px; the grey's `wf-auth-forgot` is 44 (`_wf.css:555`). It did not take `.link--action` (a permanent underline and another ink: an undeclared variant) | `field.html` (marks the class `[?]`), `field-label.html` (shows `.link--muted`), `conventions.md` section 5 | The owner, Step 4: a part of the field label, `.field-label-link` (A-14; backlog R12-6 closed). A NEW agent rebuilt 1.1, 1.1 error and 1.1 SSO error on it. The first agent built the page rather than stopping, because `field.html` named a class; the order came with it | system gap the kit had already marked `[?]` |
| Q-21 | 2, 1.2 | Two filled buttons on the reset page (step 1 and step 3): R1 says one per screen, and its source column names "1.0 reset draws three steps with one fill each" without saying what follows | `architecture.md` R1 | The owner, Step 4: R1 counts per step card on 1.2, as it counts per section on 0.0; written into R1 (`architecture.md`, `architecture.html`), the Limits of `button.html` and new Limits on `auth-card.html`. The pages do not change | usage rule against the grey |
| Q-22 | 2, 1.1 and 1.0 | The divider and the SSO button stand after the `<form>` in `auth-card.html`, inside it in the grey; tied back with `form=` and `formaction` | `auth-card.html` "Copy this" | As the kit page; it should say why | kit |
| Q-23 | 2, 1.1 error | "reset your password" in the mismatch line is plain text, not a link | `microcopy.md` section 1 | As the row: it gives no link | text |
| Q-24 | 2, 1.1 error and SSO error | The email field keeps `alex@northwind.io` as a value on the error states, so the form reads as a retry; the grey draws no value | `auth.md` States | A guess the critique called right (the password is cleared, the email kept); `auth.md` should say it. The second agent on 1.1 (Step 4) left the field empty: the same document read two ways | IA |
| Q-25 | 2, the three states | Added `role="alert"` on the two notices and `aria-invalid` on the mismatched field: `notice.html` and `field.html` say nothing | `notice.html`, `field.html` | Left on the pages; now two notices of eight carry a role. Settled with R12-4 at Step 5 | system, accessibility |
| Q-26 | 2, all six | The brand: "SIFT" in `microcopy.md` B, "Sift" in the shell markup | `microcopy.md` B | As Q-14 | text |
| Q-27 | 3, 8.0 and 8.1; STOP on 8.2 | The state block requires a glyph; the grey draws an empty circle on all three. 8.0 and 8.1 took `i-alert` (as 2.3); 8.2 stopped: `i-alert` paints a planned stop as a failure, and the sprite has no neutral glyph | `state.html` (icon zone "required", no rule for which), `icons.html` | Waits on the owner | system gap (icon) |
| Q-28 | 3, 8.2 (with the STOP) | The grey puts the notice "This is planned downtime..." inside the state block, between the explanation and the button; `state.html` names four zones and no notice | `state.html`, `notice.html` Limits | Waits on the owner | kit |
| Q-29 | 3, 8.2 and 8.1 | Which main stands under the public bar for a lone state, `.appmain` or `.public-main`: only `.appmain` centred its only-child state | `shell.html`, `rollout.md` 1b | `.public-main`, as 8.1 built it; the screen shell now centres a lone state in either main (fixed in the system at the gate) | contract, system |
| Q-30 | 3, 8.0 to 8.2 | robots `noindex` in the 1b row against `noindex, nofollow` in the grey and the example | `rollout.md` 1b, `system.md` | 1b, which is what `system.md` asks | contract |
| Q-31 | 3, 8.0 and 8.1 | `system.md` names a search or four quick links on 8.0, an apology and a status link on 8.1; the grey and `microcopy.md` give two exits and no apology | `system.md` | As the grey and `microcopy.md`; the voice forbids the apology. The `system.md` lines are stale | IA, stale |
| Q-32 | 3, 9.0 to 9.2 | The footer: `microcopy.md` B keeps the grey one-liner ("Sift · Privacy · Terms · Security and GDPR · Home"), IA and 1b ask for the full site footer, whose strings live only on 0.0; Home has no slot in the full form | `microcopy.md` B, `footer.md` | The full form with the 0.0 strings; Home stays in the related line. The B row is stale, Step 6 | text, stale |
| Q-33 | 3, 9.0 to 9.2 (not asked: found at acceptance) | Where the breadcrumb stands on 9.x. All three agents put it inside the column; the crumb is a frame band with its own gutter, so in a column its text stands 22px right of the title (16 at 360), the title sits on its hairline with no gap, and at 360 it collapses to "Home" because its query meets the column (328px) instead of the frame | `legal-doc.html` ("placed by the screen"), `breadcrumb.html` | Waits on the owner | kit, placement |
| Q-34 | 3, 9.1 and 9.2 | The IA section outlines (`legal.md`: "Plans and billing", "Sub-processors") differ from the grey text, which the pages carry verbatim | `legal.md` | The grey, as block C says; the outline lines are stale | IA, stale |
| Q-35 | 3, 9.0 to 9.2 | The wide column `.public-main--wide` is stated only in a `legal-doc.css` comment, nowhere in the contract | `legal-doc.html`, `rollout.md` 1b | As `legal-doc.css`; the three agents agreed | contract |
| Q-36 | 3, 9.2 | The 0.0 footer legal row in `microcopy.md` reads "signal from CSV and Intercom" (DIV-1) against "feedback" on the kit and on 0.0 | `microcopy.md` 0 | As the kit and 0.0; the row is stale, Step 6 | text, stale |

**What the parent fixed after an agent at the gate: nothing by hand.** The one page that needed
something stopped and ordered it instead of guessing. One line of an accepted page changed afterwards,
and it is system work, not a fix: 3.6's `.src-confirm` became `.panel` when the block became a
component (A-11), the same rename the site footer took at Step 1; the page moved by 0 px.

---

## 7. Batch log

**The instruments** live in `scripts/rollout/` and run from the repo root, with no local server
(`lib.js` serves the repo from disk under `http://sift.local`): `gate.sh` the contract gate (the
forbidden signs, `px` and hex outside `<svg>`, classes outside the system, `wireframes/` links, the
em dash, missing `design/` targets), `accept.js` the browser half (360 and 1280, both themes:
overflow, targets, contrast as ink times opacity, h1, robots, console, shots), `textcheck.js` the
text against `microcopy.md`, `lg.js` the legal prose against the grey, `md2ov.py` plus
`ovcheck.js` the hub section. Batches 1 to 3 were accepted with these same scripts.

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

### Batch 3, public and system (2026-12-04, waiting on the owner)

Six agents (Sonnet), one screen each, in parallel. **Roll-call, screens:** N 6 = M 5 built (8.0, 8.1,
9.0, 9.1, 9.2) + K 1 stopped on an order (8.2, Q-27 and Q-28). Of the five built, 8.0 and 8.1 pass
every check; 9.0 to 9.2 wait on Q-33 (the breadcrumb's place). Nothing is registered and no link has
moved. **Roll-call, components placed in the product for the first time:** Legal document, Legal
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

**Waiting on the owner, with the parent's recommendation.**

1. Q-27, the state glyph. Keep `i-alert` on 8.0 and 8.1 (they are errors, as 2.3 is). For 8.2 a
   new glyph, `i-clock`, in the sprite's stroke style: the icons page, the `shell.html` sprite and
   a backlog row; then a NEW agent builds 8.2.
2. Q-28, the notice inside the state block on 8.2. Allow it between the explanation and the exits,
   with a Limits line on `state.html` and `notice.html` (R4 and R5 still hold: one notice, on the
   page ground), and measure it on the built page.
3. Q-33, the breadcrumb on 9.x. Write its place on `legal-doc.html` and `breadcrumb.html`: on 9.x
   the crumb stands in the frame, between `.public-bar` and `.public-main`, as on the app screens.
   Tried on a temporary copy (deleted): crumb text, title and brand on one line, 274 at 1280 and 16
   at 360, the full trail kept at 360, 34px from crumb to title. Then a NEW agent rebuilds 9.0 to
   9.2.

**After the answers:** build and accept 8.2 and 9.0 to 9.2 with the instruments above; register
8.0, 8.1, 8.2, 9.0, 9.1 and 9.2 as `colour` in `design/_nav.js`; move the links to the grey
`privacy.html`, `terms.html` and `security.html` on `index.html` and `account-data.html` onto
`design/`; correct the two documents that still call 9.x grey (`public-bar.html:53`, the
`breadcrumb.css` header); close this log with the roll-call. Then Step 5, the census.

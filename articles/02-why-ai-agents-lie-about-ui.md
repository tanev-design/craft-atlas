---
slug: 02-why-ai-agents-lie-about-ui
date: 2026-12-24
category_en: Agentic Engineering
category_bg: Агентно инженерство
title_en: Why AI Coding Agents Lie About UI (And How Ground-Truth Browser Verification Fixes It)
title_bg: Защо AI агентите лъжат за UI (и как реалната проверка в браузър решава проблема)
description_en: LLMs predict text tokens, not rendered pixels. Here are the 5 real CSS, mobile, FOUC, and contrast bugs coding agents miss when reading source code, and how plinta-mcp + Playwright + axe-core replaces guesswork with proof.
description_bg: Езиковите модели предвиждат текстови токени, а не рендирани пиксели. Виж 5 реални CSS, мобилни, FOUC и контрастни бъга, които агентите пропускат в кода, и как plinta-mcp + Playwright + axe-core заменят догадките с доказателства.
tags: Playwright, axe-core, MCP, plinta-mcp, CSS, Anti-Slop, WCAG
---
<!-- lang:en -->

## The Blindness Problem: Tokens Are Not Pixels

Ask an AI coding agent to build a responsive landing page or fix a mobile header. It edits three files, reads its own diff, and confidently replies: *"Updated the layout and dark mode. Everything looks clean and responsive!"*

Then you open the page at `390px` width. The navbar clips off the right edge, a white flash blinds you on every reload in dark mode, a table creates a 48px horizontal scrollbar, and secondary muted text sits at `2.9:1` contrast.

The agent did not maliciously deceive you. It simply **cannot see the rendered DOM**. Language models operate over source strings: HTML tags, CSS rules, and utility classes. They never run the CSS cascade, never resolve computed layout geometry, never load a local `.woff2` font, and never compute post-compositing contrast ratios. When asked to evaluate visual quality from source code alone, the model predicts the most probable completion after clean-looking JSX: *"Looks great."*

## Five Real UI Failures Static Code Reading Misses

| Failure Mode | Why Static Reading Misses It | Deterministic Browser Signal |
| :--- | :--- | :--- |
| `390px` horizontal overflow | `width: 100vw`, wide `<code>` blocks, or unclipped flex children look valid in CSS | `document.documentElement.scrollWidth > window.innerWidth` |
| Dark-mode FOUC flash | Theme script sits at bottom of `<body>` or after stylesheets, or forgets `pageshow` bfcache sync | Boot script index check + rendered first-frame screenshot |
| Failed contrast & missing ARIA names | Alpha-blended ink over tinted cards passes visual intuition in hex text | `axe-core` WCAG 2.2 AA `color-contrast` & `button-name` violations |
| Silent runtime asset failures | Typo in relative path (`../fonts/` vs `fonts/`) or JS null dereference compiles cleanly | Playwright `console` errors, `pageerror`, HTTP `>= 400`, `img.naturalWidth === 0` |
| Structural AI slop | Model defaults to centered purple-blob hero, 3-equal icon cards, `transition: all`, and filler prose | Static gate + anti-slop heuristic audit on rendered headings and geometry |

## Replacing Self-Praise With the Ground-Truth Loop

The fix is architectural, not motivational. Telling an LLM *"be very careful and double-check CSS"* still leaves it blind. Giving the agent a deterministic **Route -> Build -> Verify** loop via MCP (`plinta-mcp`) turns subjective claims into falsifiable checks.

### Stage 1: Route Only Relevant Rules (Prevent Context Rot)

Stuffing a 13,000-token mega-prompt full of unrelated backend, 3D, and copywriting rules into every UI task degrades instruction following. Plinta's deterministic router (`plinta_route` or `node skills/plinta/scripts/route.mjs`) detects the stack and loads at most 1-3 playbooks (for example `02-design-systems-and-ui.md` and `13-motion-editorial-anti-slop.md`), keeping 77-92% of the context window free for actual code and tool output.

You can measure the exact token and cost gap between a 13K mega-prompt and progressive routing using the [Prompt Token & Cost Estimator](../tools.html#ai-tokens).

### Stage 2: Fast Static Gate (`< 200ms`)

Before spinning up a browser, `plinta_gate` (or `node skills/plinta/scripts/gate.mjs <dir>`) checks every HTML, CSS, and JS file deterministically:

- Validates every `.js`/`.mjs` file with `node --check`
- Verifies balanced CSS braces and flags `transition: all` or `width: 100vw`
- Checks `<meta name="viewport">`, single `<h1>` discipline, and image `alt` attributes
- Ensures the `data-theme` boot script executes **before** the first `rel="stylesheet"` link
- Scans for accidental hardcoded API keys or live secret tokens

### Stage 3: Live Browser Verification (`plinta_verify_page`)

Once the static gate prints `0 FAIL`, the agent runs `plinta_verify_page` from `plinta-mcp` against the local dev server at both desktop (`1440x900`) and mobile (`390x844`):

```json
{
  "tool": "plinta_verify_page",
  "arguments": {
    "url": "http://127.0.0.1:4400/articles.html",
    "viewports": [
      { "name": "desktop", "width": 1440, "height": 900 },
      { "name": "mobile", "width": 390, "height": 844 }
    ],
    "runAxe": true,
    "screenshotDir": "./screenshots"
  }
}
```

Instead of guessing, the agent receives structured JSON ground truth:

- Exact `overflowPx` per viewport (`0` required)
- Every `console.error`, uncaught exception, failed network request, and broken `<img>`
- Full `axe-core` WCAG 2.2 AA audit findings with offending CSS selectors
- Anti-slop heuristics (detecting boilerplate gradients, nested-card clutter, or layout traps)
- Real PNG screenshots saved for visual inspection before the agent is allowed to say "done"

## Keep MCP Tool Surface Lean

One subtle trap when adding verification tools to an agent is **schema bloat**: registering 40 verbose MCP tools consumes thousands of tokens before the user types a word.

`plinta-mcp` solves this with modular loading (`--modules=verify,llm,craft` or `PLINTA_MODULES`). If a coding session only needs deterministic UI verification, load `--modules=verify` to expose just the static gate, browser verifier, and health check. You can validate your own MCP tool JSON Schemas and scan tool descriptions for prompt-injection traps locally in the [MCP Schema & Injection Tester](../tools.html#ai-mcp-schema).

## The Rule to Adopt Today

Never accept *"looks great"* without evidence. Require three artifacts at the end of every UI change:

1. `plinta_gate` -> `0 FAIL`
2. `plinta_verify_page` -> `0` overflow at `1440px` and `390px`, `0` console/page errors, `0` critical `axe-core` violations
3. Rendered desktop and mobile screenshots inspected directly

When agents have eyes through Playwright and guardrails through deterministic gates, UI quality stops being a dice roll.

<!-- lang:bg -->

## Проблемът със слепотата: токените не са пиксели

Помоли AI агент да направи адаптивна страница или да оправи мобилната навигация. Той редактира три файла, прочита собствения си diff и уверено отговаря: *„Обнових оформлението и тъмната тема. Всичко изглежда чисто и адаптивно!“*

После отваряш страницата на ширина `390px`. Менюто се реже вдясно, бяло примигване те заслепява при всяко презареждане в тъмен режим, таблицата отваря 48px хоризонтален скрол, а вторичният текст пада до контраст `2.9:1`.

Агентът не те лъже умишлено. Той просто **не вижда рендирания DOM**. Езиковите модели работят само с текстови низове: HTML тагове, CSS правила и класове. Те никога не изчисляват CSS каскадата, реалната геометрия на кутиите, метриките на заредения `.woff2` шрифт или реалния контраст след наслагване на прозрачности. Когато оцени UI само по сорс кода, моделът предвижда най-вероятния текст след спретнат код: *„Изглежда чудесно.“*

## Пет реални UI бъга, които статичното четене пропуска

| Проблем | Защо четенето на код го пропуска | Детерминистичен сигнал в браузъра |
| :--- | :--- | :--- |
| Хоризонтален скрол на `390px` | `width: 100vw`, широки `<code>` блокове или flex елементи изглеждат валидни в CSS | `document.documentElement.scrollWidth > window.innerWidth` |
| FOUC примигване в тъмна тема | Скриптът за темата е след CSS файловете или липсва `pageshow` bfcache синхрон | Проверка на реда в `<head>` + реален кадър при зареждане |
| Слаб контраст и липсващи ARIA имена | Полупрозрачен текст върху тонирана карта изглежда добре като HEX код | `axe-core` WCAG 2.2 AA грешки за `color-contrast` и `button-name` |
| Тихи грешки при зареждане на ресурси | Сгрешен относителен път (`../fonts/` срещу `fonts/`) или JS null грешка | Playwright `console` грешки, `pageerror`, HTTP `>= 400`, `img.naturalWidth === 0` |
| Структурен AI slop | Центриран Hero върху лилав градиент, 3 еднакви иконни карти, `transition: all` | Статичен gate + anti-slop евристики върху реалния DOM |

## Замяна на догадките с Ground-Truth цикъл

Решението е архитектурно, не мотивационно. Да кажеш на модела *„бъди много внимателен с CSS“* го оставя сляп. Истинската промяна идва от детерминистичен цикъл **Route -> Build -> Verify** през MCP (`plinta-mcp`), който превръща субективните твърдения в проверими факти.

### Стъпка 1: Зареди само нужните правила (срещу Context Rot)

Изсипването на 13,000-токенов мега-промпт с несвързани бекенд, 3D и копирайтинг инструкции във всяка UI задача влошава спазването на правилата. Детерминистичният рутер на Plinta (`plinta_route` или `node skills/plinta/scripts/route.mjs`) разпознава стека и зарежда максимум 1-3 плейбука (например `02-design-systems-and-ui.md` и `13-motion-editorial-anti-slop.md`), спестявайки 77-92% от контекста.

Можеш да измериш точната разлика в токени и месечен разход между 13K мега-промпт и прогресивното рутиране в [Prompt Token & Cost калкулатора](../tools.html#ai-tokens).

### Стъпка 2: Бърз статичен gate (`< 200ms`)

Преди да стартира браузър, `plinta_gate` (или `node skills/plinta/scripts/gate.mjs <dir>`) проверява всеки HTML, CSS и JS файл:

- Валидира всеки `.js`/`.mjs` файл чрез `node --check`
- Проверява баланса на CSS скобите и сигнализира за `transition: all` и `width: 100vw`
- Проверява `<meta name="viewport">`, единствен `<h1>` и `alt` атрибути на снимките
- Гарантира, че `data-theme` скриптът стои **преди** първия `rel="stylesheet"`
- Сканира за случайно оставени API ключове или тайни токени

### Стъпка 3: Реална проверка в браузър (`plinta_verify_page`)

След като статичният gate върне `0 FAIL`, агентът пуска `plinta_verify_page` от `plinta-mcp` върху локалния сървър на десктоп (`1440x900`) и телефон (`390x844`):

```json
{
  "tool": "plinta_verify_page",
  "arguments": {
    "url": "http://127.0.0.1:4400/articles.html",
    "viewports": [
      { "name": "desktop", "width": 1440, "height": 900 },
      { "name": "mobile", "width": 390, "height": 844 }
    ],
    "runAxe": true,
    "screenshotDir": "./screenshots"
  }
}
```

Вместо да гадае, агентът получава структурирани JSON факти:

- Точен `overflowPx` за всеки екран (изисква се `0`)
- Всяка `console.error`, необработено JS изключение, 404 ресурс и счупена `<img>` снимка
- Пълен `axe-core` WCAG 2.2 AA доклад с точните CSS селектори
- Anti-slop проверки за шаблонни градиенти и визуално претрупване
- Реални PNG скрийншоти за директна визуална инспекция преди задачата да се обяви за готова

## Пази MCP схемите леки

Чест капан при MCP сървърите е **schema bloat**: регистрирането на 40 обемисти инструмента изяжда хиляди токени още преди потребителят да напише дума.

`plinta-mcp` решава това с модулно зареждане (`--modules=verify,llm,craft` или `PLINTA_MODULES`). Ако сесията има нужда само от проверка на интерфейса, пусни `--modules=verify`. Можеш да валидираш собствени MCP JSON схеми и да проверяваш описанията им за prompt injection локално в [MCP Schema & Injection тестера](../tools.html#ai-mcp-schema).

## Правилото, което да въведеш днес

Никога не приемай *„изглежда чудесно“* без доказателство. Изисквай три артефакта след всяка UI промяна:

1. `plinta_gate` -> `0 FAIL`
2. `plinta_verify_page` -> `0` хоризонтално преливане на `1440px` и `390px`, `0` конзолни грешки, `0` критични `axe-core` нарушения
3. Директно прегледани десктоп и мобилни скрийншоти

Когато агентите получат очи чрез Playwright и детерминистични бариери, качеството на интерфейса престава да бъде въпрос на късмет.

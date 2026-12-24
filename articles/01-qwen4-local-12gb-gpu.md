---
slug: 01-qwen4-local-12gb-gpu
date: 2026-12-24
category_en: Local AI Infrastructure
category_bg: Локална AI инфраструктура
title_en: Running Qwen 4 35B-A3B Locally on a 12 GB GPU at 950 tok/s Prefill
title_bg: Локален Qwen 4 35B-A3B на 12 GB видеокарта с 950 tok/s prefill
description_en: How llama.cpp Vulkan lazy NVMe streaming (--load-mode none --lazy-mode on) cuts resident RAM from 12.7 GB to 4.8 GB and lifts prompt prefill from 378 to 950 tok/s on an AMD RX 7700 XT with 64K context wired into Hermes Agent.
description_bg: Как мързеливото NVMe стриймване в llama.cpp Vulkan (--load-mode none --lazy-mode on) сваля заетата RAM памет от 12.7 GB на 4.8 GB и ускорява prompt prefill от 378 на 950 tok/s на AMD RX 7700 XT с 64K контекст в Hermes Agent.
tags: llama.cpp, Vulkan, Qwen 4, RX 7700 XT, Hermes Agent, Local LLM, MoE
---
<!-- lang:en -->

## The 12 GB VRAM Bottleneck

Running a 35-billion-parameter model on a midrange 12 GB GPU normally forces an ugly tradeoff: either crush quantization until code generation falls apart, or spill half the weights into system RAM and watch prompt processing crawl.

Mixture-of-Experts (MoE) changes that math. **Qwen 4 35B-A3B** holds 35B total parameters on disk, yet activates only roughly 3B parameters per token. That means compute per token stays close to a small 3B model while knowledge capacity scales with the full expert pool. The remaining bottleneck is memory residency: how you load 22-29 GiB of weights plus a 64K KV cache without choking a 12 GB GPU and 32 GB of host RAM.

## Verified Reference Hardware

Every measurement in this write-up comes from one real desktop workstation with zero cloud offloading:

| Component | Exact Specification | Role in Inference |
| :--- | :--- | :--- |
| GPU | AMD Radeon RX 7700 XT (12 GB VRAM, Vulkan) | Active attention, KV cache, hot layers |
| CPU | AMD Ryzen 7 5700X3D (8 physical cores, BelowNormal priority) | MoE routing, prompt orchestration, background headroom |
| System RAM | 32 GB DDR4-3600 | Host buffer without starving browser or IDE |
| NVMe Storage | Samsung SSD 980 PRO 1TB (PCIe 4.0) | Streams 10.73 GiB PLE tensors lazily on demand |

Running the server process at `BelowNormal` CPU priority keeps the desktop, browser, and editor responsive even during heavy 64K prompt prefills.

## Model Profiles and Quantization Tradeoffs

Instead of forcing one quant for every task, keeping two SHA-256 verified Cloudroom GGUF builds alongside the native vision projector (`mmproj-BF16.gguf`, 861 MiB) covers both deep engineering and fast iterative loops:

| Profile | GGUF File | Disk Size | KLD vs BF16 | KV Cache | Context & Thinking | Best Use |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Max Accuracy (Default) | `Qwen4-35B-A3B-Cloudroom-4bit.gguf` | 29.27 GiB | 0.0376 (near-BF16) | `q8_0` | 64K ctx + 12K thinking + Vision | Architecture, refactors, visual QA |
| Fast Mode | `Qwen4-35B-A3B-Cloudroom-2bit.gguf` | 22.45 GiB | 0.1193 | `q4_0` | 64K ctx + 4K thinking + Vision | Rapid tool calls, log analysis (~950 tok/s prefill) |
| Instant Mode | `Qwen4-35B-A3B-Cloudroom-2bit.gguf` | 22.45 GiB | 0.1193 | `q4_0` | 64K ctx + thinking off | Autocomplete, quick lookups |

## Why `--load-mode none --lazy-mode on` Changes Everything

With standard eager loading on a 12 GB Vulkan GPU, `llama.cpp` pulls far more inactive expert and PLE (Per-Layer Embedding) data into host RAM than a single forward pass needs. That causes two real problems: OS page cache thrashing and slower prompt prefill.

Switching `llama-server` on Vulkan to `--load-mode none --lazy-mode on` lets the 10.73 GiB PLE tables stream lazily straight off the Samsung 980 PRO NVMe drive while keeping hot compute and KV cache squarely on the RX 7700 XT:

| Metric | Before (Eager RAM Load) | After (`--load-mode none --lazy-mode on`) | Measured Delta |
| :--- | :--- | :--- | :--- |
| Prompt Prefill Throughput | ~378 tok/s | ~950 tok/s (Fast Mode) | ~2.5x faster prefill |
| Resident Host RAM | ~12.7 GB | ~4.8 GB | -7.9 GB RAM freed (-62%) |
| Context Window | 65,536 tokens | 65,536 tokens | Full 64K preserved |

> Lower resident RAM is not just a vanity metric. Freeing nearly 8 GB of RAM lets you run Chromium Playwright verification, a local dev server, your editor, and an MCP agent harness side by side without touching swap.

### Minimal Reproducible `llama-server` Flags

```bash
llama-server \
  -m D:\AI\models\Qwen4-35B-A3B-Cloudroom-4bit.gguf \
  --mmproj D:\AI\models\mmproj-BF16.gguf \
  -c 65536 \
  --cache-type-k q8_0 \
  --cache-type-v q8_0 \
  --flash-attn on \
  --load-mode none \
  --lazy-mode on \
  --host 127.0.0.1 \
  --port 8081
```

For Fast Mode (`~950 tok/s` prefill), swap to the 2-bit GGUF and `q4_0` KV cache (`--cache-type-k q4_0 --cache-type-v q4_0`). Want to calculate exact VRAM, RAM, and flags for your own GPU? Open the [Local LLM VRAM & KV-Cache Calculator](../tools.html#ai-vram) inside Plinta Local OS.

## Wiring Qwen 4 Into Hermes Agent With 64K Context

Exposing `llama-server` on localhost (`127.0.0.1:8081`) gives Hermes Agent a private OpenAI-compatible endpoint with native vision support and zero per-token API spend.

```yaml
# ~/.hermes/config.yaml (excerpt: keep API keys strictly in ~/.hermes/.env)
model:
  provider: custom
  base_url: http://127.0.0.1:8081/v1
  name: qwen4-35b-a3b
  context_length: 65536
  supports_vision: true
  image_input_mode: native

mcp_servers:
  plinta:
    command: node
    args: ["D:\\plinta-mcp\\dist\\index.js", "--modules=verify,llm,craft"]
  context7:
    command: npx
    args: ["-y", "@upstash/context7-mcp"]
```

### Practical Gotcha: Reasoning Effort Setting

In Hermes's reasoning dropdown, select **Low** or **High** (never **Max**). Qwen 4 only accepts `low`, `high`, or `xhigh` reasoning levels; sending `max` triggers an invalid reasoning parameter error.

## Honest Frontier vs. Local Reality

Local inference on a 12 GB consumer GPU is genuinely productive today, provided you pick the right jobs for it:

- **Where local Qwen 4 35B-A3B wins:** Private repositories that cannot leave your disk, high-frequency tool loops (MCP file checks, `plinta_gate` audits, Playwright verification), fast 64K log ingestion, and zero API billing surprises.
- **Where frontier cloud models still win:** Ambiguous greenfield architecture across dozens of interconnected files, subtle multi-system debugging, and novel visual taste decisions without tight guardrails.
- **How to close the gap:** Pair local models with progressive skill routing (`SKILL.md` loading 1-3 focused playbooks instead of a 13K mega-prompt) and deterministic MCP ground-truth tools (`plinta-mcp`) so the model validates every build against real compiler and browser evidence.

<!-- lang:bg -->

## Ограничението на 12 GB VRAM

Пускането на 35-милиарден модел върху видеокарта от среден клас с 12 GB VRAM обикновено води до неприятен компромис: или квантизацията се свива до степен кодът да се счупи, или теглата се разливат в системната RAM памет и обработката на промпта става болезнено бавна.

Архитектурата Mixture-of-Experts (MoE) променя тази сметка. **Qwen 4 35B-A3B** съдържа 35B общи параметри на диска, но активира едва около 3B параметъра на всеки генериран токен. Така изчисленията на токен остават близки до малък 3B модел, докато капацитетът от знания идва от целия набор експерти. Истинското тясно място остава паметта: как да държим 22-29 GiB тегла плюс 64K KV кеш без да задушим 12 GB видеокарта и 32 GB системна RAM.

## Реален тестван хардуер

Всички измервания в тази статия са от една реална десктоп машина, 100% локално без облачни сървъри:

| Компонент | Точна спецификация | Роля при инференция |
| :--- | :--- | :--- |
| Видеокарта (GPU) | AMD Radeon RX 7700 XT (12 GB VRAM, Vulkan) | Активни слоеве, attention и KV кеш |
| Процесор (CPU) | AMD Ryzen 7 5700X3D (8 физически ядра, BelowNormal приоритет) | MoE рутиране и оркестрация без лаг на ОС |
| Системна RAM | 32 GB DDR4-3600 | Буфер за хоста без да спира браузъра и редактора |
| NVMe SSD | Samsung SSD 980 PRO 1TB (PCIe 4.0) | Мързеливо стриймване на 10.73 GiB PLE тензори |

Пускането на сървъра с `BelowNormal` приоритет запазва десктопа, браузъра и IDE редактора напълно отзивчиви дори по време на тежък 64K prompt prefill.

## Профили и компромис между точност и скорост

Вместо един-единствен GGUF файл за всичко, два проверени по SHA-256 Cloudroom варианта плюс модула за визия (`mmproj-BF16.gguf`, 861 MiB) покриват и дълбоко инженерство, и бързи итерации:

| Профил | GGUF файл | Размер | KLD спрямо BF16 | KV кеш | Контекст и мислене | Подходящ за |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Max Accuracy (по подразбиране) | `Qwen4-35B-A3B-Cloudroom-4bit.gguf` | 29.27 GiB | 0.0376 (близо до BF16) | `q8_0` | 64K ctx + 12K thinking + Vision | Архитектура, рефакториране, визуален QA |
| Fast Mode | `Qwen4-35B-A3B-Cloudroom-2bit.gguf` | 22.45 GiB | 0.1193 | `q4_0` | 64K ctx + 4K thinking + Vision | Бързи tool цикли, логове (~950 tok/s prefill) |
| Instant Mode | `Qwen4-35B-A3B-Cloudroom-2bit.gguf` | 22.45 GiB | 0.1193 | `q4_0` | 64K ctx без thinking забавяне | Бързи справки и редакции |

## Защо `--load-mode none --lazy-mode on` променя играта

При стандартно зареждане на 12 GB Vulkan видеокарта `llama.cpp` зарежда в системната RAM много неактивни експерти и PLE (Per-Layer Embedding) таблици, които не са нужни за текущия токен. Това води до излишно заемане на RAM и по-бавен prefill.

С включване на `--load-mode none --lazy-mode on` под Vulkan, 10.73 GiB PLE данни се четат мързеливо директно от PCIe 4.0 Samsung 980 PRO NVMe, докато горещите слоеве и 64K KV кешът стоят на RX 7700 XT:

| Метрика | Преди (стандартно зареждане) | След (`--load-mode none --lazy-mode on`) | Измерена разлика |
| :--- | :--- | :--- | :--- |
| Prompt Prefill скорост | ~378 tok/s | ~950 tok/s (Fast Mode) | ~2.5x по-бърз prefill |
| Заета системна RAM | ~12.7 GB | ~4.8 GB | -7.9 GB освободена RAM (-62%) |
| Контекстен прозорец | 65,536 токена | 65,536 токена | Пълните 64K са запазени |

> По-ниската заета RAM не е козметично число. Освобождаването на близо 8 GB памет ти позволява да държиш Playwright браузър за визуална проверка, локален сървър, редактор и MCP агент едновременно без суапване към диска.

### Възпроизводими флагове за `llama-server`

```bash
llama-server \
  -m D:\AI\models\Qwen4-35B-A3B-Cloudroom-4bit.gguf \
  --mmproj D:\AI\models\mmproj-BF16.gguf \
  -c 65536 \
  --cache-type-k q8_0 \
  --cache-type-v q8_0 \
  --flash-attn on \
  --load-mode none \
  --lazy-mode on \
  --host 127.0.0.1 \
  --port 8081
```

За Fast Mode (`~950 tok/s` prefill) смени модела на 2-bit GGUF и задай `--cache-type-k q4_0 --cache-type-v q4_0`. За да сметнеш точните VRAM, RAM и флагове за твоята видеокарта, отвори [Local LLM VRAM & KV-Cache калкулатора](../tools.html#ai-vram) в Plinta Local OS.

## Свързване на Qwen 4 с Hermes Agent (64K контекст)

Когато `llama-server` слуша на `127.0.0.1:8081`, Hermes Agent получава локален OpenAI-съвместим endpoint с вградена поддръжка на изображения и нулева цена за токени:

```yaml
# ~/.hermes/config.yaml (извадка: API ключовете стоят само в ~/.hermes/.env)
model:
  provider: custom
  base_url: http://127.0.0.1:8081/v1
  name: qwen4-35b-a3b
  context_length: 65536
  supports_vision: true
  image_input_mode: native

mcp_servers:
  plinta:
    command: node
    args: ["D:\\plinta-mcp\\dist\\index.js", "--modules=verify,llm,craft"]
  context7:
    command: npx
    args: ["-y", "@upstash/context7-mcp"]
```

### Важен детайл в интерфейса на Hermes

В менюто за reasoning effort на Hermes избирай **Low** или **High** (НЕ **Max**). Qwen 4 приема само `low`, `high` или `xhigh`; подаването на `max` води до грешка в заявката.

## Честно сравнение: локален модел срещу frontier облак

Локалната инференция на 12 GB карта вече е реално полезна, стига да знаеш силните и слабите страни:

- **Къде локалният Qwen 4 35B-A3B печели:** Частни проекти, които не напускат машината, чести агентни цикли с MCP инструменти (`plinta_gate`, Playwright проверка), бърз анализ на 64K логове и нулеви сметки за API.
- **Къде frontier облачните модели остават по-силни:** Неясна архитектура от нулата в десетки свързани файлове, сложен мултисистемен дебъгинг и фини дизайнерски решения без строги правила.
- **Как затваряме разликата:** Комбинирай локалния модел с прогресивно рутиране на умения (`SKILL.md` зарежда само 1-3 плейбука вместо 13K мега-промпт) и детерминистична MCP проверка (`plinta-mcp`), за да получава моделът истински факти от компилатора и браузъра.

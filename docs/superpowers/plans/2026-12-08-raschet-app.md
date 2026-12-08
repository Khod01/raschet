# «Расчёт» — калькулятор производства деталей. План реализации

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Десктопное Windows-приложение (Electron, сборка в .exe) для расчёта стоимости деталей из листового металла по заказам DXF+PDF через 4 этапа: лазерная резка, гибка, сварка, цинкование.

**Architecture:** Electron main-процесс (Node) — файлы, DXF-парсинг, SQLite, сборка .exe; renderer — React 19 + Vite + Tailwind 4 по дизайн-киту «МЕТРИКА»; ИИ-разбор PDF — OpenCode Zen (`https://opencode.ai/zen/go/v1`, OpenAI-совместимый `/chat/completions`, заголовки `Authorization: Bearer <ключ>` и `x-opencode-session: raschet-app`), модель по умолчанию `subq-savant-1.4-free` (бесплатная, принимает PDF/изображения). Математика сметы — детерминированная, ИИ только извлекает данные.

**Tech Stack:** Electron 33+, electron-builder (NSIS + portable .exe), React 19, Vite 8, Tailwind 4 (`@tailwindcss/vite`), TypeScript 5.7, better-sqlite3, dxf-parser, pdfjs-dist, vitest.

**Spec:** `docs/superpowers/specs/2026-12-08-raschet-proizvodstva-design.md`

## Global Constraints

- Итог: установочный .exe и портативный .exe (electron-builder, Windows x64).
- Базовый URL API: `https://opencode.ai/zen/go/v1`; обязательный заголовок `x-opencode-session`.
- Модель по умолчанию: `subq-savant-1.4-free`; список моделей — из `GET /models`.
- Плотность чёрной стали 7,85 г/см³; дефолты: металл 75 000 ₽/т, отход 15%, резка 35 ₽/м, гибка 40 ₽/гиб, сварка 800 ₽/м, цинкование 36 000 ₽/т, наценка 0% — всё редактируемое.
- Расчёт в разрезе 1 детали; поле «количество» умножает все строки.
- DXF: одна деталь, единицы мм; отверстия вычитаются из веса, их контуры входят в длину реза.
- Операции добавляются выбором; цинкование недоступно для материалов с флагом `noZinc`.
- Без интернета: DXF-расчёт работает, ИИ-разбор — понятная ошибка.
- Дизайн: палитра Graphite #17231E / Acid Lime #C8F15A / Steel #69746E / Mist #F2F5F2, шрифт Manrope, `index.css` кита «МЕТРИКА» переносится из `C:\Users\Kirill\AppData\Local\Temp\opencode\design_example\index.css` (копия уже распакована; исходник `C:\Users\Kirill\Desktop\Пример дизайна\src.zip`).
- Русский язык интерфейса.

## Review Focus

1. **DXF без контура / только текст** → парсер возвращает пустую геометрию, UI показывает «не найдена геометрия», а не краш или вес 0 ₽. Тест в Task 3.
2. **ИИ вернул мусор / не JSON** → валидация схемы отклоняет ответ, поля доступны для ручного ввода, расчёт не блокируется. Тест в Task 4.
3. **Нет ключа API / нет сети** → понятное сообщение «Проверьте ключ/подключение», DXF-часть продолжает работать. Тест в Task 4.
4. **Толщина 0 / материал без цены** → валидация формы не даёт рассчитать, подсказка в поле. Тест в Task 2.
5. **Количество 0 или дробное < 1** → clamp до ≥1, целое. Тест в Task 2.

---

### Task 1: Каркас приложения (Electron + Vite + React + кит «МЕТРИКА»)

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `electron/main.ts`, `electron/preload.ts`
- Create: `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/components/Icon.tsx`
- Create: `vitest.config.ts`, `tests/smoke.test.ts`
- Init: git-репозиторий в `C:\Users\Kirill\Desktop\Расчет`

**Interfaces:**
- Produces: рабочее окно Electron с тёмным UI кита «МЕТРИКА»; скрипты `npm run dev` (vite+electron), `npm test` (vitest), `npm run build` (vite build), `npm run dist` (electron-builder). IPC-канал `settings:get/set`, `history:list/save`, `ai:analyze`, `dxf:metrics` объявлены в `preload.ts` через `contextBridge.exposeInMainWorld('api', {...})` — типы в `src/types.ts`.

- [ ] **Step 1:** git init, scaffolding: package.json (electron, electron-builder, vite, react 19, tailwindcss 4, @tailwindcss/vite, typescript, vitest), vite.config.ts (react + tailwind плагины, `base: './'`, build.outDir `dist`), tsconfig.
- [ ] **Step 2:** перенести `index.css` кита «МЕТРИКА» и `Icon.tsx` из дизайн-примера; `App.tsx` — заглушка с сайдбаром (Новый расчёт / История / Настройки) и пустой областью.
- [ ] **Step 3:** `electron/main.ts`: создать BrowserWindow 1280×800, загрузка `dist/index.html` в prod / dev-сервера в dev; `preload.ts` с `contextBridge`.
- [ ] **Step 4:** smoke-тест: `npm test` — `expect(true).toBe(true)` проверяет запуск vitest. Expected: PASS.
- [ ] **Step 5:** запуск `npm run dev` вручную — окно открывается, палитра и шрифт совпадают с китом. Commit: `feat: electron+react каркас с дизайн-китом МЕТРИКА`.

### Task 2: Ядро расчёта сметы (детерминированная математика)

**Files:**
- Create: `src/core/calc.ts`, `src/core/types.ts`
- Test: `tests/calc.test.ts`

**Interfaces:**
- Produces:
  - `types.ts`: `Material {id, name, density, pricePerTon, noZinc}`, `Tariffs {metalPricePerTon, wasteRate, cutPerMeter, bendEach, weldPerMeter, zincPerTon, markupPct, cutThicknessK: {maxMm, k}[], weldLegK: {legMm, k}[]}`, `SmetaInput {cutLengthM, holes, areaM2, thicknessMm, bends, welds: {lengthM, legMm}[], material, qty, operations: ('cut'|'bend'|'weld'|'zinc')[]}`, `SmetaRow {key, label, amount}`, `SmetaResult {rows: SmetaRow[], total, unitTotal}`.
  - `calc.ts`: `computeSmeta(input, tariffs): SmetaResult` — weight = (area − holesArea) × thickness × density; металл = weight × price × (1+waste); резка = cutLength × rate × коэфф.толщины; гибка = bends × rate; сварка = Σ(length × rate × коэфф.катета); цинкование = weight × rate; каждая строка × qty; наценка % к итогу; `unitTotal` — на 1 деталь.
  - `validateInput(input): string[]` — список ошибок (толщина ≤ 0, material null, qty < 1 и т.п.).

- [ ] **Step 1:** failing-тест: деталь 0,5 м², толщина 3 мм, длина реза 2 м, 2 гиба, шов 0,4 м катет 4, цинк; проверить каждую строку формулой вручную и `qty: 5` удваивает-упятеряет; наценка 10% к итогу; clamp qty 0→1.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** реализовать `types.ts` + `calc.ts`.
- [ ] **Step 4:** `npm test` → PASS. Commit: `feat: ядро расчёта сметы`.

### Task 3: DXF-парсер (геометрия → метрики)

**Files:**
- Create: `src/core/dxf.ts`
- Create: `tests/fixtures/simple-plate.dxf`, `tests/fixtures/plate-with-holes.dxf`
- Test: `tests/dxf.test.ts`

**Interfaces:**
- Produces: `analyzeDxf(text: string): {cutLengthM, holes: {d, n}[], areaM2, holesAreaM2, boundsMm}` — сумма длин LINE/LWPOLYLINE/CIRCLE/ARC/ELLIPSE/SPLINE (дуги по радиусу и углу); отверстия — окружности < половины габарита детали; INSUNITS учёт (масштаб, если ≠ мм). Renderer вызывает через IPC `dxf:metrics`.

- [ ] **Step 1:** failing-тест: фикстура-прямоугольник 100×50 мм → cutLength 0,3 м, area 0,005 м²; фикстура с 2 отверстиями Ø10 → holesArea вычтена, cutLength включает 2×π×5 мм.
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** реализовать на `dxf-parser`.
- [ ] **Step 4:** `npm test` → PASS (включая кейс Review Focus 1: пустой DXF → поля 0, ошибки нет). Commit: `feat: DXF-парсер`.

### Task 4: Клиент OpenCode Zen (разбор PDF ИИ)

**Files:**
- Create: `electron/zen.ts`
- Test: `tests/zen.test.ts`

**Interfaces:**
- Consumes: API из Global Constraints. Produces:
  - `listModels(key): Promise<{id, name}[]>` — GET `/models`.
  - `analyzeDrawing({key, model, pdfBase64, prompt}): Promise<DrawingData>` — POST `/chat/completions`, изображения/страницы PDF в `content` (image_url data:URL), `response_format` JSON; `DrawingData = {bends: number, welds: {lengthM, legMm}[]}`.
  - `parseDrawingData(raw: string): DrawingData | null` — строгая валидация JSON (Review Focus 2).

- [ ] **Step 1:** failing-тесты с подменённым fetch: валидный ответ → распарсен; мусор → null; fetch отклонён → понятная ошибка «Проверьте подключение/ключ» (Review Focus 3).
- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** реализовать `zen.ts`.
- [ ] **Step 4:** `npm test` → PASS. Один живой smoke-тест вручную: запрос к реальному API с ключом из настроек тест-системы (см. Secrets). Commit: `feat: клиент Zen API`.

### Task 5: Хранилище (настройки + история, SQLite)

**Files:**
- Create: `electron/store.ts`, `data/app.db` (создаётся в рантайме в `app.getPath('userData')`)
- Test: `tests/store.test.ts`

**Interfaces:**
- Produces: `getSettings(): Settings`, `saveSettings(s)`, `listHistory(): Calculation[]`, `saveCalculation(c)`, `updateCalculation(c)`; `Settings {api_key, model, tariffs, materials[]}` с дефолтами из Global Constraints; IPC-обработчики в `electron/main.ts` для всех каналов из preload.

- [ ] **Step 1:** failing-тест: saveSettings→getSettings round-trip; saveCalculation→listHistory; better-sqlite3 в памяти для теста.
- [ ] **Step 2:** FAIL → Step 3: реализовать → Step 4: PASS. Commit: `feat: настройки и история в SQLite`.

### Task 6: Экран «Новый расчёт» (загрузка файлов, разбор, выбор операций)

**Files:**
- Create: `src/screens/NewCalc.tsx`, `src/components/DxfPreview.tsx`, `src/components/FileDrop.tsx`, `src/components/OperationPicker.tsx`

**Interfaces:**
- Consumes: `api.dxf.metrics()`, `api.ai.analyze()`, `api.settings.get()` из Task 1/4/5; Produces: `NewCalcDraft` → передаётся в Смету.

- [ ] **Step 1:** FileDrop (drag&drop + выбор файлов, типы .dxf/.pdf), поля: название, материал (select из настроек), толщина, количество; предпросмотр контура из DXF (SVG по bounds); чекбоксы операций (цинкование скрыто при noZinc).
- [ ] **Step 2:** ручная проверка: загрузка тестового DXF из Task 3 → метрики и предпросмотр верны; загрузка PDF → прогресс, затем результат ИИ или ручной ввод при ошибке (Review Focus 2/3). Commit: `feat: экран нового расчёта`.

### Task 7: Экран «Смета» (строки, итог, экспорт)

**Files:**
- Create: `src/screens/Smeta.tsx`, `electron/export.ts`

**Interfaces:**
- Consumes: `computeSmeta`, `saveCalculation`. Produces: PDF-файл сметы (№, дата, таблица строк, итог) через IPC `export:pdf`.

- [ ] **Step 1:** таблица строк с редактируемыми количествами/введёнными данными, большой итог, «Сохранить» (история, статус Черновик/Готово), «Экспорт PDF».
- [ ] **Step 2:** ручная проверка на данных Task 6; экспорт открывается корректно. Commit: `feat: экран сметы и экспорт`.

### Task 8: «История» и «Настройки»

**Files:**
- Create: `src/screens/History.tsx`, `src/screens/Settings.tsx`, `src/components/NumberTable.tsx`

**Interfaces:**
- Consumes: `api.history.*`, `api.settings.*`, `api.zen.models` (список моделей в селект), тест-кнопка «Проверить API».

- [ ] **Step 1:** История: карточки из кита (№, название, статус, сумма), поиск, открытие расчёта на редактирование.
- [ ] **Step 2:** Настройки: тарифы, таблицы коэффициентов (толщина резки, катет сварки), материалы (CRUD, плотность/цена/noZinc), API-ключ (password-поле), модель (select из `/models`), кнопка теста API.
- [ ] **Step 3:** ручная проверка обоих экранов. Commit: `feat: история и настройки`.

### Task 9: Сборка .exe (electron-builder)

**Files:**
- Modify: `package.json` (build-секция electron-builder)
- Create: `build/icon.ico`

**Interfaces:**
- Produces: `dist/Raschet Setup <version>.exe` (NSIS) и портативный `Raschet.exe`.

- [ ] **Step 1:** конфиг electron-builder: appId `ru.raschet.app`, productName «Расчёт», targets `nsis` + `portable`, x64, better-sqlite3 rebuild; иконка-заглушка.
- [ ] **Step 2:** `npm run dist` — сборка без ошибок; запуск полученного .exe на этой машине: окно открывается, расчёт из фикстур Task 3 работает, история сохраняется между перезапусками.
- [ ] **Step 3:** Commit: `build: сборка .exe` и итоговая сводка пользователю (пути к .exe).

## Secrets

- Zen API-ключ: выдаётся пользователем в сессии (`oc_sk_...`), хранится в настройках приложения; в код и тесты не зашивать — читать из настроек/переменной окружения.

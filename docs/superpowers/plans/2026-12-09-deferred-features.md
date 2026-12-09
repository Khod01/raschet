# План: 4 отложенные функции (давальческое, цена по толщине, врезки, раскладка)

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans (нативный режим, выбран ранее). Шаги с чекбоксами.

**Goal:** Давальческое сырьё, цена металла по толщине, стоимость врезок лазера, раскладка детали на стандартный лист.

**Spec:** docs/superpowers/specs/2026-12-08-raschet-proizvodstva-design.md (раздел «Отложено»)

## Global Constraints
- При расчёте по листам отход 15% НЕ применяется (лист цельный) — Ruling: пользователь не возразил на предложение.
- Проколы: тариф ₽/врезку без коэффициента толщины — цена уже включает ээ/газ (слова автора).
- Проколы = число замкнутых контуров DXF (внешний + врезки + отверстия).

## Task 1: ядро расчёта (tests/calc.test.ts → src/core/calc.ts, types, defaults)
- [ ] RED: customerMetal=true → нет строки metal; цена по tiers (толщина 5 → 72 000); piercings × pierceEach добавлены в cut; sheet-раскладка: partsPerSheet=4, лист 1250×2500×3мм → металл = ceil(qty/4)×стоимость листа/qty, отход не применён; без листа — старая формула.
- [ ] GREEN: types (+priceTiers, +pierceEach, +contours, +customerMetal, +partsPerSheet, +sheet), calc, defaults.
- [ ] Commit.

## Task 2: DXF contours (tests/dxf.test.ts → src/core/dxf.ts)
- [ ] RED: plate-with-holes.dxf → contours = 3 (внешний + 2 отверстия); простой прямоугольник → 1.
- [ ] GREEN: считаем loops.length + circles.length (все окружности = проколы).
- [ ] Commit.

## Task 3: UI (NewCalc, Settings, Smeta)
- [ ] NewCalc: тоггл «Металл заказчика (давальческое)»; поля листа (W×H, из настроек, запоминаются в settings.sheet); строка «Лист: N шт/лист, вес X кг» при заданных размерах; piercings и partsPerSheet → draft.
- [ ] Settings: таблица priceTiers у каждого материала; поле «Стоимость врезки, ₽»; поля листа по умолчанию.
- [ ] Smeta: подсказка про давальческое/лист в строке металла.
- [ ] Ручная проверка + Commit.

## Task 4: пересборка .exe
- [ ] npm run dist, запуск проверен, Commit.

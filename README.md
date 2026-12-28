# Coir BD — ছোবড়া গাইড

A fully offline, bilingual (English / বাংলা) guide to coconut coir
(ছোবড়া, chhobra) in Bangladesh: source-labelled facts, grades and uses,
a husk→fibre/pith planner, a retting ready-date helper, a safety
checklist, a batch log, and a quiz. Zero network requests; all state in
`localStorage`.

MUSE Project Factory Ω run #774 (2026-12-28, 15:00 Asia/Dhaka slot).

## Problem

Bangladesh produces about 10,279 t of raw coir a year (FAOSTAT 2024,
0.6% of world output) and hundreds of small factories in the southern
coastal districts employ over 100,000 people (BSS, 29 Nov 2026) — yet
the husk is still often burned or dumped, and growers, processors and
buyers lack a single Bangla-first reference for yields, retting times,
grading and safety. This app puts those numbers, with their sources and
their disagreements, in one offline page.

## Features

- **Guide** — 8 source-labelled facts (FAO coir processing report, BSS
  29 Nov 2026, FAOSTAT 2024, Dhaka Tribune): husk share 30–35% of nut
  weight, ~30% fibre / ~70% pith split, Bangladesh production and hubs,
  brown vs white coir, retting times, lignin figures shown apart where
  sources disagree (FAO ~32% vs reviews 40–46%), HS 530500.
- **Grades & uses** — 8 searchable/filterable uses (cocopeat, paposh,
  rope, rubberised coir, geotextiles, brushes, boards, nursery pots)
  with persisted favourites and an empty state.
- **Planner** — nuts × average nut weight → husk/fibre/pith bands;
  husk kg → fibre, pith and 5 kg cocopeat blocks; retting start date +
  method (pond 90–180 d, backwater 300–365 d, mechanical 5 d, enzyme
  3–5 d) → ready window. All inputs validated.
- **Safety** — 6-item checklist (EC washing, retting-water pollution,
  dust, drying to ~15%, fire, honest grading), persisted.
- **Log** — husk/fibre/pith/sale batches in `localStorage`, future
  dates rejected, JSON export / strict import / typed-DELETE erase.
  Ships empty.
- **Quiz** — 8 bilingual questions with persisted best score.
- EN/বাংলা toggle persisted, Bengali digits, responsive to 390 px.

## Stack

Vanilla HTML/CSS/JS, no dependencies, no build step. `js/core.js`
holds data + pure logic (also loadable in Node for tests); `js/app.js`
renders.

## Prerequisites / install / run

Any modern browser. Open `index.html`, or serve the folder:

```sh
python3 -m http.server 8000
```

## Testing

```sh
node tests/run-tests.js   # 24 unit tests
node tests/smoke.mjs      # 54 headless-Chromium checks @1280 + @390
```

Real results in `TEST_RESULTS.md`.

## Deployment

Static site — GitHub Pages (main branch, root):
https://fahad3235.github.io/coir-bd/

## Limitations

- Planner outputs are bands from published ratios (30–35% husk,
  30/70 split), not guarantees; variety, moisture and washing/drying
  losses move real yields.
- No live prices — none could be verified, so none are shown.
- Production figures are FAOSTAT 2024 as summarised by Global Farms;
  employment/hub figures are BSS reporting, labelled as such.
- Log data lives only in the browser that created it.

## Status

PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md; status updated at record
time if the push is still awaiting approval).

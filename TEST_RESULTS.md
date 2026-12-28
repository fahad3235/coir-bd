# Test results — coir-bd (run #774, 2026-12-28)

- `node tests/run-tests.js` — **24/24 passed** (data shape/bilingual,
  husk bands 1000×1.2 kg → 360–420 kg husk, fibre/pith split, 14×5 kg
  blocks from 100 kg husk, retting windows, log validation, strict
  import, quiz scoring, Bengali digits).
- `node tests/smoke.mjs` — **54/54 passed** (headless Chromium,
  1280 px + 390 px: tabs, facts, filters, Bangla search, planner,
  invalid-input rejection, safety/log persistence, future-date
  rejection, export tag, quiz 8/8, Bangla UI, no overflow, zero
  network requests, zero page errors).
- One repair cycle: native `min` validation blocked form submit before
  the app's own error could show — forms now carry `novalidate` and the
  smoke check passes.

# HomeBudget — Household Budget Tracker

[![make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/qiuxf72-stack/household-budget-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/qiuxf72-stack/household-budget-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

Entry for the make.fun bounty **“Make the best household budget site”**
(`best-household-budget-site-20261126-1457`): $50, 10 places × $5,
entries close **2026-11-29 14:57 UTC (22:57 Beijing)**.

A working household budget site that runs offline in a browser, on desktop
and on phone, from static files with no network request and no build step.

## What it does

Four pages, all reached from the top nav, all working, all figures computed
live from the household's transactions (129 seeded transactions, Jun–Nov 2026):

- **Dashboard** — income / spending / saved / savings-rate cards, spending
  donut by category, top categories, recent transactions, quick-add form.
- **Transactions** — full list with category + type filters, add and delete,
  monthly totals. Month navigator (‹ ›) switches Jun–Nov 2026 everywhere.
- **Budgets** — per-category monthly budget with progress bars and
  over / almost-there / on-track status; edit any budget and it saves.
- **Reports** — income vs spending bars for the last 6 months, average
  savings rate, category breakdown, biggest non-rent expenses, and data
  tools: export JSON, reset sample data, clear all data.

Data is saved in the browser's localStorage only. Nothing is uploaded.

## Run it locally

Requires Node.js 22.18+ (tested on Node 24.22.1). No install, no build.

```sh
node serve.ts            # serves app/ at http://localhost:8080
# or: node serve.ts --port 8123
```

Open http://localhost:8080 in a desktop browser; resize to ~390px wide (or
open on a phone) for the phone layout.

## Check the entry (what the grader runs)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, stdlib only) copies `app/` and `screenshots/` to the
output dir and writes `dossier.json` with the vendored
`vendor/makefun-frontend.ts` (the kit's copy, unchanged — do not edit it).
Dossier check on 2026-11-28: first load 6 files, 13,888 bytes gzip-9,
0 URLs in the source.

Screenshots (`screenshots/`, first by name is the cover):

| file | view | size |
| --- | --- | --- |
| `1-dashboard.jpg` | Dashboard, desktop | 1280×800 |
| `2-budgets.jpg` | Budgets, desktop | 1280×1000 |
| `3-reports.jpg` | Reports, desktop | 1280×1000 |
| `4-dashboard-phone.jpg` | Dashboard, phone | 390×844 |

All are real renders of this code in headless Chromium (Playwright), each
under the 256 KiB cap. `shots.json` records the view each was taken of.

## Verified locally (2026-11-28)

- `node --check` passes for `app/*.js`, `main.ts`, `serve.ts`.
- No external URLs anywhere in `app/` (no CDN, no web fonts, no images).
- `main.ts` runs and writes a valid `dossier.json`.
- 15/15 browser interaction tests pass: add/delete transaction, month
  navigation, budget edit + persistence across reload, category filter,
  reports render, reset-to-sample, zero console/page errors.
- `grade-local` is **not** available for this bounty: it is a program/v1
  competition whose scorer is not published in the kit (the CLI says the
  house grades it server-side).

## Submit (status 2026-11-29 morning)

What is already in place:

- make.fun account **@bright-beacon-27-3271** (wallet login in Phantom,
  wallet `CU9kfx9GvUqk2CNtYzrDBZ91yBH9dG2oHjcWF9EGnYZf`). This is the
  submitting account; the earlier Google account @qiu-xf is empty.
- Public GitHub repository https://github.com/qiuxf72-stack/household-budget-site
  (created 2026-11-28, MIT LICENSE, main branch).
- Claim file `.makefun/owner.json` with the wallet address above, so the
  repo is proven to belong to the submitting wallet account.
- This repository content, built 2026-11-28 night, session started after
  the competition opened (2026-11-26 22:57 Beijing), so the
  `thinking_in_window` rule is satisfied.

What is still missing before submitting:

1. **Transcript bundle**: the entry needs a bundle of the agent sessions
   that built it (`node cli/makefun.mjs bundle` from the unpacked kit).
   This build ran in a subagent session — run `bundle --dry-run` first
   and confirm it finds this session. If the kit cannot find the session
   log, the entry can only be handed over, and for this bounty a
   handed-over entry is ranked but takes **no paid place**
   (`handed_over_places: none`). Do not submit until `check` passes.
2. Run the kit's pre-submit checks, then submit before
   **2026-11-29 22:57 Beijing** (max 10 submissions/day, 20 total;
   the last submission before the deadline is the final entry).

Kit (reference, not part of this repo): the competition kit is at
`../best-household-budget-site-20261126-1457-kit/` with `RULES.txt`,
`kit.json` and `cli/makefun.mjs`.

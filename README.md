# HomeLedger — Household Budget Site

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![make.fun entry](https://make.fun/badge/best-household-budget-site-20261126-1457/Anggit98tkj/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457/Anggit98tkj/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

HomeLedger is a household budget site that runs from static files in any
browser, on a desktop and on a phone, with no network request. It is my
entry for the [best household budget site bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457)
on make.fun.

## What it does

- **Dashboard** — November 2026 at a glance: income, spending, what is left,
  the savings rate, spending by category against budget, savings goals and
  recent transactions.
- **Transactions** — every dollar in and out, with a working add form and a
  delete button on each row. New entries save in the browser and every number
  on the site moves with them.
- **Budget** — a monthly budget per category with a progress bar, an
  on-track / almost-spent / over-budget tag, and an editable budget amount.
- **Goals** — savings goals with progress bars, an add-money form per goal,
  and a form to start a new goal.

The figures are one household's November 2026: $5,450 of income, $3,709.28
spent including an $800 savings transfer, $1,740.72 left.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. No build step, no network.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library.

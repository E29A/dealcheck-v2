# DealCheck — Black Friday 2026, checked live

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/E29A/dealcheck-v2/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/E29A/dealcheck-v2/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

55 real Black Friday 2026 deals, each checked at its store on Nov 28, 2026, with an
honest verdict on whether it is really a deal.

## What it is

A static deal finder (no build step, no network requests) that runs in a desktop
browser and on a phone. Every deal shows its product, store, sale price, usual
price, discount, store link and the time its price was checked — plus a verdict
signal (NEW LOW / STRONG / ROUTINE) with the evidence behind it.

- **55 deals** · 11 categories · 6 stores · 7 new lows · 6 cross-store compares
- Search, category chips, store / discount / verdict filters, 4 sorts
- A detail page per deal: evidence (source + check time), the verdict explained,
  and the same product compared across stores where it is listed twice
- Grid, Top-deal and List views; phone layout included

## How the prices were checked

Every price was read by the builder on 2026-11-28 from the source named on the
deal (The Shortcut, 9to5Toys, PC Guide, USA Today, CNN Underscored, ComicBook,
neeshu.com). Store links are the store's own search for the product, so each one
opens the matching product. Verdicts are honest: NEW LOW only where a source
calls it the lowest price ever; ROUTINE where the discount is modest
(the Switch 2 bundle is $50 off and the console alone is not discounted).

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Open `app/index.html` directly, or serve it with any static server. The hand-in
program is `main.ts` (Node 22):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT. Built for the [make.fun Black Friday deal finder bounty](https://make.fun/bounty/black-friday-deal-finder-01?ref=360dry7e).

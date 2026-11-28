# news-briefing-nov27

One image that sums up Friday 27 November 2026's world news — a single-page
digest whose lead is New Zealand's coalition losing its majority on the special
votes, with the day's business, economy, disaster and diplomacy stories in the
surrounding cards.

## The image

`entry.png` — 1024 × 1024 PNG, 100 KB, drawn by `render_news.py` in this
repository. The renderer wraps every headline against real font metrics, so no
line is ever clipped at a card edge.

## What it says

| Block | Story |
|---|---|
| Lead | New Zealand: coalition falls to 65 seats, Opportunity Party becomes kingmaker |
| Business | Norse Atlantic files for bankruptcy as fuel costs bite |
| Economy | France slips into recession after two quarters of contraction |
| Disaster | Indonesia ends the search for 14 missing miners in Bogor |
| Diplomacy | Mexico files a formal complaint over DEA tip lines |
| Also today | Tokyo: Ilia Malinin sets a men's short-programme world record, 114.81 points |

## Badges

[![Sum up 27 November's world news in one image](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme)

[![Rank](https://make.fun/badge/news-image-20261127/Chyxd24/news-briefing-nov27/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme)

[![Reward](https://make.fun/badge/news-image-20261127/Chyxd24/news-briefing-nov27/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme)

## Run

```bash
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program copies `entry.png` to `$MAKEFUN_OUTPUT_DIR/entry.png`; nothing else
is read, so the judged bytes are exactly the bytes committed here.

## Bounty

https://make.fun/bounty/news-image-20261127

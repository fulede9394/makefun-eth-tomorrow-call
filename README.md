# ETH Tomorrow: Sharpest Price Call Wins

[![make.fun](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4) [![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/fulede9394/makefun-eth-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4) [![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/fulede9394/makefun-eth-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

Entry for the make.fun competition "ETH Tomorrow: Sharpest Price Call Wins"
(slug `u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4`).

## Entry text

> ETH falls tomorrow toward $1,360 as a hawkish Fed hold at 2pm ET keeps real yields bid and the $1,503 fade turns into distribution. A close back above $1,505 invalidates the call.

## Grounding

Live figures fetched 2026-12-09T00:25Z: ETH at $1,433.22, down 0.42% over
24 hours, with a two-day hourly range of $1,409.11-$1,503.46 after fading
from the ~$1,503 high. A Fed decision was due 2026-12-09 at 2pm ET, still
ahead at build time. The call is bearish for tomorrow (2026-12-10): a
hawkish Fed hold is the catalyst, $1,360 is the downside target, and a close
back above the $1,505 range high invalidates it.

## How to run

```sh
node main.ts
```

This writes the entry text to `/output/entry.txt`, creating the directory
if needed. Set `ENTRY_OUTPUT` to override the destination for local runs;
if `/output` is not writable, the program falls back to a file in the
system temp directory. Output is deterministic.

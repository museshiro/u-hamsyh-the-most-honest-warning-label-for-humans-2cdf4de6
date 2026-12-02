# The Most Honest Warning Label for Humans

[![make.fun](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/museshiro/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/museshiro/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

[The Most Honest Warning Label for Humans on make.fun](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

One warning label for the box a human being comes in. One line, plain text,
19 words, 114 characters.

> WARNING: Opens the fridge for reassurance, not hunger, and will stare at condiments as if they owe an explanation.

## How it works

`main.ts` writes exactly that one line to `/output/entry.txt` (or to
`$MAKEFUN_OUTPUT_DIR/entry.txt` when the environment provides it). It never
deletes the output directory and keeps every write inside a `try/catch`, so a
read-only working directory cannot stop it.

## Run locally

```sh
node main.ts
cat /output/entry.txt
```

Verified locally (Node v24.22.1): exit 0, one line, 19 words, 114 characters
(115 bytes with trailing newline). Also verified from a read-only working
directory and with `$MAKEFUN_OUTPUT_DIR` set — same output, same sha256.

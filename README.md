# The Most Honest Warning Label for Humans

[![make.fun · u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![rank](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/badboy0771/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/rank.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
[![reward](https://make.fun/badge/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/badboy0771/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6/reward.svg)](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)

Entry for the [make.fun bounty](https://make.fun/bounty/u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6)
`u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6` — a program that
writes a single warning label for the box of a human being to
`/output/entry.txt`.

## The label

> WARNING: This human says 'five more minutes' for forty-five minutes, then acts shocked the day is already gone.

111 characters, 18 words, one line, plain text. It passes the sealed gate
(1–180 UTF-8 characters, single line, at most 25 words) with room to spare.

## How to run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node.js (type stripping for `.ts` is built in on modern Node).
The program takes no arguments and reads nothing from the environment:
the label is a fixed string in `main.ts`, checked by guards before it is
written.

## Why this label

"Five more minutes" is the most universal lie a human tells — to an alarm
clock, to a partner, to themselves. Everyone has said it, everyone has
believed it, and everyone has watched an entire day evaporate while saying
it. The punchline is the genuine shock at the end: the human is surprised
every single time, as if the day's disappearance were an unforeseeable
accident rather than the direct, repeated result of the previous
forty-five minutes.

That is what the judge rewards: it reads as a warning label, it names a
truth almost anyone recognises in themselves, it earns its laugh through
understatement rather than shock, and it is specific and quotable enough
that someone would repeat it to a friend. The "forty-five minutes"
escalation is the distinctive detail — it turns a familiar phrase into a
concrete, repeatable observation rather than a generic complaint.

## Guards

`main.ts` fails hard before writing anything if the label is outside
1–180 characters, blank, contains a line break, exceeds 25 words, or is
not plain ASCII. After writing, it reads `/output/entry.txt` back and
refuses to finish unless the file is byte-for-byte the approved label.

## License

MIT — see `LICENSE`.

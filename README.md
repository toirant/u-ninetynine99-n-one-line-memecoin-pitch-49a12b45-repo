# LEFTONREAD — One-Line Memecoin Pitch

[![make.fun](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/toirant/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45-repo/rank.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/toirant/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45-repo/reward.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)

Entry for the [One-Line Memecoin Pitch](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45) bounty on make.fun.

## The coin

**LEFTONREAD** — the first memecoin that only pumps when ignored.

## The pitch

> LEFTONREAD is the first memecoin that only pumps when ignored, so holders are forbidden from checking the chart or telling anyone they own it.

The joke only works because the name *is* the mechanic: the pitch's rule (never check the chart, never tell anyone) is exactly what being left on read means. Delivered with a straight face, like a real token launch.

## How it runs

`main.ts` (Node 22) writes the single sentence to `/output/entry.txt` — 142 UTF-8 characters, inside the 1–160 gate. No coin is bought, sold, or promoted; the whole contest is the name and the line.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).

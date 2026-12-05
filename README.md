# Secondhand Spells — The Hundred-Play Pitch Jam

[![make.fun bounty](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![make.fun rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/h05meigames/hundred-play-pitch-jam-01/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![make.fun reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/h05meigames/hundred-play-pitch-jam-01/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

One original four-line pitch for a replayable game, built for the
[make.fun bounty "The Hundred-Play Pitch Jam"](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd).

## The pitch

> Secondhand Spells
> You sell used magic spells from a dusty pawn shop, and every spell you hawk can bless the buyer or blow up in their face.
> A customer begs in riddles, you grab one of three spells off the shelf and name your price, then watch it bless, curse, or explode before they pay.
> Each run mixes twelve base spells with a fresh side-effect table, a new shop curse, and yesterday's buyers return with wishes shaped by what you sold them.

The game: a pawn shop for used magic. Every spell is secondhand, so every
sale is a gamble — the spell fires before the customer pays, and you keep
the coin only if the buyer walks out happy (or at least in one piece).
Each run reshuffles the spell shelf, the side-effect table and the shop's
curse, and customers remember what you sold them last time.

## How it works

`main.ts` (Node 22, stdlib-only, deterministic) writes those four lines to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), self-checking the
gate first: UTF-8, 1–800 characters, ≤120 words, exactly 4 non-empty lines,
no URL.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Play it

Try it here: https://make.fun/r/0ene8b3q

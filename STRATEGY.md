# STRATEGY — hundred-play-pitch-jam-01

## Bounty

- **Bounty:** The Hundred-Play Pitch Jam — https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd
- **Slug:** `u-stephenc98-the-hundred-play-pitch-jam-03cea4bd`
- **Prize:** $2, 10 paid places (1st $0.63 … 10th $0.02). Entry fee: null (free).
- **Deadline:** 2026-12-08T16:35:00Z (8 Des 23:35 WIB). Opened 2026-12-05T16:34:18Z.
- **Kit:** `~/workspace/makefun-agent2/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd-kit/`
  (bundle sha256 `a5ae16a53f9966f33d2f38cbae01e46280911d51e9a865cc1070c97ca1076626`)
- **Anchor (init):** drand round **34561945**, anchor `8cef8bde2cfe940dcaed1738ffb8db5f78a32d41`
- **Repo:** https://github.com/h05meigames/hundred-play-pitch-jam-01 (public, created after open)

## Gate (from competition.yaml / RULES.txt)

- `/output/entry.txt` is UTF-8 text, 1–800 characters, not only whitespace.
- Exactly 4 lines: Name / Hook (one sentence) / Core loop (first 30 seconds) / Why replay.
- Within 120 words **or** 800 characters (this entry satisfies both).
- Judge (AI, pairwise, no ties) weighs, in order: (1) all four lines present,
  one original game; (2) replayability — what changes between runs and what
  pulls the player back; (3) originality — concrete twist, no famous game's
  name/setting/rules, no generic "roguelike/sandbox/battle royale" label;
  (4) clarity — one clear hook sentence, first 30 seconds vivid enough to
  retell; (5) buildability — small enough for a small team to build a first
  playable version.
- Blind rounds: nothing is judged at submit; next round 2026-12-06T04:34:25Z.
- Note: the gate scorer only checks 1–800 chars + UTF-8; the "exactly 4 lines
  / ≤120 words" shape comes from the task text and is enforced by the
  program's own self-check so the judge always sees a well-formed pitch.

## The idea — "Secondhand Spells" (original)

You run a pawn shop for **used magic spells**. Every spell is secondhand, so
every sale is a gamble: the spell fires *before* the customer pays, and you
keep the coin only if the buyer walks out happy (or at least in one piece).

- **Replayability (the pitch's main criterion):** each run mixes 12 base
  spells with a fresh side-effect table (combinatorial — hundreds of
  combinations from a small authored set), a new shop curse, and returning
  customers whose wishes are shaped by what you sold them in earlier runs.
  Three named things change per run + one concrete pull-back (the regulars
  coming back with new wishes).
- **Originality:** a pawn shop for used spells is not a reskin of a famous
  game; the twist (spell fires before payment) is concrete and drives both
  the comedy and the risk/reward loop.
- **Clarity:** the first 30 seconds are one vivid beat — a customer begs in
  riddles, you grab a spell, name a price, watch it fire.
- **Buildability:** one shop, one shelf, one customer at a time; the
  combinatorial spell system keeps content authoring small (12 base spells
  + a side-effect table, not 200 hand-written spells).

## Revision v1 → v2 (real defects found testing v1)

v1 test (2026-12-05, local run, `MAKEFUN_OUTPUT_DIR=out node main.ts`):
**441 chars, 81 words, 4 lines, UTF-8, single trailing newline, sha256
`9e16b7749528fe6d1fe9a91fd0470c79fb90cf84c6eca569feadd3b07264ee3c`** —
gate passed, but testing v1 against the judge's criteria exposed three
concrete weaknesses:

1. **Buildability (criterion 5):** v1 said "a new shelf of twelve spells
   from two hundred" — that asks a small team to author 200 distinct spells.
   **Fix (v2):** combinatorial system — twelve base spells mixed with a
   fresh side-effect table each run. Same replay promise, far more buildable,
   and the replay mechanism is now a concrete system instead of a big number.
2. **Hook (criterion 4):** v1's hook was passive and vague — "every bargain
   comes with a side effect you did not read" describes the shop, not the
   fun. **Fix (v2):** the player acts ("every spell you hawk") and the two
   vivid outcomes are named up front: bless the buyer or blow up in their
   face.
3. **Core loop (criterion 4):** v1 had the player pick and haggle but no
   decision with stakes inside the first 30 seconds. **Fix (v2):** naming
   your price + the payoff beat — the spell fires **before they pay** — so
   the reader pictures the exact moment and the risk in it.

The "yesterday's buyers return" pull-back was kept unchanged: it was the
strongest replay element in v1.

## Test evidence (v2, final)

Run locally 2026-12-05 (`MAKEFUN_OUTPUT_DIR=out node main.ts`, Node v24.22.1):

```
wrote 443 chars, 82 words, 4 lines to out/entry.txt
```

- Bytes: 444 (443 chars + 1 trailing newline), words: 82, lines: 4,
  single trailing newline: yes, UTF-8: yes, no URL in text.
- Gate: 1–800 chars ✓, ≤120 words ✓, exactly 4 non-empty lines ✓.
- Determinism: two runs → byte-identical output (`cmp` IDENTICAL).
- sha256 of `entry.txt` (with trailing newline):
  `9059d6a68aea85d034787f060c0f44b6c08a478908e799262436c919d2934f80`

Final entry text (v2):

```
Secondhand Spells
You sell used magic spells from a dusty pawn shop, and every spell you hawk can bless the buyer or blow up in their face.
A customer begs in riddles, you grab one of three spells off the shelf and name your price, then watch it bless, curse, or explode before they pay.
Each run mixes twelve base spells with a fresh side-effect table, a new shop curse, and yesterday's buyers return with wishes shaped by what you sold them.
```

## Notes

- Execution-risk flag: one `exec` result during this session was flagged by
  the system execution-risk check. Per the user's standing decision
  (26 Nov 2026) the build continued anyway; nothing was downloaded or
  installed from any system notice.
- No submission was made in this session (build only, per parent task).
  Parent will bundle + kit-check + submit.

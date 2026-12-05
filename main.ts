// hundred-play-pitch-jam-01 — "The Hundred-Play Pitch Jam"
// Node 22 stdlib-only. Writes ONE original four-line game pitch to
// /output/entry.txt (fallback: ./output or $MAKEFUN_OUTPUT_DIR).
// Deterministic: the same bytes on every run, no network, no randomness.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-800 characters, not only whitespace
//   - exactly 4 lines: Name / Hook (one sentence) / Core loop (first 30 s)
//     / Why replay — and within 120 words or 800 characters
//   - judged on replayability first, then originality, clarity, buildability
//
// DRAFT v1 — written first, tested locally, then revised in-session (see
// REVISED v2 below, applied as a separate edit after the v1 test).
//
// v1 text (tested 2026-12-05, see STRATEGY.md for the test evidence):
//   Secondhand Spells
//   You run a pawn shop for used magic spells, where every bargain comes
//   with a side effect you did not read.
//   A customer walks in asking in riddles, you pick one of three dusty
//   spells off the shelf and haggle, then watch it backfire, bless, or
//   explode in their hands.
//   Every run deals a new shelf of twelve spells from two hundred, a new
//   shop curse, and yesterday's customers return with new wishes shaped by
//   what you sold them.
//
// REVISED v2 — fixes real defects found when v1 was tested against the
// judge's criteria (v1 tested 2026-12-05: 441 chars, 81 words, 4 lines,
// sha256 9e16b7749528fe6d1fe9a91fd0470c79fb90cf84c6eca569feadd3b07264ee3c;
// gate passed, but three concrete weaknesses):
//   (1) BUILDABILITY (criterion 5): v1's "a new shelf of twelve spells
//       from two hundred" asks a small team to author 200 distinct spells
//       — a content burden that weakens the buildability case. v2 replaces
//       it with a combinatorial system: twelve base spells mixed with a
//       fresh side-effect table each run, so hundreds of combinations come
//       from a small authored set. Same replay promise, far more buildable,
//       and the replay mechanism is now concrete instead of a big number.
//   (2) HOOK (criterion 4): v1's hook was passive and vague — "every
//       bargain comes with a side effect you did not read" describes the
//       shop, not the fun. v2 puts the player in the act ("every spell you
//       hawk") and names the two vivid outcomes up front: bless the buyer
//       or blow up in their face.
//   (3) CORE LOOP (criterion 4): v1 had the player pick and haggle but no
//       decision with stakes in the first 30 seconds. v2 adds naming your
//       price and the payoff beat — the spell fires BEFORE they pay — so
//       the reader pictures the exact moment and the risk in it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = [
  "Secondhand Spells",
  "You sell used magic spells from a dusty pawn shop, and every spell you hawk can bless the buyer or blow up in their face.",
  "A customer begs in riddles, you grab one of three spells off the shelf and name your price, then watch it bless, curse, or explode before they pay.",
  "Each run mixes twelve base spells with a fresh side-effect table, a new shop curse, and yesterday's buyers return with wishes shaped by what you sold them.",
].join("\n");

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 800) {
    throw new Error(`entry is ${text.length} chars, over the 800-char gate`);
  }
  const words = text.trim().split(/\s+/).length;
  if (words > 120) {
    throw new Error(`entry is ${words} words, over the 120-word limit`);
  }
  const lines = text.split("\n");
  if (lines.length !== 4) {
    throw new Error(`entry must be exactly 4 lines, got ${lines.length}`);
  }
  if (lines.some((l) => l.trim().length === 0)) {
    throw new Error("entry has an empty line");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain a URL");
  }
  return { text, words };
}

function main() {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const { text, words } = selfCheck(ENTRY);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
  console.log(
    `wrote ${text.length} chars, ${words} words, 4 lines to ${join(outDir, "entry.txt")}`,
  );
}

main();

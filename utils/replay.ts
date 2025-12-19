// ============================================================================
// utils/replay.ts — Canonical Replay Summary Printer
// ============================================================================

import { SavedReplay } from "./replayIO";

export function printReplaySummary(replay: SavedReplay) {
  console.log("=================================");
  console.log("        REPLAY SUMMARY");
  console.log("=================================");

  console.log(` Version : ${replay.v}`);
  console.log(` Seed    : ${replay.metadata.seed}`);
  console.log(` Winner  : ${replay.metadata.winner}`);
  console.log(` Turns   : ${replay.metadata.turns}`);
  console.log(` Events  : ${replay.events.length}`);

  console.log("=================================\n");
}

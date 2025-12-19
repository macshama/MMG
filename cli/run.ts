// ============================================================================
// cli/run.ts — Canonical CLI Runner (Phase 8)
// ============================================================================

import { GameState } from "../state/GameState";
import { GameEngine } from "../GameEngine";
import { loadReplay, saveReplay } from "../utils/replayIO";
import { analyzeReplay, computeWinReason } from "../utils/analytics";
import { PlayerState } from "../state/PlayerState";
import { loadMutantFile } from "./loader"; // Provided below

function buildPlayer(id: "A" | "B", raw: any): PlayerState {
  return PlayerState.fromRaw(id, raw);
}

async function main() {
  const rawA = loadMutantFile(process.argv[2]);
  const rawB = loadMutantFile(process.argv[3]);

  const A = buildPlayer("A", rawA);
  const B = buildPlayer("B", rawB);

  const game = new GameState({
    rngSeed: 12345,
    A,
    B
  });

  GameEngine.run(game);

  const path = saveReplay(game, "./battle_replay.json");
  console.log(`Replay saved to ${path}`);

  const saved = loadReplay(path);
  const analytics = analyzeReplay(saved);

  console.log(computeWinReason(analytics));
}

main().catch(err => console.error(err));

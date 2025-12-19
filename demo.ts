// ============================================================================
// demo.ts — Canonical Demo Battle (Phase 9)
// ============================================================================

import { GameState } from "./state/GameState";
import { PlayerState } from "./state/PlayerState";
import { GameEngine } from "./GameEngine";
import { saveReplay } from "./utils/replayIO";
import { analyzeReplay, computeWinReason } from "./utils/analytics";

// ---------------------------------------------------------------------------
// MUTANT RAW PROTOTYPES (Phase 9)
// ---------------------------------------------------------------------------

const mutantA = {
  id: "A",
  name: "BlazeRider",
  hp: 30,
  maxHp: 30,
  maxEnergy: 10,
  shield: 0,
  derived: { atk: 7, def: 4, spd: 6 },
  skills: [{ id: "toxicBurst", currentCooldown: 0 }]
};

const mutantB = {
  id: "B",
  name: "TerraFang",
  hp: 30,
  maxHp: 30,
  maxEnergy: 10,
  shield: 0,
  derived: { atk: 6, def: 5, spd: 5 },
  skills: [{ id: "toxicBurst", currentCooldown: 0 }]
};

// ---------------------------------------------------------------------------
// MAIN EXECUTION
// ---------------------------------------------------------------------------

async function main() {
  const A = PlayerState.fromRaw("A", mutantA);
  const B = PlayerState.fromRaw("B", mutantB);

  const game = new GameState({
    rngSeed: 12345,
    A,
    B
  });

  GameEngine.run(game);

  const replayPath = saveReplay(game, "./battle_replay.json");

  console.log("\n=======================");
  console.log(" FINAL RESULT");
  console.log("=======================\n");
  console.log("Winner:", game.winner);
  console.log("Replay saved to:", replayPath);

  const analytics = analyzeReplay({
    metadata: {
      seed: game.rng.seed,
      winner: game.winner,
      turns: game.turn
    },
    events: game.replay
  });

  console.log("\n=== WIN REASON ANALYSIS ===");
  console.log(computeWinReason(analytics));
}

main().catch(console.error);

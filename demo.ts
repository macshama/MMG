// ============================================================================
// demo.ts — Canonical Demo Battle (Phase 9)
// ============================================================================
//
// Demonstrates:
//   ✔ PlayerState construction from raw objects
//   ✔ SkillState → SkillRegistry resolution
//   ✔ Deterministic seeded battle
//   ✔ Replay v4 logging
//   ✔ Replay save + analytics
//
// ============================================================================

import { GameState } from "./state/GameState";
import { PlayerState } from "./state/PlayerState";
import { GameEngine } from "./GameEngine";
import { saveReplay } from "./utils/replayIO";
import { analyzeReplay, computeWinReason } from "./utils/analytics";

// ---------------------------------------------------------------------------
// MUTANT RAW PROTOTYPES
// IMPORTANT:
//  - skills[] MUST be SkillState objects
//  - Skill definitions come ONLY from SkillRegistry
// ---------------------------------------------------------------------------

function makeMutantA() {
  return {
    id: "A",
    name: "BlazeRider",
    hp: 30,
    maxHp: 30,
    maxEnergy: 10,
    shield: 0,
    derived: { atk: 7, def: 4, spd: 6 },

    skills: [
      {
        id: "toxicBurst",
        currentCooldown: 0
      }
    ]
  };
}

function makeMutantB() {
  return {
    id: "B",
    name: "TerraFang",
    hp: 30,
    maxHp: 30,
    maxEnergy: 10,
    shield: 0,
    derived: { atk: 6, def: 5, spd: 5 },

    skills: [
      {
        id: "toxicBurst",
        currentCooldown: 0
      }
    ]
  };
}

// ---------------------------------------------------------------------------
// MAIN EXECUTION
// ---------------------------------------------------------------------------

async function main() {
  // Build PlayerState instances from raw data
  const A = PlayerState.fromRaw("A", makeMutantA());
  const B = PlayerState.fromRaw("B", makeMutantB());

  // Construct canonical GameState
  const game = new GameState({
    rngSeed: 12345,
    A,
    B
  });

  // Run deterministic battle
  GameEngine.run(game);

  // Save replay
  const replayPath = saveReplay(game, "./battle_replay.json");

  console.log("\n=======================");
  console.log(" FINAL RESULT");
  console.log("=======================\n");
  console.log("Winner:", game.winner);
  console.log("Replay saved to:", replayPath);

  // -------------------------------------------------------------------------
  // ANALYTICS
  // -------------------------------------------------------------------------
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

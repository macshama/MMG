"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
const GameState_1 = require("./state/GameState");
const PlayerState_1 = require("./state/PlayerState");
const GameEngine_1 = require("./GameEngine");
const replayIO_1 = require("./utils/replayIO");
const analytics_1 = require("./utils/analytics");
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
    const A = PlayerState_1.PlayerState.fromRaw("A", makeMutantA());
    const B = PlayerState_1.PlayerState.fromRaw("B", makeMutantB());
    // Construct canonical GameState
    const game = new GameState_1.GameState({
        rngSeed: 12345,
        A,
        B
    });
    // Run deterministic battle
    GameEngine_1.GameEngine.run(game);
    // Save replay
    const replayPath = (0, replayIO_1.saveReplay)(game, "./battle_replay.json");
    console.log("\n=======================");
    console.log(" FINAL RESULT");
    console.log("=======================\n");
    console.log("Winner:", game.winner);
    console.log("Replay saved to:", replayPath);
    // -------------------------------------------------------------------------
    // ANALYTICS
    // -------------------------------------------------------------------------
    const analytics = (0, analytics_1.analyzeReplay)({
        metadata: {
            seed: game.rng.seed,
            winner: game.winner,
            turns: game.turn
        },
        events: game.replay
    });
    console.log("\n=== WIN REASON ANALYSIS ===");
    console.log((0, analytics_1.computeWinReason)(analytics));
}
main().catch(console.error);

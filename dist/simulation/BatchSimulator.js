"use strict";
// =========================================================
// BatchSimulator.ts (Phase 3.5 — Full Rewrite, Option 2)
// =========================================================
//
// Responsibilities:
//  - Run N deterministic simulated battles
//  - Aggregate analytics across runs
//  - Report:
//        * win rates
//        * average turns
//        * per-skill usage metrics
//
// IMPORTANT:
//  - Underlying battle mechanics unchanged
//  - Deterministic seed progression preserved
//
// =========================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.BatchSimulator = void 0;
const GameEngine_1 = require("../GameEngine");
const GameState_1 = require("../state/GameState");
class BatchSimulator {
    constructor(mutantA, mutantB) {
        this.mutantA = mutantA;
        this.mutantB = mutantB;
    }
    /**
     * Run many deterministic simulations.
     * Each run uses seed + runIndex to keep all battles reproducible.
     */
    runBatch(runs, seed) {
        let winsA = 0;
        let winsB = 0;
        let totalTurns = 0;
        // Master skill usage accumulator
        const accumulatedSkillUsage = {};
        for (let i = 0; i < runs; i++) {
            const runSeed = seed + i;
            // Clone mutants for this simulation
            const A = this.mutantA.clone();
            const B = this.mutantB.clone();
            const game = new GameState_1.GameState({ A, B, seed: runSeed });
            const engine = new GameEngine_1.GameEngine();
            engine.run(game);
            // Count winner
            if (game.winner === "A")
                winsA++;
            else
                winsB++;
            totalTurns += game.turn;
            // ======================================================
            // PHASE 3.5 — Aggregate skill usage analytics
            // ======================================================
            for (const [skillId, usage] of Object.entries(game.skillUsage)) {
                if (!accumulatedSkillUsage[skillId]) {
                    accumulatedSkillUsage[skillId] = {
                        id: usage.id,
                        name: usage.name,
                        timesUsed: 0,
                        damageDealt: 0,
                        dotDamage: 0,
                        healingDone: 0,
                        applied: 0
                    };
                }
                accumulatedSkillUsage[skillId].timesUsed += usage.timesUsed;
                accumulatedSkillUsage[skillId].damageDealt += usage.damageDealt;
                accumulatedSkillUsage[skillId].dotDamage += usage.dotDamage;
                accumulatedSkillUsage[skillId].healingDone += usage.healingDone;
                accumulatedSkillUsage[skillId].applied += usage.applied;
            }
        }
        // Average turns
        const avgTurns = totalTurns / runs;
        return {
            totalRuns: runs,
            winsA,
            winsB,
            avgTurns,
            skillSummary: accumulatedSkillUsage
        };
    }
}
exports.BatchSimulator = BatchSimulator;

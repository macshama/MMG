"use strict";
// ============================================================================
// GameEngine.ts — Battle Loop Controller (Patched, Phase 9 Stable)
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameEngine = void 0;
const TurnEngine_1 = require("./turns/TurnEngine");
class GameEngine {
    static run(state) {
        const MAX_TURNS = 100;
        // Battle start
        state.logEvent("SYSTEM", "battle_start", {
            seed: state.rng.seed
        });
        while (!state.isOver() && state.turn < MAX_TURNS) {
            state.turn++;
            state.logEvent("SYSTEM", "turn_start", {
                turn: state.turn
            });
            TurnEngine_1.TurnEngine.takeTurn(state);
            if (state.isOver())
                break;
            state.logEvent("SYSTEM", "turn_end", {
                turn: state.turn
            });
        }
        // Timeout safeguard
        if (!state.isOver()) {
            state.ended = true;
            const hpA = state.players.A.mutant.hp;
            const hpB = state.players.B.mutant.hp;
            state.winner = hpA === hpB ? "A" : hpA > hpB ? "A" : "B";
            state.logEvent("SYSTEM", "system_log", {
                message: "Battle ended by turn limit",
                turn: state.turn,
                hpA,
                hpB
            });
        }
        // Battle end
        state.logEvent("SYSTEM", "battle_end", {
            winner: state.winner,
            turn: state.turn
        });
        return state;
    }
}
exports.GameEngine = GameEngine;

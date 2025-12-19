"use strict";
// ============================================================================
// state/GameState.ts — Canonical Game State
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.GameState = void 0;
const RNG_1 = require("../utils/RNG");
const replayIO_1 = require("../utils/replayIO");
class GameState {
    constructor(init) {
        this.turn = 0;
        this.ended = false;
        this.winner = null;
        this.replay = [];
        this.rng = new RNG_1.RNG(init.rngSeed);
        this.players = { A: init.A, B: init.B };
    }
    // Unified logging entry
    logEvent(actor, type, payload = {}) {
        (0, replayIO_1.recordReplay)(this, actor, type, payload);
    }
    // Snapshot for analytics/diff (simple version)
    snapshot() {
        return {
            turn: this.turn,
            A: this.players.A.mutant.toJSON(),
            B: this.players.B.mutant.toJSON()
        };
    }
    isOver() {
        return this.ended;
    }
}
exports.GameState = GameState;

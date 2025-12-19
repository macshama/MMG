"use strict";
// ============================================================================
// cli/run.ts — Canonical CLI Runner (Phase 8)
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
const GameState_1 = require("../state/GameState");
const GameEngine_1 = require("../GameEngine");
const replayIO_1 = require("../utils/replayIO");
const analytics_1 = require("../utils/analytics");
const PlayerState_1 = require("../state/PlayerState");
const loader_1 = require("./loader"); // Provided below
function buildPlayer(id, raw) {
    return PlayerState_1.PlayerState.fromRaw(id, raw);
}
async function main() {
    const rawA = (0, loader_1.loadMutantFile)(process.argv[2]);
    const rawB = (0, loader_1.loadMutantFile)(process.argv[3]);
    const A = buildPlayer("A", rawA);
    const B = buildPlayer("B", rawB);
    const game = new GameState_1.GameState({
        rngSeed: 12345,
        A,
        B
    });
    GameEngine_1.GameEngine.run(game);
    const path = (0, replayIO_1.saveReplay)(game, "./battle_replay.json");
    console.log(`Replay saved to ${path}`);
    const saved = (0, replayIO_1.loadReplay)(path);
    const analytics = (0, analytics_1.analyzeReplay)(saved);
    console.log((0, analytics_1.computeWinReason)(analytics));
}
main().catch(err => console.error(err));

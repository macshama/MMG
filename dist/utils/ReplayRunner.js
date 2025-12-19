"use strict";
// =========================================================
// ReplayRunner.ts (Phase 3.5 Compatibility Rewrite)
// =========================================================
//
// NOTE:
// Replay playback will be fully implemented in Phase 4.
// For now, this runner simply provides a stable structure
// for loading and inspecting replay events without relying
// on GameState internals.
//
// =========================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReplayRunner = void 0;
class ReplayRunner {
    constructor(events) {
        this.events = events;
    }
    /**
     * Print all replay events in order.
     * Purely for debugging Phase 3.5+.
     */
    print() {
        console.log("\n===== Replay Events =====\n");
        for (const ev of this.events) {
            console.log(`[Turn ${ev.turn}] ${ev.actor}: ${ev.actionType}` +
                (ev.payload ? `  payload=${JSON.stringify(ev.payload)}` : ""));
        }
        console.log("\n=========================\n");
    }
    /**
     * Placeholder for full replay playback logic.
     * Phase 4 will implement:
     *   - deterministic state reconstruction
     *   - turn-by-turn animation data
     *   - state snapshots
     */
    play() {
        console.log("Replay playback is not implemented yet (Phase 4).");
    }
}
exports.ReplayRunner = ReplayRunner;

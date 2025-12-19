"use strict";
// ============================================================================
// utils/replayIO.ts — Canonical Replay Save/Load + recordReplay
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.recordReplay = recordReplay;
exports.saveReplay = saveReplay;
exports.loadReplay = loadReplay;
const fs_1 = require("fs");
const uuid_1 = require("uuid");
const ReplayEvent_1 = require("../types/ReplayEvent");
function recordReplay(state, actor, type, payload = {}) {
    state.replay.push({
        v: ReplayEvent_1.REPLAY_SCHEMA_VERSION,
        id: (0, uuid_1.v4)(),
        turn: state.turn,
        actor,
        type,
        payload
    });
}
function saveReplay(state, path) {
    const data = {
        v: ReplayEvent_1.REPLAY_SCHEMA_VERSION,
        metadata: {
            seed: state.rng.seed,
            winner: state.winner,
            turns: state.turn
        },
        events: state.replay
    };
    (0, fs_1.writeFileSync)(path, JSON.stringify(data, null, 2), "utf8");
    return path;
}
function loadReplay(path) {
    return JSON.parse((0, fs_1.readFileSync)(path, "utf8"));
}

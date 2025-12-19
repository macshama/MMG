"use strict";
// ============================================================================
// utils/analytics.ts — Replay Analytics (Phase 8)
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.analyzeReplay = analyzeReplay;
exports.computeWinReason = computeWinReason;
function analyzeReplay(replay) {
    const result = {
        seed: replay.metadata.seed,
        winner: replay.metadata.winner,
        totalDamageBy: { A: 0, B: 0 },
        critsBy: { A: 0, B: 0 },
        skillUsage: {},
        timeline: []
    };
    replay.events.forEach((ev, idx) => {
        const { actor, type, turn, payload } = ev;
        // Damage aggregation
        if (type === "damage") {
            result.totalDamageBy[actor] += payload.amount ?? 0;
        }
        // Crit aggregation
        if (type === "crit") {
            result.critsBy[actor] += 1;
        }
        // Skill usage
        if (type === "skill") {
            const skillId = payload.skillId;
            result.skillUsage[skillId] = (result.skillUsage[skillId] ?? 0) + 1;
        }
        // Build timeline entry
        result.timeline.push({
            turn,
            actor,
            type,
            desc: `${actor} → ${type}`,
            eventIndex: idx
        });
    });
    return result;
}
/** Simple version of win-reason */
function computeWinReason(analytics) {
    if (!analytics.winner)
        return "Draw / No Winner";
    return `Winner: ${analytics.winner}, TotalDamage: A=${analytics.totalDamageBy.A}, B=${analytics.totalDamageBy.B}`;
}

"use strict";
// ============================================================================
// winReason.ts — Canonical v4 Win Reason
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.computeWinReason = computeWinReason;
function computeWinReason(analytics) {
    const { winner, totalDamageBy } = analytics;
    if (!winner)
        return "Draw — neither mutant reached 0 HP";
    const dmgA = totalDamageBy.A;
    const dmgB = totalDamageBy.B;
    return `Winner ${winner} — Damage totals: A=${dmgA} B=${dmgB}`;
}

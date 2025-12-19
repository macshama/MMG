"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.computeTurnOrder = computeTurnOrder;
/**
 * Returns ["A", "B"] or ["B", "A"] based on SPD.
 * If SPD tied, A goes first.
 */
function computeTurnOrder(A, B) {
    if (A.derived.spd > B.derived.spd)
        return ["A", "B"];
    if (B.derived.spd > A.derived.spd)
        return ["B", "A"];
    return ["A", "B"]; // tie-breaker
}

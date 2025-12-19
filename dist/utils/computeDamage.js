"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.computeDamage = computeDamage;
// Simple base damage formula
// Raw damage = attacker's ATK - defender's DEF (minimum 1)
function computeDamage(attacker, defender) {
    const raw = attacker.derived.atk - defender.derived.def;
    return Math.max(1, raw);
}

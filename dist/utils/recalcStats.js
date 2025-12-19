"use strict";
// =========================================================
// recalcStats.ts (Phase 3.5 Compatibility Rewrite)
// =========================================================
//
// Recalculates a Mutant's derived stats from its base stats.
// Called whenever an effect modifies base or derived stats.
//
// Current version is intentionally simple:
//  - derived = base (no multipliers or mod stacking)
//  - Effects directly modify derived stats in EffectResolver
//
// Future Phase 4 expansion may add:
//  - percentage modifiers
//  - clamping rules
//  - stacking modes
//
// =========================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.recalcStats = recalcStats;
function recalcStats(mutant) {
    // Base stats renamed in Phase 3.5:
    // old: baseStats
    // new: base
    const base = mutant.base;
    // Copy base stats into derived stats.
    // Derived stats may later be changed by effects (buff/debuff).
    mutant.derived.atk = base.atk;
    mutant.derived.def = base.def;
    mutant.derived.spd = base.spd;
    // NOTE: accuracy, evasion, critChance remain unchanged here.
    // They are not part of base/derived stat block.
}

"use strict";
// ============================================================================
// effects/EffectResolver.ts — Canonical Effect Application
// PHASE 9 LOCK — Deterministic Combat Core
// PHASE 10 — Controlled Damage Variance (Feature-Flagged)
// Do not modify without bumping engine phase
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.EffectResolver = void 0;
const engineFlags_1 = require("../config/engineFlags");
// ±20% bounded variance
const DAMAGE_VARIANCE_PCT = 0.2;
class EffectResolver {
    static applyEffect(state, source, target, effect, skillId) {
        // SYSTEM should never be a combat target
        if (source === "SYSTEM" || target === "SYSTEM")
            return;
        const targetMutant = state.players[target].mutant;
        switch (effect.kind) {
            case "damage": {
                const base = Math.max(0, effect.amount);
                let finalAmount = base;
                // -------------------------------------------------------------------
                // PHASE 10 — Controlled Damage Variance
                // -------------------------------------------------------------------
                if (engineFlags_1.ENGINE_FLAGS.DAMAGE_VARIANCE && base > 0) {
                    const delta = Math.floor(base * DAMAGE_VARIANCE_PCT);
                    const min = Math.max(0, base - delta);
                    const max = base + delta;
                    const span = max - min + 1;
                    // Deterministic bounded variance (no RNG assumptions)
                    const roll = Math.abs(state.rng.next()) % span;
                    finalAmount = min + roll;
                }
                targetMutant.hp = Math.max(0, targetMutant.hp - finalAmount);
                state.logEvent(source, "damage", {
                    skillId,
                    effect: effect.name,
                    amount: finalAmount,
                    baseAmount: base,
                    target
                });
                break;
            }
            case "heal": {
                const amount = Math.max(0, effect.amount);
                const healed = Math.min(amount, targetMutant.maxHp - targetMutant.hp);
                targetMutant.hp += healed;
                state.logEvent(source, "heal", {
                    skillId,
                    effect: effect.name,
                    amount: healed,
                    target
                });
                break;
            }
            default:
                // Phase 10 intentionally ignores buffs/dots/etc.
                break;
        }
    }
}
exports.EffectResolver = EffectResolver;

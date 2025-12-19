"use strict";
// ============================================================================
// effects/EffectResolver.ts — Canonical Effect Application (Phase 9 LOCKED)
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.EffectResolver = void 0;
class EffectResolver {
    static applyEffect(state, source, target, effect, skillId) {
        // SYSTEM should never be a combat target
        if (target === "SYSTEM" || source === "SYSTEM")
            return;
        const targetMutant = state.players[target].mutant;
        switch (effect.kind) {
            case "damage": {
                const amount = Math.max(0, effect.amount);
                targetMutant.hp = Math.max(0, targetMutant.hp - amount);
                state.logEvent(source, "damage", {
                    skillId,
                    effect: effect.name,
                    amount,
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
                // Phase 9 intentionally ignores buffs/dots/etc.
                break;
        }
    }
}
exports.EffectResolver = EffectResolver;

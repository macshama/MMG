"use strict";
// ============================================================================
// effects/SkillEffectProcessor.ts — Skill Execution (Phase 9 LOCKED)
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkillEffectProcessor = void 0;
const EffectResolver_1 = require("./EffectResolver");
const SkillRegistry_1 = require("../skills/SkillRegistry");
class SkillEffectProcessor {
    static useSkill(state, user) {
        const mutant = user.mutant;
        // Phase 9: pick first available skill
        const skillState = mutant.skills.find((s) => s.currentCooldown === 0);
        if (!skillState)
            return;
        const def = (0, SkillRegistry_1.getSkillDefinition)(skillState.id);
        if (!def)
            return;
        // Energy check
        if (def.cost > mutant.energy)
            return;
        // Spend energy
        mutant.energy -= def.cost;
        // Apply cooldown
        skillState.currentCooldown = def.cooldown;
        // Resolve actors
        const source = user.id;
        const target = user.id === "A" ? "B" : "A";
        // HARD GUARD — Phase 9 invariant
        if (source !== "A" && source !== "B") {
            throw new Error(`Invalid skill source actor: ${source}`);
        }
        if (target !== "A" && target !== "B") {
            throw new Error(`Invalid skill target actor: ${target}`);
        }
        // Log skill usage (canonical replay type)
        state.logEvent(source, "skill", {
            skillId: def.id,
            target,
            cost: def.cost
        });
        // Apply effects
        for (const eff of def.effects) {
            EffectResolver_1.EffectResolver.applyEffect(state, source, target, eff, def.id);
        }
    }
    // -------------------------------------------------------------------------
    // Cooldown ticking
    // -------------------------------------------------------------------------
    static tickCooldowns(player) {
        for (const s of player.mutant.skills) {
            if (s.currentCooldown > 0) {
                s.currentCooldown--;
            }
        }
    }
}
exports.SkillEffectProcessor = SkillEffectProcessor;

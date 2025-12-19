"use strict";
// ============================================================================
// skills/SkillRegistry.ts — Canonical Skill Resolver
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSkillDefinition = getSkillDefinition;
// TEMP: inline definition for now
const toxicBurst = {
    id: "toxicBurst",
    name: "Toxic Burst",
    cost: 1,
    cooldown: 1,
    baseAccuracy: 100,
    effects: [
        {
            kind: "damage",
            name: "Heavy Hit",
            amount: 15,
            target: "enemy"
        }
    ]
};
const SKILLS = {
    toxicBurst
};
function getSkillDefinition(id) {
    return SKILLS[id];
}

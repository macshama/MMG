// ============================================================================
// skills/SkillRegistry.ts — Canonical Skill Resolver
// ============================================================================

import { SkillDefinition } from "../types/SkillDefinition";

// TEMP: inline definition for now
const toxicBurst: SkillDefinition = {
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


const SKILLS: Record<string, SkillDefinition> = {
  toxicBurst
};

export function getSkillDefinition(id: string): SkillDefinition | undefined {
  return SKILLS[id];
}

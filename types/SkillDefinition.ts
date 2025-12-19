// ============================================================================
// types/SkillDefinition.ts — Phase 9 Combat Personality
// ============================================================================

import { EffectDefinition } from "./EffectDefinition";

export interface SkillDefinition {
  id: string;
  name: string;

  // Resource & pacing
  cost: number;
  cooldown: number;

  // Combat personality
  baseAccuracy?: number; // default = 100

  // Effects
  effects: EffectDefinition[];
}

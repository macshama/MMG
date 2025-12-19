// ============================================================================
// types/SkillState.ts — Runtime Skill Instance (Phase 6)
// ============================================================================

// Tracks cooldowns, charges, or per-battle state.

export interface SkillState {
  skillId: string;        // Reference to SkillDefinition.id
  currentCooldown: number;
  charges?: number;       // Optional mechanic for future expansions
}

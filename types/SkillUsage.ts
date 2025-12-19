// =========================================================
// SkillUsage.ts (Phase 3.5 — NEW FILE)
// =========================================================
//
// This file defines analytics structures used to track
// how skills perform during battle and across large-scale
// simulations.
//
// These structures do NOT affect gameplay mechanics.
// They are used by GameState, TurnEngine, SkillEffectProcessor,
// and BatchSimulator.
//
// =========================================================

/**
 * Represents analytics for a single skill.
 */
export interface SkillUsageRecord {
  /** Skill ID (same as SkillState.id) */
  id: string;

  /** Display name for reporting */
  name: string;

  /** Number of times this skill was used */
  timesUsed: number;

  /** Total DIRECT damage dealt by this skill */
  damageDealt: number;

  /** Total DOT/Tick damage attributed to this skill */
  dotDamage: number;

  /** Total healing done by this skill */
  healingDone: number;

  /** Number of buff/debuff/DOT effects applied */
  applied: number;
}

/**
 * The entire analytics map keyed by skillId.
 *
 * Example:
 * {
 *   "toxicBurst": {
 *      id: "toxicBurst",
 *      name: "Toxic Burst",
 *      timesUsed: 42,
 *      damageDealt: 287,
 *      dotDamage: 501,
 *      healingDone: 0,
 *      applied: 21
 *   }
 * }
 */
export interface SkillUsageMap {
  [skillId: string]: SkillUsageRecord;
}


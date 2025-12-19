// ============================================================================
// types/ReplayEvent.ts — Canonical Replay Schema (v4)
// ============================================================================

export const REPLAY_SCHEMA_VERSION = 4;

// Actor identifiers
export type ReplayActor = "A" | "B" | "SYSTEM";

// Allowed event types — DO NOT MODIFY without full-system review
export type ReplayEventType =
  | "attack"
  | "miss"
  | "crit"
  | "damage"
  | "heal"
  | "skill"
  | "skill_effect"
  | "dot_tick"
  | "buff_apply"
  | "debuff_apply"
  | "effect_expire"
  | "shield_change"
  | "energy_change"
  | "cooldown_change"
  | "turn_start"
  | "turn_end"
  | "battle_start"
  | "battle_end"
  | "multi_target"
  | "chain_trigger"
  | "system_log";

// A single replay event in the canonical schema
export interface ReplayEvent {
  v: number; // schema version
  id: string;
  turn: number;
  actor: ReplayActor;
  type: ReplayEventType;
  payload: Record<string, any>;
}

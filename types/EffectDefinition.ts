// ============================================================================
// types/EffectDefinition.ts — Phase 9 Effect Model
// ============================================================================

export type EffectKind =
  | "damage"
  | "heal"
  | "dot"
  | "buff"
  | "debuff"
  | "shield";

export interface EffectDefinition {
  kind: EffectKind;

  name: string;

  // Core numeric payload
  amount: number;

  // Optional mechanics
  penetration?: number; // 0–1
  duration?: number;    // DOT / buff / debuff duration

  // Targeting
  target: "self" | "enemy";
}

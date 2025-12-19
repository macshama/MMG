// ============================================================================
// types/ActiveEffect.ts — Runtime Effect State
// ============================================================================

export interface ActiveEffect {
  id: string;
  kind: "dot" | "buff" | "debuff" | "shield";

  value: number;
  remaining: number;

  sourceSkillId: string;
}

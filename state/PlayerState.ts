// ============================================================================
// state/PlayerState.ts — Add fromRaw() factory
// ============================================================================

import { SkillState } from "../types/SkillState";
import { SkillDefinition } from "../types/SkillDefinition";
import { ActiveEffect } from "../types/ActiveEffect";

export class PlayerState {
  id: "A" | "B";
  mutant: any;
  skills: SkillState[] = [];
  activeEffects: ActiveEffect[] = [];

  constructor(id: "A" | "B", mutant: any) {
    this.id = id;
    this.mutant = mutant;

    this.skills = mutant.skills.map((s: SkillDefinition) => ({
      skillId: s.id,
      currentCooldown: 0
    }));
  }

  static fromRaw(id: "A" | "B", raw: any): PlayerState {
    return new PlayerState(id, raw);
  }
}

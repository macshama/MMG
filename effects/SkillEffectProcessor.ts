// PHASE 9 LOCK — Deterministic Combat Core
// Do not modify without bumping engine phase


// ============================================================================
// effects/SkillEffectProcessor.ts — Skill Execution (Phase 9 LOCKED)
// ============================================================================

import { GameState } from "../state/GameState";
import { PlayerState } from "../state/PlayerState";
import { SkillDefinition } from "../types/SkillDefinition";
import { EffectResolver } from "./EffectResolver";
import { getSkillDefinition } from "../skills/SkillRegistry";
import { ReplayActor } from "../types/ReplayEvent";

export class SkillEffectProcessor {
  static useSkill(state: GameState, user: PlayerState) {
    const mutant = user.mutant;

    // Phase 9: pick first available skill
    const skillState = mutant.skills.find(
      (s: { id: string; currentCooldown: number }) =>
        s.currentCooldown === 0
    );

    if (!skillState) return;

    const def: SkillDefinition | undefined =
      getSkillDefinition(skillState.id);

    if (!def) return;

    // Energy check
    if (def.cost > mutant.energy) return;

    // Spend energy
    mutant.energy -= def.cost;

    // Apply cooldown
    skillState.currentCooldown = def.cooldown;

    // Resolve actors
    const source: ReplayActor = user.id;
    const target: ReplayActor =
      user.id === "A" ? "B" : "A";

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
      EffectResolver.applyEffect(
        state,
        source,
        target,
        eff,
        def.id
      );
    }
  }

  // -------------------------------------------------------------------------
  // Cooldown ticking
  // -------------------------------------------------------------------------
  static tickCooldowns(player: PlayerState) {
    for (const s of player.mutant.skills) {
      if (s.currentCooldown > 0) {
        s.currentCooldown--;
      }
    }
  }
}

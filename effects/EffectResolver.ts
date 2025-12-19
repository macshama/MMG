// ============================================================================
// effects/EffectResolver.ts — Canonical Effect Application
// PHASE 9 LOCK — Deterministic Combat Core
// PHASE 10 — Controlled Damage Variance (Feature-Flagged)
// Do not modify without bumping engine phase
// ============================================================================

import { GameState } from "../state/GameState";
import { ReplayActor } from "../types/ReplayEvent";
import { EffectDefinition } from "../types/EffectDefinition";
import { ENGINE_FLAGS } from "../config/engineFlags";

// ±20% bounded variance
const DAMAGE_VARIANCE_PCT = 0.2;

export class EffectResolver {
  static applyEffect(
    state: GameState,
    source: ReplayActor,
    target: ReplayActor,
    effect: EffectDefinition,
    skillId: string
  ) {
    // SYSTEM should never be a combat target
    if (source === "SYSTEM" || target === "SYSTEM") return;

    const targetMutant = state.players[target].mutant;

    switch (effect.kind) {
      case "damage": {
        const base = Math.max(0, effect.amount);
        let finalAmount = base;

        // -------------------------------------------------------------------
        // PHASE 10 — Controlled Damage Variance
        // -------------------------------------------------------------------
        if (ENGINE_FLAGS.DAMAGE_VARIANCE && base > 0) {
  const delta = Math.floor(base * DAMAGE_VARIANCE_PCT);
  const min = Math.max(0, base - delta);
  const max = base + delta;
  const span = max - min + 1;

  // Deterministic bounded variance (no RNG assumptions)
  const roll = Math.abs(state.rng.next()) % span;
  finalAmount = min + roll;
}


        targetMutant.hp = Math.max(0, targetMutant.hp - finalAmount);

        state.logEvent(source, "damage", {
          skillId,
          effect: effect.name,
          amount: finalAmount,
          baseAmount: base,
          target
        });

        break;
      }

      case "heal": {
        const amount = Math.max(0, effect.amount);

        const healed = Math.min(
          amount,
          targetMutant.maxHp - targetMutant.hp
        );

        targetMutant.hp += healed;

        state.logEvent(source, "heal", {
          skillId,
          effect: effect.name,
          amount: healed,
          target
        });

        break;
      }

      default:
        // Phase 10 intentionally ignores buffs/dots/etc.
        break;
    }
  }
}

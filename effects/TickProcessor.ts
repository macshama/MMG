// ============================================================================
// TickProcessor.ts — DOT & Buff/Debuff Engine (Canonical Phase 7.2)
// ============================================================================

import { GameState } from "../state/GameState";
import { PlayerState } from "../state/PlayerState";

export class TickProcessor {
  static applyStartOfTurnTicks(state: GameState, player: PlayerState) {
    // reserved for future start-of-turn effects
  }

  static applyEndOfTurnTicks(state: GameState, player: PlayerState) {
    const kept = [];

    for (const eff of player.activeEffects) {
      // DOT
      if (eff.kind === "dot") {
        const dmg = eff.value;
        player.mutant.hp = Math.max(0, player.mutant.hp - dmg);

        state.logEvent("SYSTEM", "dot_tick", {
          effectId: eff.id,
          amount: dmg,
          target: player.id
        });
      }

      eff.remaining -= 1;

      if (eff.remaining > 0) {
        kept.push(eff);
      } else {
        state.logEvent("SYSTEM", "effect_expire", {
          effectId: eff.id,
          target: player.id
        });
      }
    }

    player.activeEffects = kept;
  }
}

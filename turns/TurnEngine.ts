// PHASE 9 LOCK — Deterministic Combat Core
// Do not modify without bumping engine phase


// ============================================================================
// TurnEngine.ts — Canonical Turn Sequence (with TickProcessor import fixed)
// ============================================================================

import { GameState } from "../state/GameState";
import { SkillEffectProcessor } from "../effects/SkillEffectProcessor";
import { TickProcessor } from "../effects/TickProcessor";

export class TurnEngine {
  static takeTurn(state: GameState) {
    const A = state.players.A;
    const B = state.players.B;

    // Apply START-OF-TURN effects
    TickProcessor.applyStartOfTurnTicks(state, A);
    TickProcessor.applyStartOfTurnTicks(state, B);

    const first = A.mutant.derived.spd > B.mutant.derived.spd
      ? A
      : B;

    const second = first === A ? B : A;

    SkillEffectProcessor.useSkill(state, first);
    if (second.mutant.hp <= 0) {
      state.ended = true;
      state.winner = first.id;
      return;
    }

    SkillEffectProcessor.useSkill(state, second);
    if (first.mutant.hp <= 0) {
      state.ended = true;
      state.winner = second.id;
      return;
    }

    // END-OF-TURN ticks
    TickProcessor.applyEndOfTurnTicks(state, A);
    TickProcessor.applyEndOfTurnTicks(state, B);

    // Cooldowns
    SkillEffectProcessor.tickCooldowns(A);
    SkillEffectProcessor.tickCooldowns(B);
  }
}

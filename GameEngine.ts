// ============================================================================
// GameEngine.ts — Battle Loop Controller (Patched, Phase 9 Stable)
// ============================================================================

import { GameState } from "./state/GameState";
import { TurnEngine } from "./turns/TurnEngine";

export class GameEngine {
  static run(state: GameState): GameState {
    const MAX_TURNS = 100;

    // Battle start
    state.logEvent("SYSTEM", "battle_start", {
      seed: state.rng.seed
    });

    while (!state.isOver() && state.turn < MAX_TURNS) {
      state.turn++;

      state.logEvent("SYSTEM", "turn_start", {
        turn: state.turn
      });

      TurnEngine.takeTurn(state);

      if (state.isOver()) break;

      state.logEvent("SYSTEM", "turn_end", {
        turn: state.turn
      });
    }

    // Timeout safeguard
    if (!state.isOver()) {
      state.ended = true;

      const hpA = state.players.A.mutant.hp;
      const hpB = state.players.B.mutant.hp;

      state.winner = hpA === hpB ? "A" : hpA > hpB ? "A" : "B";

      state.logEvent("SYSTEM", "system_log", {
        message: "Battle ended by turn limit",
        turn: state.turn,
        hpA,
        hpB
      });
    }

    // Battle end
    state.logEvent("SYSTEM", "battle_end", {
      winner: state.winner,
      turn: state.turn
    });

    return state;
  }
}

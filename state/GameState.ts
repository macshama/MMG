// ============================================================================
// state/GameState.ts — Canonical Game State
// ============================================================================

import { RNG } from "../utils/RNG";
import { ReplayEvent, ReplayActor, ReplayEventType } from "../types/ReplayEvent";
import { recordReplay } from "../utils/replayIO";
import { PlayerState } from "./PlayerState";

export interface GameStateInit {
  rngSeed: number;
  A: PlayerState;
  B: PlayerState;
}

export class GameState {
  turn = 0;
  ended = false;
  winner: "A" | "B" | null = null;

  rng: RNG;
  players: { A: PlayerState; B: PlayerState };
  replay: ReplayEvent[] = [];

  constructor(init: GameStateInit) {
    this.rng = new RNG(init.rngSeed);
    this.players = { A: init.A, B: init.B };
  }

  // Unified logging entry
  logEvent(actor: ReplayActor, type: ReplayEventType, payload: Record<string, any> = {}) {
    recordReplay(this, actor, type, payload);
  }

  // Snapshot for analytics/diff (simple version)
  snapshot() {
    return {
      turn: this.turn,
      A: this.players.A.mutant.toJSON(),
      B: this.players.B.mutant.toJSON()
    };
  }

  isOver(): boolean {
    return this.ended;
  }
}

// ============================================================================
// utils/replayIO.ts — Canonical Replay Save/Load + recordReplay
// ============================================================================

import { writeFileSync, readFileSync } from "fs";
import { v4 as uuidv4 } from "uuid";
import {
  ReplayEvent,
  ReplayActor,
  ReplayEventType,
  REPLAY_SCHEMA_VERSION
} from "../types/ReplayEvent";
import { GameState } from "../state/GameState";

export interface SavedReplay {
  v: number;
  metadata: {
    seed: number;
    winner: string | null;
    turns: number;
  };
  events: ReplayEvent[];
}

export function recordReplay(
  state: GameState,
  actor: ReplayActor,
  type: ReplayEventType,
  payload: Record<string, any> = {}
) {
  state.replay.push({
    v: REPLAY_SCHEMA_VERSION,
    id: uuidv4(),
    turn: state.turn,
    actor,
    type,
    payload
  });
}

export function saveReplay(state: GameState, path: string): string {
  const data: SavedReplay = {
    v: REPLAY_SCHEMA_VERSION,
    metadata: {
      seed: state.rng.seed,
      winner: state.winner,
      turns: state.turn
    },
    events: state.replay
  };

  writeFileSync(path, JSON.stringify(data, null, 2), "utf8");
  return path;
}

export function loadReplay(path: string): SavedReplay {
  return JSON.parse(readFileSync(path, "utf8"));
}

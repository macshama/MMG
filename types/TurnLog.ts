// =========================================================
// TurnLog.ts (Phase 3.5 Compatibility Rewrite)
// =========================================================
//
// Provides the core logging interface used throughout the
// engine — each log entry represents a human-readable record
// of something that happened during the battle.
//
// This is distinct from replay events (in replay.ts), which
// store deterministic low-level metadata.
//
// =========================================================

export interface TurnLogEntry {
  /** Unique ID for this log entry */
  id: string;

  /** Turn number when this entry occurred */
  turn: number;

  /** Category of event (attack, skill, dot, buff, etc.) */
  type: string;

  /** Human-readable message */
  summary: string;
}

// Convenience alias (some older files referenced this)
export type ActionLogEntry = TurnLogEntry;

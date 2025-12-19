// ============================================================================
// utils/analytics.ts — Replay Analytics (Phase 8)
// ============================================================================

import { ReplayEvent } from "../types/ReplayEvent";

export interface ReplayAnalytics {
  seed: number;
  winner: "A" | "B" | null;
  totalDamageBy: { A: number; B: number };
  critsBy: { A: number; B: number };
  skillUsage: Record<string, number>;
  timeline: {
    turn: number;
    actor: string;
    type: string;
    desc: string;
    eventIndex: number;
  }[];
}

export function analyzeReplay(replay: {
  metadata: { seed: number; winner: string | null; turns: number };
  events: ReplayEvent[];
}): ReplayAnalytics {
  const result: ReplayAnalytics = {
    seed: replay.metadata.seed,
    winner: replay.metadata.winner as "A" | "B" | null,
    totalDamageBy: { A: 0, B: 0 },
    critsBy: { A: 0, B: 0 },
    skillUsage: {},
    timeline: []
  };

  replay.events.forEach((ev, idx) => {
    const { actor, type, turn, payload } = ev;

    // Damage aggregation
    if (type === "damage") {
      result.totalDamageBy[actor as "A" | "B"] += payload.amount ?? 0;
    }

    // Crit aggregation
    if (type === "crit") {
      result.critsBy[actor as "A" | "B"] += 1;
    }

    // Skill usage
    if (type === "skill") {
      const skillId = payload.skillId;
      result.skillUsage[skillId] = (result.skillUsage[skillId] ?? 0) + 1;
    }

    // Build timeline entry
    result.timeline.push({
      turn,
      actor,
      type,
      desc: `${actor} → ${type}`,
      eventIndex: idx
    });
  });

  return result;
}

/** Simple version of win-reason */
export function computeWinReason(analytics: ReplayAnalytics): string {
  if (!analytics.winner) return "Draw / No Winner";
  return `Winner: ${analytics.winner}, TotalDamage: A=${analytics.totalDamageBy.A}, B=${analytics.totalDamageBy.B}`;
}

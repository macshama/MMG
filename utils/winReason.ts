// ============================================================================
// winReason.ts — Canonical v4 Win Reason
// ============================================================================

import { ReplayAnalytics } from "./analytics";

export function computeWinReason(analytics: ReplayAnalytics): string {
  const { winner, totalDamageBy } = analytics;

  if (!winner) return "Draw — neither mutant reached 0 HP";

  const dmgA = totalDamageBy.A;
  const dmgB = totalDamageBy.B;

  return `Winner ${winner} — Damage totals: A=${dmgA} B=${dmgB}`;
}

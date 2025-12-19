// utils/computeDamage.ts
import { MutantState } from "../state/MutantState";

// Simple base damage formula
// Raw damage = attacker's ATK - defender's DEF (minimum 1)
export function computeDamage(attacker: MutantState, defender: MutantState): number {
  const raw = attacker.derived.atk - defender.derived.def;
  return Math.max(1, raw);
}

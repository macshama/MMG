// ============================================================================
// cli/loader.ts — Loads JSON mutant definitions into PlayerState
// ============================================================================

import { readFileSync } from "fs";
import { PlayerState } from "../state/PlayerState";

export function loadMutantFile(path: string) {
  const raw = readFileSync(path, "utf8");
  return JSON.parse(raw);
}


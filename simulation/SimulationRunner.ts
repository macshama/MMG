// ============================================================================
// simulation/SimulationRunner.ts — Deterministic Batch Simulator (Phase 10)
// ============================================================================

import { GameEngine } from "../GameEngine";
import { GameState } from "../state/GameState";
import { PlayerState } from "../state/PlayerState";
import { analyzeReplay } from "../utils/analytics";

export interface SeedRange {
  start: number;
  end: number;
}

export interface DamageAggregate {
  totalBy: { A: number; B: number };
  avgBy: { A: number; B: number };
  minBy: { A: number; B: number };
  maxBy: { A: number; B: number };
}

export interface SimulationSummary {
  runs: number;
  seedRange: SeedRange;
  damage: DamageAggregate;
}

export interface SimulationRunnerOptions {
  log?: boolean;
}

export class SimulationRunner {
  private mutantA: any;
  private mutantB: any;

  constructor(mutantA: any, mutantB: any) {
    this.mutantA = mutantA;
    this.mutantB = mutantB;
  }

  runSeedRange(range: SeedRange, options: SimulationRunnerOptions = {}): SimulationSummary {
    const seeds = buildSeeds(range);
    if (seeds.length === 0) {
      throw new Error("Seed range must include at least one seed.");
    }

    const totals = { A: 0, B: 0 };
    const minBy = { A: Number.POSITIVE_INFINITY, B: Number.POSITIVE_INFINITY };
    const maxBy = { A: 0, B: 0 };

    for (const seed of seeds) {
      const A = PlayerState.fromRaw("A", cloneRaw(this.mutantA));
      const B = PlayerState.fromRaw("B", cloneRaw(this.mutantB));

      const game = new GameState({
        rngSeed: seed,
        A,
        B
      });

      GameEngine.run(game);

      const analytics = analyzeReplay({
        metadata: {
          seed: game.rng.seed,
          winner: game.winner,
          turns: game.turn
        },
        events: game.replay
      });

      const dmgA = analytics.totalDamageBy.A;
      const dmgB = analytics.totalDamageBy.B;

      totals.A += dmgA;
      totals.B += dmgB;

      if (dmgA < minBy.A) minBy.A = dmgA;
      if (dmgB < minBy.B) minBy.B = dmgB;

      if (dmgA > maxBy.A) maxBy.A = dmgA;
      if (dmgB > maxBy.B) maxBy.B = dmgB;
    }

    const runs = seeds.length;
    const summary: SimulationSummary = {
      runs,
      seedRange: { start: range.start, end: range.end },
      damage: {
        totalBy: totals,
        avgBy: { A: totals.A / runs, B: totals.B / runs },
        minBy: { A: minBy.A, B: minBy.B },
        maxBy: { A: maxBy.A, B: maxBy.B }
      }
    };

    if (options.log ?? true) {
      printDamageSummary(summary);
    }

    return summary;
  }
}

export function printDamageSummary(summary: SimulationSummary) {
  const { runs, seedRange, damage } = summary;

  console.log("\n=======================");
  console.log(" SIMULATION SUMMARY");
  console.log("=======================\n");
  console.log(`Runs       : ${runs}`);
  console.log(`Seed Range : ${seedRange.start}..${seedRange.end}`);
  console.log("\nDamage Totals:");
  console.log(`  A: ${damage.totalBy.A}`);
  console.log(`  B: ${damage.totalBy.B}`);
  console.log("\nDamage Averages:");
  console.log(`  A: ${damage.avgBy.A.toFixed(2)}`);
  console.log(`  B: ${damage.avgBy.B.toFixed(2)}`);
  console.log("\nDamage Min/Max:");
  console.log(`  A: ${damage.minBy.A} / ${damage.maxBy.A}`);
  console.log(`  B: ${damage.minBy.B} / ${damage.maxBy.B}`);
}

function buildSeeds(range: SeedRange): number[] {
  const start = Math.trunc(range.start);
  const end = Math.trunc(range.end);

  if (!Number.isFinite(start) || !Number.isFinite(end)) {
    throw new Error("Seed range must use finite numbers.");
  }

  if (start > end) {
    throw new Error("Seed range start must be <= end.");
  }

  const seeds: number[] = [];
  for (let seed = start; seed <= end; seed++) {
    seeds.push(seed);
  }

  return seeds;
}

function cloneRaw<T>(raw: T): T {
  return JSON.parse(JSON.stringify(raw)) as T;
}

// ============================================================================
// RNG.ts — Canonical Deterministic RNG
// ============================================================================

export class RNG {
  seed: number;

  constructor(seed: number) {
    this.seed = seed >>> 0;
  }

  next() {
    // xorshift32 (deterministic)
    let x = this.seed;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    this.seed = x >>> 0;
    return this.seed;
  }

  nextFloat() {
    return this.next() / 0xffffffff;
  }
}

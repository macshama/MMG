"use strict";
// ============================================================================
// Visualizer.ts — Canonical Minimal Mutant Inspector
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.printMutant = printMutant;
function printMutant(mutant) {
    console.log("=================================");
    console.log(` Mutant: ${mutant.name}`);
    console.log("=================================");
    console.log(` HP       : ${mutant.hp}/${mutant.maxHp}`);
    console.log(` Shield   : ${mutant.shield ?? 0}`);
    console.log(` SPD      : ${mutant.derived.spd}`);
    console.log(" Skills:");
    for (const s of mutant.skills) {
        console.log(`  - ${s.name} (cooldown: ${s.cooldown})`);
    }
    console.log("=================================\n");
}

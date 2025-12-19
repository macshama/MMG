"use strict";
// =========================================================
// runBatch.ts — Phase 3.5 Compatibility Rewrite
// =========================================================
//
// FIXES:
//  ✔ Correct import of toxicBurstDef (now exported)
//  ✔ MutantState constructor aligned with Phase 3.5
//  ✔ Clean demo mutant factories
//  ✔ Clean analytics printout
//
// No gameplay changes.
// No RNG behavior changes.
// Ensures deterministic simulation output.
//
// =========================================================
Object.defineProperty(exports, "__esModule", { value: true });
const MutantState_1 = require("../state/MutantState");
const BatchSimulator_1 = require("./BatchSimulator");
// Proper import from demo.ts (now exports toxicBurstDef)
const demo_1 = require("../demo");
// =========================================================
// MUTANT FACTORIES FOR BATCH TESTING
// =========================================================
function makeMutantA() {
    return new MutantState_1.MutantState({
        id: "A",
        name: "SimA",
        base: { atk: 6, def: 4, spd: 6 },
        derived: { atk: 6, def: 4, spd: 6 },
        hp: 50,
        maxHp: 50,
        maxEnergy: 3,
        skills: [
            {
                id: "toxicBurstA",
                def: demo_1.toxicBurstDef,
                cooldown: 0,
                lastUsed: -1
            }
        ]
    });
}
function makeMutantB() {
    return new MutantState_1.MutantState({
        id: "B",
        name: "SimB",
        base: { atk: 5, def: 5, spd: 5 },
        derived: { atk: 5, def: 5, spd: 5 },
        hp: 55,
        maxHp: 55,
        maxEnergy: 3,
        skills: [
            {
                id: "toxicBurstB",
                def: demo_1.toxicBurstDef,
                cooldown: 0,
                lastUsed: -1
            }
        ]
    });
}
// =========================================================
// MAIN EXECUTION
// =========================================================
const runs = 500; // modify if you want more tests
const seed = 12345;
const A = makeMutantA();
const B = makeMutantB();
const simulator = new BatchSimulator_1.BatchSimulator(A, B);
const result = simulator.runBatch(runs, seed);
// =========================================================
// OUTPUT SUMMARY
// =========================================================
console.log("\n====================================");
console.log(" Batch Simulation Results (Phase 3.5)");
console.log("====================================");
console.log(`Total Runs: ${result.totalRuns}`);
console.log(`Wins A:     ${result.winsA}  (${((result.winsA / runs) * 100).toFixed(2)}%)`);
console.log(`Wins B:     ${result.winsB}  (${((result.winsB / runs) * 100).toFixed(2)}%)`);
console.log(`Avg Turns:  ${result.avgTurns.toFixed(2)}`);
// =========================================================
// SKILL ANALYTICS
// =========================================================
console.log("\nSkill Usage Summary:\n");
for (const [skillId, usage] of Object.entries(result.skillSummary)) {
    console.log(`--- ${usage.name} (${skillId}) ---`);
    console.log(`Times Used:       ${usage.timesUsed}`);
    console.log(`Direct Damage:    ${usage.damageDealt}`);
    console.log(`DOT Damage:       ${usage.dotDamage}`);
    console.log(`Healing Done:     ${usage.healingDone}`);
    console.log(`Effects Applied:  ${usage.applied}`);
    console.log("");
}
console.log("====================================\n");

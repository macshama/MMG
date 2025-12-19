"use strict";
// ============================================================================
// simulation/demo.simulation.ts — Phase 10 Simulation Demo
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
const SimulationRunner_1 = require("./SimulationRunner");
const mutantA = {
    id: "A",
    name: "BlazeRider",
    hp: 30,
    maxHp: 30,
    maxEnergy: 10,
    shield: 0,
    derived: { atk: 7, def: 4, spd: 6 },
    skills: [{ id: "toxicBurst", currentCooldown: 0 }]
};
const mutantB = {
    id: "B",
    name: "TerraFang",
    hp: 30,
    maxHp: 30,
    maxEnergy: 10,
    shield: 0,
    derived: { atk: 6, def: 5, spd: 5 },
    skills: [{ id: "toxicBurst", currentCooldown: 0 }]
};
const runner = new SimulationRunner_1.SimulationRunner(mutantA, mutantB);
runner.runSeedRange({ start: 1, end: 1000 });

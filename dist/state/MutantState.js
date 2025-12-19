"use strict";
// ============================================================================
// state/MutantState.ts — Phase 9 Combat Stats (FIXED)
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.MutantState = void 0;
class MutantState {
    constructor(init) {
        this.id = init.id;
        this.name = init.name;
        this.base = init.base;
        this.derived = {
            atk: init.derived.atk ?? init.base.atk,
            def: init.derived.def ?? init.base.def,
            spd: init.derived.spd ?? init.base.spd,
            accuracy: init.derived.accuracy ?? 0,
            evasion: init.derived.evasion ?? 0,
            crit: init.derived.crit ?? 0
        };
        this.hp = init.hp;
        this.maxHp = init.maxHp;
        this.maxEnergy = init.maxEnergy;
        this.energy = init.maxEnergy;
        this.skills = init.skills;
    }
    static fromBase(init) {
        return new MutantState(init);
    }
    toJSON() {
        return {
            id: this.id,
            hp: this.hp,
            energy: this.energy,
            derived: this.derived
        };
    }
}
exports.MutantState = MutantState;

// ============================================================================
// state/MutantState.ts — Phase 9 Combat Stats (FIXED)
// ============================================================================

import { SkillState } from "../types/SkillState";

export interface BaseStats {
  atk: number;
  def: number;
  spd: number;
}

export interface DerivedStats extends BaseStats {
  accuracy: number;
  evasion: number;
  crit: number; // 0–1
}

export interface MutantBaseInit {
  id: string;
  name: string;

  base: BaseStats;
  derived: Partial<DerivedStats>;

  hp: number;
  maxHp: number;

  maxEnergy: number;

  skills: SkillState[];
}

export class MutantState {
  id: string;
  name: string;

  base: BaseStats;
  derived: DerivedStats;

  hp: number;
  maxHp: number;

  energy: number;
  maxEnergy: number;

  skills: SkillState[];

  private constructor(init: MutantBaseInit) {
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

  static fromBase(init: MutantBaseInit): MutantState {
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

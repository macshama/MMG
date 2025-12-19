import { StatBlock } from "./StatBlock";

export interface Mutant {
  id: string;
  name: string;
  faction: string;
  baseStats: StatBlock;
  abilities: any[];
}
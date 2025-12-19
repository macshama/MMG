"use strict";
// ============================================================================
// state/PlayerState.ts — Add fromRaw() factory
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlayerState = void 0;
class PlayerState {
    constructor(id, mutant) {
        this.skills = [];
        this.activeEffects = [];
        this.id = id;
        this.mutant = mutant;
        this.skills = mutant.skills.map((s) => ({
            skillId: s.id,
            currentCooldown: 0
        }));
    }
    static fromRaw(id, raw) {
        return new PlayerState(id, raw);
    }
}
exports.PlayerState = PlayerState;

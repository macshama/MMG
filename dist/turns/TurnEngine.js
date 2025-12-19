"use strict";
// ============================================================================
// TurnEngine.ts — Canonical Turn Sequence (with TickProcessor import fixed)
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.TurnEngine = void 0;
const SkillEffectProcessor_1 = require("../effects/SkillEffectProcessor");
const TickProcessor_1 = require("../effects/TickProcessor");
class TurnEngine {
    static takeTurn(state) {
        const A = state.players.A;
        const B = state.players.B;
        // Apply START-OF-TURN effects
        TickProcessor_1.TickProcessor.applyStartOfTurnTicks(state, A);
        TickProcessor_1.TickProcessor.applyStartOfTurnTicks(state, B);
        const first = A.mutant.derived.spd > B.mutant.derived.spd
            ? A
            : B;
        const second = first === A ? B : A;
        SkillEffectProcessor_1.SkillEffectProcessor.useSkill(state, first);
        if (second.mutant.hp <= 0) {
            state.ended = true;
            state.winner = first.id;
            return;
        }
        SkillEffectProcessor_1.SkillEffectProcessor.useSkill(state, second);
        if (first.mutant.hp <= 0) {
            state.ended = true;
            state.winner = second.id;
            return;
        }
        // END-OF-TURN ticks
        TickProcessor_1.TickProcessor.applyEndOfTurnTicks(state, A);
        TickProcessor_1.TickProcessor.applyEndOfTurnTicks(state, B);
        // Cooldowns
        SkillEffectProcessor_1.SkillEffectProcessor.tickCooldowns(A);
        SkillEffectProcessor_1.SkillEffectProcessor.tickCooldowns(B);
    }
}
exports.TurnEngine = TurnEngine;

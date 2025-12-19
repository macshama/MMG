"use strict";
// ============================================================================
// cli/loader.ts — Loads JSON mutant definitions into PlayerState
// ============================================================================
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadMutantFile = loadMutantFile;
const fs_1 = require("fs");
function loadMutantFile(path) {
    const raw = (0, fs_1.readFileSync)(path, "utf8");
    return JSON.parse(raw);
}

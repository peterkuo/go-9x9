#!/usr/bin/env node
'use strict';

// Gate 4: Isolated 12-Mutant Directed Mutation Testing for go-9x9/engine.js.
// Runs every mutant in an isolated VM sandbox without ever modifying engine.js on disk.
// Requires 12/12 (100% KILLED).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const src = readFileSync(new URL('../engine.js', import.meta.url), 'utf8').replaceAll('\r\n', '\n');

function loadMutant(mutatedSrc) {
  const mod = { exports: {} };
  runInNewContext(mutatedSrc, { module: mod, exports: mod.exports, Uint8Array, Int8Array, Uint32Array, Set, Map, Math, Number, String, Array, Object, URL });
  return mod.exports;
}

// Comprehensive killer test suite for engine.js
function runKillerTests(E) {
  // 1. Suicide must be rejected
  {
    const st = E.createState();
    for (const c of ['A8', 'B9']) st.board[E.parseCoord(c)] = E.WHITE;
    st.turn = E.BLACK;
    assert.equal(E.getIllegalReason(st, E.parseCoord('A9')), 'suicide');
  }
  // 2. Simple Ko must be rejected immediately, then allowed after a ko threat/pass
  {
    const st = E.createState();
    // Classic Ko shape at B8/C8
    for (const c of ['B9', 'A8', 'B7', 'C8']) st.board[E.parseCoord(c)] = E.BLACK;
    for (const c of ['C9', 'D8', 'C7']) st.board[E.parseCoord(c)] = E.WHITE;
    st.turn = E.WHITE;
    assert.equal(E.applyMoveIdx(st, E.parseCoord('B8')).ok, true);
    assert.equal(st.koPoint, E.parseCoord('C8'));
    assert.equal(E.getIllegalReason(st, E.parseCoord('C8')), 'ko');
    // Pass clears koPoint
    assert.equal(E.applyMoveIdx(st, E.PASS).ok, true);
    assert.equal(st.koPoint, -1);
  }
  // 3. Positional Superko must reject repeating an earlier board state
  {
    const st = E.createState();
    for (const c of ['A8', 'B9']) st.board[E.parseCoord(c)] = E.WHITE;
    st.board[E.parseCoord('B8')] = E.BLACK;
    st.board[E.parseCoord('C9')] = E.BLACK;
    st.board[E.parseCoord('A7')] = E.BLACK;
    st.board[E.parseCoord('B7')] = E.BLACK;
    st.board[E.parseCoord('C8')] = E.BLACK;
    const initH = E.boardHash(st.board);
    st.positionHashes = new Set([initH]);
    st.hashHistory = [initH];
    // Simulate a state already in positionHashes
    const st2 = E.createState();
    E.applyMoveIdx(st2, E.parseCoord('E5'));
    const hBefore = E.boardHash(st2.board);
    st2.positionHashes.add(hBefore);
    // Construct a 1-stone capture that returns to an already-seen hash
    const st3 = E.createState();
    st3.board[E.parseCoord('A8')] = E.BLACK;
    st3.board[E.parseCoord('B9')] = E.BLACK;
    st3.board[E.parseCoord('A9')] = E.WHITE; // 0 libs if played, wait: set valid 1-lib
    const st4 = E.createState();
    st4.board[E.parseCoord('B9')] = E.BLACK;
    st4.board[E.parseCoord('A9')] = E.WHITE;
    st4.turn = E.BLACK;
    // Pre-register the board hash that would result from playing A8 (capturing A9)
    const afterBoard = new Uint8Array(st4.board);
    afterBoard[E.parseCoord('A8')] = E.BLACK;
    afterBoard[E.parseCoord('A9')] = E.EMPTY;
    st4.positionHashes.add(E.boardHash(afterBoard));
    assert.equal(E.getIllegalReason(st4, E.parseCoord('A8')), 'superko');
  }
  // 4. Capturing opponent stones removes them and increments captures
  {
    const st = E.createState();
    st.board[E.parseCoord('A9')] = E.WHITE;
    st.board[E.parseCoord('B9')] = E.BLACK;
    st.turn = E.BLACK;
    const res = E.applyMoveIdx(st, E.parseCoord('A8'));
    assert.equal(res.ok, true);
    assert.equal(st.board[E.parseCoord('A9')], E.EMPTY);
    assert.equal(st.captures[E.BLACK], 1);
    // 5. Undo restores captured stone and captures count
    assert.equal(E.undo(st), true);
    assert.equal(st.board[E.parseCoord('A9')], E.WHITE);
    assert.equal(st.captures[E.BLACK], 0);
  }
  // 6. Double pass enters scoring; area scoring & dead-stone removal & komi sign
  {
    const st = E.createState({ komi: 7.5 });
    assert.equal(E.applyMoveIdx(st, E.parseCoord('E5')).ok, true);
    assert.equal(E.applyMoveIdx(st, E.PASS).ok, true);
    assert.equal(st.status, 'playing');
    assert.equal(E.applyMoveIdx(st, E.PASS).ok, true);
    assert.equal(st.status, 'scoring');
    // Black has 1 stone + 80 territory = 81; White has 0 + 7.5 = 7.5 => diff = +73.5
    assert.equal(st.scoreDetail.diff, 73.5);
    // Marking E5 dead makes board empty: Black 0, White 7.5 => diff = -7.5
    E.toggleDeadGroup(st, E.parseCoord('E5'));
    assert.equal(st.scoreDetail.diff, -7.5);
  }
  // 7. Neutral territory (touches both B and W) must not count for either
  {
    const st = E.createState({ komi: 0 });
    st.board[E.parseCoord('A9')] = E.BLACK;
    st.board[E.parseCoord('J1')] = E.WHITE;
    const sc = E.computeAreaScore(st.board, null, 0);
    assert.equal(sc.blackTerritory, 0);
    assert.equal(sc.whiteTerritory, 0);
    assert.equal(sc.diff, 0);
  }
  // 8. SGF coordinate & D4 symmetry roundtrip (use asymmetric coord r != c)
  {
    const idx = E.parseCoord('B7');
    assert.equal(E.toSgfCoord(idx), 'bc');
    assert.equal(E.fromSgfCoord(E.toSgfCoord(idx)), idx);
    assert.equal(E.transformIdx(E.transformIdx(idx, 1), 3), idx);
  }
}

const MUTANTS = [
  { name: 'M01_disable_suicide_check', find: 'if (libs === 0) {', replace: 'if (false && libs === 0) {' },
  { name: 'M02_disable_simple_ko_check', find: "if (idx === state.koPoint) return 'ko';", replace: "if (false && idx === state.koPoint) return 'ko';" },
  { name: 'M03_disable_superko_check', find: 'if (state.positionHashes.has(nextHash)) {', replace: 'if (false && state.positionHashes.has(nextHash)) {' },
  { name: 'M04_skip_capture_removal', find: 'board[g.stones[k]] = EMPTY;', replace: '/* mutant */' },
  { name: 'M05_wrong_komi_sign', find: 'const whiteScore = whiteStones + whiteTerritory + komi;', replace: 'const whiteScore = whiteStones + whiteTerritory - komi;' },
  { name: 'M06_neutral_counts_as_black', find: 'if (touchB && !touchW) {', replace: 'if (touchB) {' },
  { name: 'M07_ignore_dead_stones', find: 'if (v !== EMPTY && deadStones && deadStones[i]) {', replace: 'if (false && v !== EMPTY && deadStones && deadStones[i]) {' },
  { name: 'M08_break_undo_capture_restore', find: 'state.board[rec.captured[i]] = opp;', replace: '/* mutant */' },
  { name: 'M09_break_double_pass_scoring', find: 'if (state.consecutivePasses >= 2) {', replace: 'if (state.consecutivePasses >= 3) {' },
  { name: 'M10_keep_ko_after_pass', find: 'state.consecutivePasses++;\n      state.koPoint = -1;', replace: 'state.consecutivePasses++;\n      /* keep ko */' },
  { name: 'M11_break_sgf_coord', find: 'return String.fromCharCode(97 + c) + String.fromCharCode(97 + r);', replace: 'return String.fromCharCode(97 + r) + String.fromCharCode(97 + c);' },
  { name: 'M12_break_d4_rot90', find: 'case 1: return [c, N - r];', replace: 'case 1: return [r, c];' }
];

// Verify clean baseline passes first
runKillerTests(loadMutant(src));

let killed = 0;
for (const m of MUTANTS) {
  assert.ok(src.includes(m.find), `Mutant ${m.name} target not found in engine.js`);
  const mutated = src.replace(m.find, m.replace);
  let died = false;
  try {
    runKillerTests(loadMutant(mutated));
  } catch {
    died = true;
  }
  if (died) {
    killed++;
    console.log(`  [KILLED]   ${m.name}`);
  } else {
    console.error(`  [SURVIVED] ${m.name}`);
  }
}

console.log(`Mutation Testing Result: ${killed}/${MUTANTS.length} KILLED (${Math.round((killed / MUTANTS.length) * 100)}%)`);
assert.equal(killed, MUTANTS.length, 'All 12 mutants must be KILLED!');

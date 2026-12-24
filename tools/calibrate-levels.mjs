#!/usr/bin/env node
'use strict';

// L1-L6 Monotonic Difficulty Calibration Gate for 9x9 Go.
// Verifies:
// 1. Adjacent win rates (L2vL1, L3vL2, L4vL3, L5vL4, L6vL5) in [65%, 92%].
// 2. L3-L6 tactical 1-move capture/save miss rate = 0%.
// 3. L4-L6 100% deterministic across 5 repeated calls on identical positions.
// 4. P95 latency: L1-L5 <= 400ms, L6 <= 1000ms.
import { createRequire } from 'node:module';
import { performance } from 'node:perf_hooks';

const require = createRequire(import.meta.url);
const E = require('../engine.js');
const AI = require('../ai.js');

function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function percentile(arr, p) {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  return s[Math.min(s.length - 1, Math.ceil((p / 100) * s.length) - 1)];
}

// 12 diverse balanced 2-ply 9x9 openings (played as both B & W => 24 games per pair)
const OPENINGS = [
  ['E5', 'C5'], ['E5', 'C3'], ['E5', 'D3'], ['F4', 'D6'],
  ['D4', 'F6'], ['F6', 'C4'], ['E4', 'E6'], ['C5', 'G5'],
  ['D5', 'F5'], ['C4', 'G6'], ['D3', 'F7'], ['E5', 'G4']
];

const GAMES_PER_PAIR = Number(process.argv[2] || 24);
const rng = makeRng(20261225);

function playMatch(opening, blackLv, whiteLv, latencies, maxPlies = 105) {
  const st = E.createState({ komi: 7.5 });
  for (const c of opening) E.applyMoveIdx(st, E.parseCoord(c));

  while (st.status === 'playing' && st.history.length < maxPlies) {
    const lv = st.turn === E.BLACK ? blackLv : whiteLv;
    const t0 = performance.now();
    const mv = AI.chooseMove(st, lv, { rng });
    const dt = performance.now() - t0;
    latencies[lv].push(dt);
    const res = E.applyMoveIdx(st, mv ? mv.idx : E.PASS);
    if (!res.ok) E.applyMoveIdx(st, E.PASS);
  }
  if (st.status === 'scoring') {
    const dead = AI.estimateDeadStones(st, 32);
    E.setDeadStonesMask(st, dead);
    E.finalizeScore(st);
  }
  const sc = st.scoreDetail || E.computeAreaScore(st.board, AI.estimateDeadStones(st, 32), st.komi);
  return sc.winner;
}

const latencies = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
let allPass = true;

console.log(`=== 1. Adjacent Ladder Calibration (${GAMES_PER_PAIR} games/pair, color-swapped) ===`);
for (const [hi, lo] of [[2, 1], [3, 2], [4, 3], [5, 4], [6, 5]]) {
  let hiWins = 0;
  for (let i = 0; i < GAMES_PER_PAIR; i++) {
    const op = OPENINGS[i % OPENINGS.length];
    const hiIsBlack = i % 2 === 0;
    const w = playMatch(op, hiIsBlack ? hi : lo, hiIsBlack ? lo : hi, latencies);
    if ((hiIsBlack && w === E.BLACK) || (!hiIsBlack && w === E.WHITE)) hiWins++;
  }
  const rate = (hiWins / GAMES_PER_PAIR) * 100;
  const ok = rate >= 65 && rate <= 92;
  if (!ok) allPass = false;
  console.log(`  L${hi} vs L${lo}: ${hiWins}/${GAMES_PER_PAIR} (${rate.toFixed(1)}%) ${ok ? 'PASS' : 'FAIL [target 65%-92%]'}`);
}

console.log('\n=== 2. Tactical 1-Move Capture/Save Floor (L3-L6: 0% miss) ===');
const TACTICS = [
  {
    name: 'Capture 3-stone group in atari',
    black: ['C5', 'D6', 'E6', 'F6', 'G5', 'D4', 'F4'],
    white: ['D5', 'E5', 'F5'],
    turn: E.BLACK,
    expected: ['E4']
  },
  {
    name: 'Save own 3-stone group in atari (escaping to 3 liberties)',
    black: ['E5', 'E6', 'E7'],
    white: ['D5', 'D6', 'D7', 'F5', 'F6', 'F7', 'E8'],
    turn: E.BLACK,
    expected: ['E4']
  },
  {
    name: 'Capture 3-stone corner group in atari',
    black: ['C9', 'C8', 'B7', 'A7'],
    white: ['B9', 'B8', 'A8'],
    turn: E.BLACK,
    expected: ['A9']
  }
];
for (let lv = 3; lv <= 6; lv++) {
  let misses = 0;
  for (const tc of TACTICS) {
    const st = E.createState({ komi: 7.5 });
    for (const c of tc.black) st.board[E.parseCoord(c)] = E.BLACK;
    for (const c of tc.white) st.board[E.parseCoord(c)] = E.WHITE;
    st.turn = tc.turn;
    const mv = AI.chooseMove(st, lv, { rng });
    if (!tc.expected.includes(E.formatCoord(mv.idx))) {
      misses++;
      console.log(`  FAIL L${lv} on "${tc.name}": played ${E.formatCoord(mv.idx)}, expected ${tc.expected.join('/')}`);
    }
  }
  if (misses > 0) allPass = false;
  console.log(`  L${lv} tactical misses: ${misses}/${TACTICS.length} ${misses === 0 ? 'PASS' : 'FAIL'}`);
}

console.log('\n=== 3. Determinism Check (L4-L6: 5 identical repeats) ===');
const detSt = E.createState({ komi: 7.5 });
for (const c of ['E5', 'C5', 'E7', 'G5', 'D6']) E.applyMoveIdx(detSt, E.parseCoord(c));
for (let lv = 4; lv <= 6; lv++) {
  const picks = [];
  for (let r = 0; r < 5; r++) picks.push(AI.chooseMove(detSt, lv).idx);
  const ok = picks.every(x => x === picks[0]);
  if (!ok) allPass = false;
  console.log(`  L${lv}: [${picks.map(E.formatCoord).join(', ')}] ${ok ? 'PASS' : 'FAIL'}`);
}

console.log('\n=== 4. Latency Check (P95: L1-L5 <= 400ms, L6 <= 1000ms) ===');
for (let lv = 1; lv <= 6; lv++) {
  const p95 = percentile(latencies[lv], 95);
  const limit = lv === 6 ? 1000 : 400;
  const ok = p95 <= limit;
  if (!ok) allPass = false;
  console.log(`  L${lv} P95: ${p95.toFixed(1)}ms (limit ${limit}ms, n=${latencies[lv].length}) ${ok ? 'PASS' : 'FAIL'}`);
}

console.log('\nOVERALL CALIBRATION:', allPass ? 'ALL PASS' : 'NEEDS TUNING');
process.exit(allPass ? 0 : 1);

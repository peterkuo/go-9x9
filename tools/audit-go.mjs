#!/usr/bin/env node
'use strict';

import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const E = require('../engine.js');
const AI = require('../ai.js');
const Classics = require('../classics.js');
const P2P = require('../pvp.js');

// Deterministic PRNG
function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6D2B79F5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ============================================================================
// Independent Reference Model (zero code shared with engine.js)
// ============================================================================
function refNeighbors(r, c) {
  const res = [];
  if (r > 0) res.push([r - 1, c]);
  if (r < 8) res.push([r + 1, c]);
  if (c > 0) res.push([r, c - 1]);
  if (c < 8) res.push([r, c + 1]);
  return res;
}

function refBoardStr(grid) {
  let s = '';
  for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) s += grid[r][c];
  return s;
}

function refGroup(grid, sr, sc) {
  const color = grid[sr][sc];
  const stones = [];
  const libs = new Set();
  const seen = new Set([sr + ',' + sc]);
  const stack = [[sr, sc]];
  while (stack.length) {
    const [r, c] = stack.pop();
    stones.push([r, c]);
    for (const [nr, nc] of refNeighbors(r, c)) {
      const v = grid[nr][nc];
      if (v === 0) libs.add(nr + ',' + nc);
      else if (v === color && !seen.has(nr + ',' + nc)) {
        seen.add(nr + ',' + nc);
        stack.push([nr, nc]);
      }
    }
  }
  return { stones, libs: libs.size };
}

function refCreate(komi = 7.5) {
  const grid = Array.from({ length: 9 }, () => Array(9).fill(0));
  return {
    grid,
    turn: 1,
    komi,
    ko: null,
    passes: 0,
    status: 'playing',
    captures: { 1: 0, 2: 0 },
    seen: new Set([refBoardStr(grid)])
  };
}

function refPlay(ref, r, c) {
  if (ref.status !== 'playing') return { ok: false, reason: 'game-over' };
  if (r === -1 && c === -1) {
    ref.passes++;
    ref.ko = null;
    ref.turn = ref.turn === 1 ? 2 : 1;
    if (ref.passes >= 2) ref.status = 'scoring';
    return { ok: true, captured: 0 };
  }
  if (r < 0 || r >= 9 || c < 0 || c >= 9) return { ok: false, reason: 'out-of-bounds' };
  if (ref.grid[r][c] !== 0) return { ok: false, reason: 'occupied' };
  if (ref.ko && ref.ko[0] === r && ref.ko[1] === c) return { ok: false, reason: 'ko' };

  const copy = ref.grid.map(row => row.slice());
  const me = ref.turn;
  const opp = me === 1 ? 2 : 1;
  copy[r][c] = me;

  const caps = [];
  for (const [nr, nc] of refNeighbors(r, c)) {
    if (copy[nr][nc] === opp) {
      const g = refGroup(copy, nr, nc);
      if (g.libs === 0) {
        for (const [sr, sc] of g.stones) {
          copy[sr][sc] = 0;
          caps.push([sr, sc]);
        }
      }
    }
  }

  if (caps.length === 0) {
    const myG = refGroup(copy, r, c);
    if (myG.libs === 0) return { ok: false, reason: 'suicide' };
  }

  const key = refBoardStr(copy);
  if (ref.seen.has(key)) return { ok: false, reason: 'superko' };

  let nextKo = null;
  if (caps.length === 1) {
    const myG = refGroup(copy, r, c);
    if (myG.stones.length === 1 && myG.libs === 1) nextKo = caps[0];
  }

  ref.grid = copy;
  ref.seen.add(key);
  ref.captures[me] += caps.length;
  ref.ko = nextKo;
  ref.passes = 0;
  ref.turn = opp;
  return { ok: true, captured: caps.length };
}

function refAreaScore(grid, komi) {
  let b = 0, w = 0;
  const vis = new Set();
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (grid[r][c] === 1) b++;
      else if (grid[r][c] === 2) w++;
      else if (!vis.has(r + ',' + c)) {
        const stack = [[r, c]];
        vis.add(r + ',' + c);
        let size = 0, tb = false, tw = false;
        while (stack.length) {
          const [cr, cc] = stack.pop();
          size++;
          for (const [nr, nc] of refNeighbors(cr, cc)) {
            const v = grid[nr][nc];
            if (v === 1) tb = true;
            else if (v === 2) tw = true;
            else if (!vis.has(nr + ',' + nc)) {
              vis.add(nr + ',' + nc);
              stack.push([nr, nc]);
            }
          }
        }
        if (tb && !tw) b += size;
        else if (tw && !tb) w += size;
      }
    }
  }
  return Math.round((b - (w + komi)) * 10) / 10;
}

// ============================================================================
// Gate 1: Differential Testing (1,200 full/tactical games, >60,000 moves)
// ============================================================================
console.log('=== Gate 1: Independent Reference Model Differential Testing ===');
const rng = makeRng(20261225);
let totalMoves = 0;
let koCount = 0;
let suicideCount = 0;
let captureMoves = 0;

for (let g = 0; g < 1200; g++) {
  const komi = E.KOMI_OPTIONS[g % E.KOMI_OPTIONS.length];
  const st = E.createState({ komi });
  const ref = refCreate(komi);

  const maxPlies = 60 + Math.floor(rng() * 45);
  for (let ply = 0; ply < maxPlies && st.status === 'playing'; ply++) {
    // Pick candidate (occasionally test illegal/pass/random)
    let r, c;
    if (rng() < 0.04) {
      r = -1; c = -1;
    } else {
      r = Math.floor(rng() * 9);
      c = Math.floor(rng() * 9);
    }
    const eRes = E.applyMove(st, r, c);
    const rRes = refPlay(ref, r, c);

    assert.equal(eRes.ok, rRes.ok, `Game ${g} ply ${ply} (${r},${c}): engine=${eRes.reason} ref=${rRes.reason}`);
    if (!eRes.ok) {
      if (eRes.reason === 'ko') koCount++;
      if (eRes.reason === 'suicide') suicideCount++;
      assert.equal(eRes.reason, rRes.reason, `Reason mismatch at game ${g} ply ${ply}`);
      continue;
    }

    totalMoves++;
    if (rRes.captured > 0) captureMoves++;
    assert.equal(st.turn, ref.turn);
    assert.equal(st.status, ref.status);
    assert.equal(st.captures[1], ref.captures[1]);
    assert.equal(st.captures[2], ref.captures[2]);

    // Exact board comparison
    for (let rr = 0; rr < 9; rr++) {
      for (let cc = 0; cc < 9; cc++) {
        assert.equal(st.board[rr * 9 + cc], ref.grid[rr][cc], `Board mismatch g=${g} ply=${ply}`);
      }
    }
  }

  // Verify exact Chinese Area Score match
  const eScore = E.computeAreaScore(st.board, null, komi);
  const rDiff = refAreaScore(ref.grid, komi);
  assert.equal(eScore.diff, rDiff, `Area score mismatch on game ${g}: engine=${eScore.diff} ref=${rDiff}`);
}
console.log(`PASS Gate 1: 1,200 games, ${totalMoves} legal moves, ${captureMoves} captures, ${koCount} Ko rejections, ${suicideCount} suicide rejections — 0 divergences.`);

// ============================================================================
// Gate 2: Property-Based Invariants, Undo/Redo, SGF Round-trip & D4 Symmetry
// ============================================================================
console.log('=== Gate 2: Invariants, Undo/Redo, SGF Round-trip & D4 Symmetry ===');
{
  const st = E.createState({ komi: 7.5 });
  const snapshots = [E.boardHash(st.board)];
  const seq = ['E5', 'C5', 'E7', 'G5', 'D5', 'D6', 'C6', 'D4', 'C4', 'E6', 'F6', 'PASS', 'PASS'];
  for (const mv of seq) {
    const res = E.applyMoveIdx(st, E.parseCoord(mv));
    assert.equal(res.ok, true, `Move ${mv} failed`);
    snapshots.push(E.boardHash(st.board));
  }
  assert.equal(st.status, 'scoring');

  // Toggle dead group & finalize
  const tRes = E.toggleDeadGroup(st, E.parseCoord('C5'));
  assert.equal(tRes.ok, true);
  assert.equal(tRes.marked, true);
  const fRes = E.finalizeScore(st);
  assert.equal(fRes.ok, true);
  assert.equal(st.status, 'finished');
  // Cannot play when finished
  assert.equal(E.applyMoveIdx(st, E.parseCoord('A1')).ok, false);

  // Undo all the way back to 0 and verify exact board hashes
  for (let p = seq.length - 1; p >= 0; p--) {
    assert.equal(E.undo(st), true);
    assert.equal(E.boardHash(st.board), snapshots[p]);
  }
  assert.equal(E.history?.length || st.history.length, 0);
  assert.equal(st.captures[1], 0);
  assert.equal(st.captures[2], 0);

  // Redo all the way forward
  for (let p = 1; p <= seq.length; p++) {
    assert.equal(E.redo(st), true);
    assert.equal(E.boardHash(st.board), snapshots[p]);
  }

  // SGF export -> import exact round-trip
  const sgf = E.exportSGF(st, { app: 'Test' });
  const imp = E.importSGF(sgf);
  assert.equal(imp.ok, true, 'SGF re-import failed: ' + imp.reason);
  assert.equal(E.boardHash(imp.state.board), E.boardHash(st.board));
  assert.equal(imp.state.komi, st.komi);
  assert.equal(imp.state.history.length, st.history.length);

  // D4 Symmetry invariance across all 8 symmetries
  const baseSeq = ['E5', 'D4', 'F6', 'D6', 'F4', 'E4', 'E6', 'C5', 'G5'];
  const baseSt = E.createState({ komi: 6.5 });
  for (const c of baseSeq) assert.equal(E.applyMoveIdx(baseSt, E.parseCoord(c)).ok, true);
  const baseScore = E.computeAreaScore(baseSt.board, null, 6.5);

  for (let sym = 0; sym < 8; sym++) {
    const symSt = E.createState({ komi: 6.5 });
    for (const c of baseSeq) {
      const idx = E.transformIdx(E.parseCoord(c), sym);
      assert.equal(E.applyMoveIdx(symSt, idx).ok, true);
    }
    const symScore = E.computeAreaScore(symSt.board, null, 6.5);
    assert.equal(symScore.diff, baseScore.diff, `D4 symmetry ${sym} score mismatch`);
    const expectedBoard = E.transformBoard(baseSt.board, sym);
    assert.equal(E.boardHash(symSt.board), E.boardHash(expectedBoard), `D4 symmetry ${sym} board mismatch`);
  }
}
console.log('PASS Gate 2: Undo/Redo, Scoring lock, SGF round-trip, and all 8 D4 symmetries verified.');

// ============================================================================
// Gate 3: Classics Library + Tactical Regression + opponentLevel Eval
// ============================================================================
console.log('=== Gate 3: Classics Library & Tactical / Tsumego Regression ===');
{
  assert.ok(Classics.ITEMS.length >= 12, 'Expected >= 12 study items');
  for (const item of Classics.ITEMS) {
    const st = Classics.buildInitialState(item, E);
    for (let i = 0; i < item.moves.length; i++) {
      const idx = E.parseCoord(item.moves[i]);
      assert.ok(idx !== null, `Bad coord ${item.moves[i]} in ${item.id}`);
      const res = E.applyMoveIdx(st, idx);
      assert.equal(res.ok, true, `Illegal move #${i + 1} (${item.moves[i]}) in ${item.id}: ${res.reason}`);
    }
  }

  // Tactical test: capture 3-stone white group in atari at E5
  const tacSt = E.createState({ komi: 7.5 });
  // Place white group at D5, E5, F5 surrounded by black except E4
  for (const c of ['D5', 'E5', 'F5']) tacSt.board[E.parseCoord(c)] = E.WHITE;
  for (const c of ['C5', 'D6', 'E6', 'F6', 'G5', 'D4', 'F4']) tacSt.board[E.parseCoord(c)] = E.BLACK;
  tacSt.turn = E.BLACK;
  const targetIdx = E.parseCoord('E4');
  for (let lv = 3; lv <= 6; lv++) {
    const mv = AI.chooseMove(tacSt, lv);
    assert.equal(mv.idx, targetIdx, `Lv.${lv} missed 3-stone capture at E4 (played ${E.formatCoord(mv.idx)})`);
  }

  // opponentLevel winrate adjustment monotonicity
  const w1 = AI.adjustWinRateForOpponent(0.5, 1);
  const w3 = AI.adjustWinRateForOpponent(0.5, 3);
  const w6 = AI.adjustWinRateForOpponent(0.5, 6);
  assert.ok(w1 > w3 && w3 > w6 && Math.abs(w6 - 0.5) < 1e-6, `opponentLevel adjustment not monotonic: ${w1}, ${w3}, ${w6}`);
  // Blunder protection: raw 0.05 stays 0.05 even against Lv.1
  assert.equal(AI.adjustWinRateForOpponent(0.05, 1), 0.05);
}
console.log(`PASS Gate 3: ${Classics.ITEMS.length} study items 100% legal, L3-L6 tactical capture 100%, opponentLevel verified.`);

// ============================================================================
// Gate 5: P2P Fault Injection & Scoring Consensus Adversarial Testing
// ============================================================================
console.log('=== Gate 5: P2P Fault Injection & Scoring Consensus ===');
{
  const st = E.createState({ komi: 7.5 });
  // Valid move ply 0
  assert.equal(P2P.validateIncomingMove(E, st, { type: 'move', ply: 0, color: 1, idx: E.parseCoord('E5'), pass: false }, 1).ok, true);
  E.applyMoveIdx(st, E.parseCoord('E5'));

  // Duplicate ply 0
  assert.equal(P2P.validateIncomingMove(E, st, { type: 'move', ply: 0, color: 1, idx: E.parseCoord('D4'), pass: false }, 1).reason, 'duplicate-ply');
  // Out-of-order ply 5
  assert.equal(P2P.validateIncomingMove(E, st, { type: 'move', ply: 5, color: 2, idx: E.parseCoord('D4'), pass: false }, 2).reason, 'out-of-order-ply');
  // Wrong sender color
  assert.equal(P2P.validateIncomingMove(E, st, { type: 'move', ply: 1, color: 1, idx: E.parseCoord('D4'), pass: false }, 2).reason, 'wrong-sender-color');
  // Occupied cell
  assert.equal(P2P.validateIncomingMove(E, st, { type: 'move', ply: 1, color: 2, idx: E.parseCoord('E5'), pass: false }, 2).reason, 'occupied');
  // Out-of-bounds
  assert.equal(P2P.validateIncomingMove(E, st, { type: 'move', ply: 1, color: 2, idx: 99, pass: false }, 2).reason, 'out-of-bounds');
  // Scoring packet rejected while playing
  assert.equal(P2P.validateScoringPacket(E, st, { type: 'score_agree', rev: 1 }).reason, 'not-scoring');

  // Double pass -> scoring phase -> validate dead mask length
  E.applyMoveIdx(st, E.PASS);
  E.applyMoveIdx(st, E.PASS);
  assert.equal(st.status, 'scoring');
  assert.equal(P2P.validateScoringPacket(E, st, { type: 'score_dead', rev: 1, mask: [0, 1] }).reason, 'bad-mask');
  assert.equal(P2P.validateScoringPacket(E, st, { type: 'score_dead', rev: 1, mask: new Array(81).fill(0) }).ok, true);
  assert.equal(P2P.validateScoringPacket(E, st, { type: 'score_agree', rev: 1 }).ok, true);
}
console.log('PASS Gate 5: All P2P fault-injection and scoring consensus adversarial checks passed.');

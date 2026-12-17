import test from "node:test";
import assert from "node:assert/strict";
import { GameState } from "../src/systems/GameState.js";
import { ScoreSystem, SCORE_VALUES } from "../src/systems/ScoreSystem.js";
import { LEVELS } from "../src/data/levels.js";

test("a nova partida começa com pontuação, vidas e checkpoint iniciais", () => {
  const state = new GameState();
  assert.equal(state.score, 0);
  assert.equal(state.lives, 3);
  assert.equal(state.levelIndex, 0);
  assert.deepEqual(state.checkpoint, { x: 90, y: 420 });
});

test("pontuações, vidas e checkpoints mantêm seus invariantes", () => {
  const state = new GameState();
  state.addScore(300);
  state.setCheckpoint(450, 414);
  assert.equal(state.loseLife(), true);
  assert.equal(state.lives, 2);
  assert.equal(state.score, 300);
  assert.deepEqual(state.checkpoint, { x: 450, y: 414 });
  state.loseLife();
  assert.equal(state.loseLife(), false);
  assert.equal(state.lives, 0);
  state.loseLife();
  assert.equal(state.lives, 0);
});

test("o sistema de pontuação separa os valores de moedas e inimigos", () => {
  const state = new GameState();
  const updates = [];
  const score = new ScoreSystem(state, (value) => updates.push(value));
  score.collectCoin();
  score.defeatEnemy();
  assert.deepEqual(SCORE_VALUES, { coin: 100, enemy: 200 });
  assert.equal(state.score, 300);
  assert.deepEqual(updates, [100, 300]);
});

test("completa fases até vencer e reinicia o checkpoint entre fases", () => {
  const state = new GameState();
  state.setCheckpoint(700, 420);
  for (let index = 1; index < LEVELS.length; index += 1) {
    assert.equal(state.completeLevel(), true);
    assert.equal(state.levelIndex, index);
    assert.deepEqual(state.checkpoint, { x: 90, y: 420 });
  }
  assert.equal(state.completeLevel(), false);
  assert.equal(state.levelIndex, LEVELS.length - 1);
});

test("cada fase contém os dados necessários para montar o cenário", () => {
  assert.equal(LEVELS.length, 3);
  for (const level of LEVELS) {
    assert.ok(level.name);
    assert.ok(level.width > 960);
    assert.ok(level.platforms.length > 0);
    assert.ok(level.coins.length > 0);
    assert.ok(level.enemies.length > 0);
    assert.ok(level.checkpoints.length > 0);
    assert.ok(level.goal);
  }
});

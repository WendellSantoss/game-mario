import { LEVELS } from "../data/levels.js";

export class GameState {
  constructor() {
    this.reset();
  }

  reset() {
    this.score = 0;
    this.lives = 3;
    this.levelIndex = 0;
    this.checkpoint = { x: 90, y: 420 };
  }

  addScore(points) {
    this.score += points;
  }

  loseLife() {
    this.lives = Math.max(0, this.lives - 1);
    return this.lives > 0;
  }

  setCheckpoint(x, y) {
    this.checkpoint = { x, y };
  }

  completeLevel() {
    if (this.levelIndex + 1 >= LEVELS.length) return false;
    this.levelIndex += 1;
    this.checkpoint = { x: 90, y: 420 };
    return true;
  }
}

export const gameState = new GameState();
